export type Point={x:number,y:number}
const tau=Math.PI*2
const distSq=(a:Point,b:Point)=>{const dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy}
const lengthBetween=(a:Point,b:Point)=>Math.sqrt(distSq(a,b))

// Restrict a polygon to one side of a straight cut.
function clip(points:Point[],side:(p:Point)=>number){
 const result:Point[]=[]
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length]
  const u=side(a),v=side(b)
  if(u>=0)result.push(a)
  if(u*v<0)result.push({x:a.x+(b.x-a.x)*u/(u-v),y:a.y+(b.y-a.y)*u/(u-v)})
 }
 return result
}

export const glassTiming={spreadMs:300,releaseRate:.19}

export function fracture(w:number,h:number,pixels:Uint8ClampedArray|null,hit?:Point,compact=false,depth=compact?1:3){
 const count=1+Math.floor(Math.random()*6)
 const origins:Point[]=hit?[hit]:[]
 const minSepSq=(.17*Math.min(w,h))**2
 while(origins.length<count){
  const margin=pixels ? .05 : 0
  const p={x:(margin+(1-2*margin)*Math.random())*w,y:(margin+(1-2*margin)*Math.random())*h}
  if(origins.every(q=>distSq(p,q)>minSepSq))origins.push(p)
 }
 const chips:{vertices:[Point,Point,Point],x:number,y:number,radius:number,start:number,spin:number,gravity:number,drift:number,r:number,g:number,b:number}[]=[]
 const impacts=new Path2D(),cracks=new Path2D(),hairlines=new Path2D()
 const step=Math.max(w,h)/(compact?18:24)
 const halves:{weight:number,divide:(pieces:number)=>void}[][]=[[],[]]
 const strikes:{x:number,y:number,core:number}[]=[]
 const maxX=w-1,maxY=h-1
 function sampleChannel(px:number,py:number){
  const cx=px<0?0:px>maxX?maxX:px|0
  const cy=py<0?0:py>maxY?maxY:py|0
  return 4*(cy*w+cx)
 }
 for(const origin of origins){
  // Adjacent impact patterns meet at their perpendicular bisector.
  const cuts=[(p:Point)=>p.x,(p:Point)=>w-p.x,(p:Point)=>p.y,(p:Point)=>h-p.y]
  for(const q of origins)if(q!==origin){
   cuts.push(p=>((q.x+origin.x)/2-p.x)*(q.x-origin.x)+((q.y+origin.y)/2-p.y)*(q.y-origin.y))
  }
  let cell=[{x:0,y:0},{x:w,y:0},{x:w,y:h},{x:0,y:h}]
  for(const cut of cuts.slice(4))cell=clip(cell,cut)
  const reach=Math.max(...cell.map(p=>lengthBetween(p,origin)))
  const size=.55+Math.random()*1.12
  const phase=Math.random()*tau,oval=.12+Math.random()*.19
  function split(points:Point[]){
   for(const cut of cuts){
    points=clip(points,cut)
    if(points.length<3)return
   }
   // Clipping at a frame edge can introduce extra vertices.
   for(let i=1;i<points.length-1;i++){
    const a=points[0],b=points[i],d=points[i+1]
    const area=Math.abs((b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x))
    if(area<.1)continue
    if(pixels)bisect(a,b,d,2**depth)
    else{
     const side=(a.x+b.x+d.x)/3<w/2?0:1
     // Leave triangles crossing the center intact to avoid a visible seam.
     const inside=side?Math.min(a.x,b.x,d.x)>=w/2:Math.max(a.x,b.x,d.x)<w/2
     halves[side].push({weight:inside?area:0,divide:pieces=>bisect(a,b,d,pieces)})
    }
   }
  }
  function bisect(a:Point,b:Point,d:Point,pieces:number){
   if(pieces===1){addShard(a,b,d);return}
   // Compare squared edge lengths to avoid sqrt calls across ~16k recursive splits.
   const ab=distSq(a,b),bd=distSq(b,d),da=distSq(d,a)
   if(bd>ab&&bd>=da)[a,b,d]=[b,d,a]
   else if(da>ab)[a,b,d]=[d,a,b]
   const mid={x:(a.x+b.x)*.5,y:(a.y+b.y)*.5}
   const left=Math.floor(pieces/2)
   bisect(a,mid,d,left)
   bisect(mid,b,d,pieces-left)
  }
  function addShard(a:Point,b:Point,d:Point){
   const x=(a.x+b.x+d.x)/3,y=(a.y+b.y+d.y)/3
   // Skip transparent regions outside uncropped mobile paintings so empty space never shatters.
   const o0=sampleChannel(x,y)
   if(pixels&&pixels[o0+3]<16)return
   const dax=a.x-x,day=a.y-y,dbx=b.x-x,dby=b.y-y,ddx=d.x-x,ddy=d.y-y
   const radius=Math.sqrt(Math.max(dax*dax+day*day,dbx*dbx+dby*dby,ddx*ddx+ddy*ddy))
   // Average opaque interior samples unique to this leaf triangle (centroid + 3 vertex-insets)
   // so every bisected shard matches its exact piece of the painting.
   const o1=sampleChannel((x+a.x)*.5,(y+a.y)*.5)
   const o2=sampleChannel((x+b.x)*.5,(y+b.y)*.5)
   const o3=sampleChannel((x+d.x)*.5,(y+d.y)*.5)
   let sr=0,sg=0,sb=0,n=1
   if(pixels){
   sr=pixels[o0];sg=pixels[o0+1];sb=pixels[o0+2]
   if(pixels[o1+3]>=16){sr+=pixels[o1];sg+=pixels[o1+1];sb+=pixels[o1+2];n++}
   if(pixels[o2+3]>=16){sr+=pixels[o2];sg+=pixels[o2+1];sb+=pixels[o2+2];n++}
   if(pixels[o3+3]>=16){sr+=pixels[o3];sg+=pixels[o3+1];sb+=pixels[o3+2];n++}
   }
   const r=(sr/n)|0,g=(sg/n)|0,bl=(sb/n)|0
   const ox=origin.x-x,oy=origin.y-y
   const start=Math.sqrt(ox*ox+oy*oy)
   chips.push({vertices:[a,b,d],x,y,radius,start,r,g,b:bl,spin:Math.random()-.5,
    drift:(Math.random()-.5)*step*1.5,gravity:.74+Math.random()*.28})
  }
  const spokes=(compact?23:34)+Math.floor(Math.random()*10)
  const rotation=Math.random()*tau
  const angles=Array.from({length:spokes},(_,i)=>rotation+(i+Math.random()*.56)*tau/spokes)
  // Long primary fractures, short splinters and occasional secondary forks.
  const rays=angles.map((_,i)=>i%4===0||Math.random()<.1
   ? 6+Math.floor(Math.random()*25):1+Math.floor(Math.random()*5))
  const contours=angles.map(a=>oval*Math.sin(2*a+phase)+.1*Math.sin(3*a-phase)+.05*Math.cos(5*a+phase))
  let previous=angles.map(()=>origin)
  for(let r=step*.14*size,band=0;r<reach+step*4;r+=Math.min(step,r*.86),band++){
   const ring=angles.map((angle,i)=>{
    const distance=r+contours[i]*Math.min(r,step)+(Math.random()-.5)*Math.min(r*.29,step*.45)
    const direction=angle+(Math.random()-.5)*Math.min(.04,step*.18/r)
    return {x:origin.x+Math.cos(direction)*distance,y:origin.y+Math.sin(direction)*distance}
   })
   if(band===2)strikes.push({...origin,core:Math.max(...ring.map(p=>lengthBetween(p,origin)))+3})
   for(let i=0;i<spokes;i++){
    const j=(i+1)%spokes
    const a=previous[i],b=previous[j],d=ring[i],e=ring[j]
    split([a,d,e]);if(a!==origin)split([a,e,b])
    const edges:[Point,Point,Path2D][]=[]
    const arc=Math.sin(angles[i]*3+phase)+.68*Math.cos(angles[i]*5-phase)
    if(band===2&&arc>-.48)edges.push([d,e,arc>.05?impacts:cracks])
    else if(band<4&&Math.random()<.48)edges.push([d,e,band===0?cracks:hairlines])
    else if(band>=4&&band<Math.min(rays[i],rays[j])&&Math.random()<.22)edges.push([d,e,hairlines])
    if(band<rays[i]){
     edges.push([a,d,band===0&&Math.random()<.46?impacts:rays[i]>6&&band<rays[i]*.56?cracks:hairlines])
     if(band>0&&band<4&&Math.random()<.4)edges.push([a,e,hairlines])
     if(band>=4&&Math.random()<.13){
      // Fork off at a shallow angle and taper toward the adjacent ray.
      const k=.1+Math.random()*.28
      edges.push([a,{x:d.x+k*(e.x-d.x),y:d.y+k*(e.y-d.y)},hairlines])
     }
    }
    for(const [from,to,path] of edges){
     let line=[from,to]
     for(const cut of cuts){
      const u=cut(line[0]),v=cut(line[1])
      if(u<0&&v<0){line=[];break}
      if(u<0||v<0)line[u<0?0:1]={x:line[0].x+(line[1].x-line[0].x)*u/(u-v),y:line[0].y+(line[1].y-line[0].y)*u/(u-v)}
     }
     if(line.length){
      path.moveTo(line[0].x,line[0].y);path.lineTo(line[1].x,line[1].y)
     }
    }
   }
   previous=ring
  }
 }
 // Random strike locations can put very different numbers of triangles on
 // each side. Preserve the right-side density and a 1:2 count by center.
 if(!pixels){
  const originalCount=(halves[0].length+halves[1].length)*2**depth
  const halfCount=Math.max(halves[0].length,Math.ceil(originalCount/4))
  halves.forEach((base,side)=>{
   const extra=halfCount*(side+1)-base.length
   const area=base.reduce((sum,t)=>sum+t.weight,0)
   let cumulative=0,assigned=0
   for(const {weight,divide} of base){
    cumulative+=weight
    const total=area?Math.round(extra*cumulative/area):0
    divide(1+total-assigned)
    assigned=total
   }
  })
 }
 const farthest=chips.reduce((max,chip)=>Math.max(max,chip.start),0)
 const denom=Math.max(1e-6,farthest-step*.95)
 for(const chip of chips){
  const delayMs=1+Math.floor(Math.random()*20)
  // Each cell belongs to its nearest strike. Keep a small jittered core.
  const fraction=Math.max(0,chip.start-step*.95)/denom
  // Ease-in release wave: slow peel over the first ~1.5s, accelerating outward near the end.
  const eased=Math.sqrt(fraction)
  chip.start=(delayMs+(500-delayMs)*eased)/1000
 }
 chips.sort((a,b)=>a.start-b.start)
 return {chips,strikes,impacts,cracks,hairlines,farthest}
}
