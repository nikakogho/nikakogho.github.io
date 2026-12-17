import type {fracture} from './fracture'

type Pattern=ReturnType<typeof fracture>

// Upload the geometry once per break. Each frame only changes the clock and
// the number of released triangles. The browser composites this over the pane.
const vertex=`#version 300 es
layout(location=0) in vec2 corner;
layout(location=1) in vec2 center;
layout(location=2) in vec4 motion;
layout(location=3) in vec3 rgb;
uniform vec2 size;
uniform float seconds;
out vec3 bary;
flat out vec3 color;
flat out float highlight;
void main(){
 float age=max(0., seconds-motion.x);
 float phase=motion.y*age;
 float tilt=cos(phase*10.);
 float a=cos(phase*8.), b=sin(phase*8.);
 vec2 p=center+mat2(a,b,-b,a)*vec2(corner.x,corner.y*tilt);
 p+=vec2(motion.z*age,motion.w*age*age);
 gl_Position=vec4((2.*p/size-1.)*vec2(1.,-1.),0.,1.);
 bary=vec3(0.);
 bary[gl_VertexID%3]=1.;
 color=rgb;
 highlight=abs(tilt)<.47?.565:.18;
}`
const fragment=`#version 300 es
precision highp float;
in vec3 bary;
flat in vec3 color;
flat in float highlight;
uniform float edge;
out vec4 result;
void main(){
 vec3 dist=bary/max(fwidth(bary),vec3(.000001));
 float rim=1.-smoothstep(0.,edge,min(dist.x,min(dist.y,dist.z)));
 result=vec4(mix(color,vec3(.945,.976,1.),rim*highlight),1.);
}`

export function shardLayer(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl2',{depth:false,antialias:true,powerPreference:'low-power',failIfMajorPerformanceCaveat:true})
 if(!gl)return
 const program=gl.createProgram()
 if(!program)return
 for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
  const shader=gl.createShader(type)
  if(!shader){gl.deleteProgram(program);return}
  gl.shaderSource(shader,code)
  gl.compileShader(shader)
  gl.attachShader(program,shader)
  gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
  gl.deleteProgram(program)
  return
 }
 gl.useProgram(program)
 const seconds=gl.getUniformLocation(program,'seconds')
 const size=gl.getUniformLocation(program,'size')
 const edge=gl.getUniformLocation(program,'edge')
 const buffer=gl.createBuffer()
 if(!buffer){gl.deleteProgram(program);return}
 gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
 const stride=11
 let offset=0
 for(const [index,n] of [2,2,4,3].entries()){
  gl.enableVertexAttribArray(index)
  gl.vertexAttribPointer(index,n,gl.FLOAT,false,stride*4,offset*4)
  offset+=n
 }
 return {
  prepare({chips}:Pattern,w:number,h:number,unit:number,rate:number,speed:number){
   if(gl.isContextLost())return
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   gl.viewport(0,0,w,h)
   gl.uniform2f(size,w,h)
   gl.uniform1f(edge,.58*unit)
   const data=new Float32Array(chips.length*3*stride)
   let i=0,end=0
   for(const chip of chips){
    const {x,y,spin,drift,radius,r,g,b}=chip
    const start=chip.start/rate,gravity=h*chip.gravity*speed*speed
    end=Math.max(end,start+Math.sqrt((h+radius+1-y)/gravity))
    const rn=r/255,gn=g/255,bn=b/255
    for(const point of chip.vertices){
     data[i++]=point.x-x;data[i++]=point.y-y
     data[i++]=x;data[i++]=y
     data[i++]=start;data[i++]=spin;data[i++]=drift;data[i++]=gravity
     data[i++]=rn;data[i++]=gn;data[i++]=bn
    }
   }
   gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
   return (time:number,released:number)=>{
    if(gl.isContextLost())return undefined
    gl.clear(gl.COLOR_BUFFER_BIT)
    if(time>=end)return false
    gl.uniform1f(seconds,time)
    gl.drawArrays(gl.TRIANGLES,0,released*3)
    return true
   }
  },
  clear(){if(!gl.isContextLost())gl.clear(gl.COLOR_BUFFER_BIT)},
  dispose(){
   if(!gl.isContextLost()){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    gl.bufferData(gl.ARRAY_BUFFER,0,gl.STATIC_DRAW)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
   }
   canvas.width=0;canvas.height=0
  }
 }
}
