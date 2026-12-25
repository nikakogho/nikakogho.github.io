import {variant} from '../studies/variant'
import {fracture,glassTiming,type Point} from './fracture'
import {shardLayer} from './shardLayer'
import {useEffect,useRef,useState} from 'react'

function releaseCanvas(el?:HTMLCanvasElement){
 if(el){el.width=0;el.height=0}
}

// Mobile background composition: shows portrait paintings full-bleed and landscape paintings full-width
// (feathered into a blurred ambient fill so wide paintings aren't heavily cropped), behind a clean text-legibility scrim.
function mobileFrame(image:HTMLImageElement,w:number,h:number,id:number){
 const layer=document.createElement('canvas')
 layer.width=w;layer.height=h
 const c=layer.getContext('2d')!
 const nw=image.naturalWidth,nh=image.naturalHeight
 // Trim only literal white scan margins baked into the source files.
 const sx=id===5?nw*(42/1296):id===6?nw*(38/1296):id===0?nw*(187/1440):0
 const sy=id===5?nh*(33/953):id===6?nh*(38/1944):0
 const sw=id===5?nw*(1216/1296):id===6?nw*(1-76/1296):id===0?nw*(1066/1440):nw
 const sh=id===5?nh*(882/953):id===6?nh*(1-76/1944):nh
 const isLandscape=sw>sh
 if(isLandscape){
  // Blurred ambient fill from the painting + full-width uncropped landscape artwork feathered top & bottom.
  c.save()
  c.filter='blur('+Math.max(16,Math.round(w*.045))+'px)'
  const bgScale=Math.max(w/sw,h/sh)*1.12
  const bgW=sw*bgScale,bgH=sh*bgScale
  c.drawImage(image,sx,sy,sw,sh,(w-bgW)/2,(h-bgH)/2,bgW,bgH)
  c.restore()
  const dw=w,dh=Math.round(w*sh/sw)
  const dy=Math.round((h-dh)*.44)
  const plate=document.createElement('canvas')
  plate.width=w;plate.height=h
  const p=plate.getContext('2d')!
  p.drawImage(image,sx,sy,sw,sh,0,dy,dw,dh)
  p.globalCompositeOperation='destination-in'
  const fade=p.createLinearGradient(0,dy,0,dy+dh)
  fade.addColorStop(0,'transparent')
  fade.addColorStop(.14,'black')
  fade.addColorStop(.86,'black')
  fade.addColorStop(1,'transparent')
  p.fillStyle=fade
  p.fillRect(0,0,w,h)
  c.drawImage(plate,0,0)
  releaseCanvas(plate)
 }else{
  // Portrait painting: fit cleanly to width/height without zooming excessively.
  const scale=Math.max(w/sw,h/sh)
  const dw=Math.round(sw*scale),dh=Math.round(sh*scale)
  const dx=Math.round((w-dw)/2),dy=Math.round((h-dh)*.25)
  c.drawImage(image,sx,sy,sw,sh,dx,dy,dw,dh)
 }
 // Clean dark scrim for crisp foreground legibility over every painting.
 const scrim=c.createLinearGradient(0,0,0,h)
 const ink=id===6?'#09121e':id===0?'#120a10':'#0c0d13'
 scrim.addColorStop(0,ink+'bd')
 scrim.addColorStop(.35,ink+'c8')
 scrim.addColorStop(.72,ink+'d4')
 scrim.addColorStop(1,ink+'e6')
 c.fillStyle=scrim
 c.fillRect(0,0,w,h)
 return layer
}

// Frame the portrait over a dark, out-of-focus detail from the same painting.
function frame(image:HTMLImageElement,w:number,h:number){
 if(w<h*.88)return mobileFrame(image,w,h,0)
 const layer=document.createElement('canvas')
 layer.width=w;layer.height=h
 const c=layer.getContext('2d')!
 const nw=image.naturalWidth,nh=image.naturalHeight
 const width=Math.min(.86*h,.73*w)
 const left=Math.min(.70*w-width/2,w-width)
 const height=width*1800/1066
 const top=(h-height)*.47
 c.filter='blur('+Math.round(w*.012)+'px)'
 c.drawImage(image,nw*(195/1440),nh*(330/1800),nw*(700/1440),nh*(960/1800),-w*.06,-h*.08,w*1.12,h*1.16)
 c.filter='none'
 c.fillStyle='#1a0a10a6';c.fillRect(0,0,w,h)
 const plate=document.createElement('canvas')
 plate.width=w;plate.height=h
 const p=plate.getContext('2d')!
 p.drawImage(image,nw*(187/1440),0,nw*(1066/1440),nh,left,top,width,height)
 p.globalCompositeOperation='destination-in'
 const edge=p.createLinearGradient(left,0,left+width,0)
 edge.addColorStop(0,'transparent');edge.addColorStop(.19,'black')
 edge.addColorStop(.87,'black');edge.addColorStop(1,left+width>=w-1?'black':'transparent')
 p.fillStyle=edge;p.fillRect(0,0,w,h)
 c.drawImage(plate,0,0)
 releaseCanvas(plate)
 const shade=c.createLinearGradient(0,0,w,0)
 shade.addColorStop(0,'#120b11dc');shade.addColorStop(.3,'#180e13b8');shade.addColorStop(.56,'transparent')
 c.fillStyle=shade;c.fillRect(0,0,w,h)
 const base=c.createLinearGradient(0,h*.86,0,h)
 base.addColorStop(0,'transparent');base.addColorStop(1,'#10090ed9')
 c.fillStyle=base;c.fillRect(0,0,w,h)
 return layer
}

// Keep the subjects to the right of the directory at different desktop ratios.
function galleryFrame(image:HTMLImageElement,w:number,h:number,id:number){
 if(w<h*.88)return mobileFrame(image,w,h,id)
 const layer=document.createElement('canvas')
 layer.width=w;layer.height=h
 const c=layer.getContext('2d')!
 const nw=image.naturalWidth,nh=image.naturalHeight
 const mirror=id===6,portrait=mirror||id===11||id===13||id===14||id===15||id===16,rider=id===5
 const sx=rider?nw*(42/1296):mirror?nw*(38/1296):0
 const sy=rider?nh*(33/953):mirror?nh*(38/1944):0
 const sw=rider?nw*(1216/1296):mirror?nw*(1-76/1296):nw
 const sh=rider?nh*(882/953):mirror?nh*(1-76/1944):nh
 const width=portrait?h*sw/sh:Math.max(h*sw/sh,w*(rider ? .78:1))
 const height=portrait?h:width*sh/sw
 const left=portrait ? Math.min((mirror?.715:.695)*w-width/2,w-width):rider ? .53*w-.375*width:w-width
 const top=(h-height)*(portrait ? .48:rider ? .52:.56)
 const edge=c.createLinearGradient(left,0,left+width,0)
 edge.addColorStop(0,left<=0?'black':'transparent')
 edge.addColorStop(portrait ? .14:.18,'black')
 edge.addColorStop(.86,'black')
 edge.addColorStop(1,left+width>=w-.5?'black':'transparent')
 c.drawImage(image,sx,sy,sw,sh,left,top,width,height)
 c.globalCompositeOperation='destination-in'
 c.fillStyle=edge;c.fillRect(0,0,w,h)
 if(top>0){
  const vertical=c.createLinearGradient(0,top,0,top+height)
  vertical.addColorStop(0,'transparent');vertical.addColorStop(.045,'black')
  vertical.addColorStop(.95,'black');vertical.addColorStop(1,'transparent')
  c.fillStyle=vertical;c.fillRect(0,0,w,h)
 }
 if(portrait||left>0||top>0){
  c.globalCompositeOperation='destination-over'
  c.filter='blur('+w*.015+'px)'
  if(mirror){
   // Sample the cool slate-blue wall region on the left of the artwork for the blurred backdrop.
   c.drawImage(image,sx,sy+sh*.08,sw*.52,sh*.62,-w*.08,-h*.08,w*1.16,h*1.16)
  }else{
   c.drawImage(image,sx+sw*.07,sy+sh*.12,sw*.73,sh*.68,-w*.08,-h*.08,w*1.16,h*1.16)
  }
  c.filter='none'
 }
 c.globalCompositeOperation='source-over'
 const shade=c.createLinearGradient(0,0,w,0)
 const ink=mirror?'#0a1524':portrait?'#101018':rider?'#170e10':'#0c1717'
 shade.addColorStop(0,ink+(mirror?'e0':'ef'));shade.addColorStop(.28,ink+(mirror?'cc':'dc'))
 shade.addColorStop(.40,ink+(mirror?'9e':'ba'));shade.addColorStop(.58,ink+'05')
 if(portrait)shade.addColorStop(1,ink+(mirror?'6e':'85'))
 c.fillStyle=shade;c.fillRect(0,0,w,h)
 const base=c.createLinearGradient(0,h*.8,0,h)
 base.addColorStop(0,'transparent');base.addColorStop(1,mirror?'#08101cd9':'#0a0809df')
 c.fillStyle=base;c.fillRect(0,0,w,h)
 return layer
}

const bases:Record<number,string>={
 6:'/dec6',
 0:'/hourglass',
 5:'/rider',
 11:'/dec-monochrome',
 12:'/samsara',
 13:'/dec-monk',
 14:'/dec-web',
 15:'/dec-temple',
 16:'/dec-helix',
 17:'/dec-overvision',
}
const ids=Object.keys(bases).map(Number)

// Rotation and foreshortening shared by all shards at the same spin phase.
const poses=Array.from({length:4097},(_,i)=>{
 const phase=(i-2048)/2048
 const a=Math.cos(8*phase),b=Math.sin(8*phase),tilt=Math.cos(10*phase)
 return {a,b,u:-b*tilt,v:a*tilt,glint:Math.abs(tilt)<.47}
})

export default function Mural({onChange,onBreak,description}:{description:string,onChange:(id:number)=>void,onBreak?:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null)
 const overlay=useRef<HTMLCanvasElement>(null)
 const advance=useRef<(hit?:Point)=>void>(()=>{})
 const callbacks=useRef({onChange,onBreak})
 callbacks.current={onChange,onBreak}
 const [ready,setReady]=useState(false)
 useEffect(()=>{
  const element=canvas.current!,c=element.getContext('2d')!
  const compact=matchMedia('(pointer: coarse)').matches||window.innerWidth<=760
  const assetFor=(id:number)=>bases[id]+(compact?'-mobile.webp':'.webp')
  const load=async(src:string)=>{
   const image=new Image()
   image.decoding='async'
   image.src=src
   await image.decode()
   return image
  }
  // Keep at most 2 decoded paintings in RAM (current + next); the HTTP cache handles instant reload on revisit.
  const pictures=new Map<number,HTMLImageElement>()
  const inflight=new Map<number,Promise<HTMLImageElement>>()
  function prepare(id:number):Promise<HTMLImageElement>{
   const cached=pictures.get(id)
   if(cached)return Promise.resolve(cached)
   const pending=inflight.get(id)
   if(pending)return pending
   const p=load(assetFor(id)).then(img=>{
    pictures.set(id,img)
    inflight.delete(id)
    return img
   }).catch(err=>{
    inflight.delete(id)
    throw err
   })
   inflight.set(id,p)
   return p
  }
  function prunePictures(){
   for(const key of Array.from(pictures.keys())){
    if(key!==current&&key!==next)pictures.delete(key)
   }
  }

  let current=variant===10&&window.innerWidth>900?14:ids[Math.floor(Math.random()*ids.length)]
  let scene:HTMLCanvasElement|undefined,animation=0,disposed=false,timer:number|undefined
  function render(id:number,w:number,h:number){
   const img=pictures.get(id)!
   if(window.innerWidth<=760)return mobileFrame(img,w,h,id)
   return id===0?frame(img,w,h):galleryFrame(img,w,h,id)
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const {releaseRate,spreadMs}=glassTiming
  const fallSpeed=1.5,holdMs=200
  let layer:ReturnType<typeof shardLayer>|null=null
  let glAttempted=false
  function prepareBreak(hit?:Point){
   const {width:w,height:h}=element
   // Extract ImageData lazily only when computing a fracture so idle RAM stays minimal.
   const pixels=scene!.getContext('2d')!.getImageData(0,0,w,h).data
   const mesh=fracture(w,h,pixels,hit,compact)
   if(!glAttempted){
    glAttempted=true
    layer=shardLayer(overlay.current!)??null
   }
   const drawBatch=layer?.prepare(mesh,w,h,w/element.clientWidth,releaseRate,fallSpeed)
   return {...mesh,drawBatch}
  }
  let pool:number[]=[],next:number|undefined
  let prepared:HTMLCanvasElement|undefined,pattern:ReturnType<typeof prepareBreak>|undefined
  let cancelPrep=()=>{}

  function pickNext(){
   if(next!==undefined)return next
   if(!pool.length)pool=ids.filter(id=>id!==current)
   next=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
   return next
  }

  // Only preload the single next painting during browser idle time.
  function precompute(){
   cancelPrep()
   if(!scene||animation||ids.length<2||document.hidden)return
   const targetId=pickNext()
   const work=()=>{
    if(disposed||animation||next!==targetId||document.hidden)return
    void prepare(targetId).then(()=>{
     if(disposed||animation||next!==targetId||!scene)return
     const {width,height}=element
     releaseCanvas(prepared)
     prepared=render(targetId,width,height)
     if(!reduced.matches)pattern=prepareBreak()
    }).catch(()=>{})
   }
   if(typeof window.requestIdleCallback==='function'){
    const id=window.requestIdleCallback(work,{timeout:3500})
    cancelPrep=()=>window.cancelIdleCallback(id)
   }else{
    const id=window.setTimeout(work,900)
    cancelPrep=()=>clearTimeout(id)
   }
  }

  function schedule(){
   clearTimeout(timer)
   if(document.hidden)return
   precompute()
   if(window.innerWidth<=900&&!location.search.includes('sample=')){
    timer=window.setTimeout(()=>advance.current(),(10+Math.floor(Math.random()*21))*1000)
   }
  }

  const onVisibility=()=>{
   if(document.hidden){
    cancelPrep();clearTimeout(timer)
   }else if(scene&&!animation){
    schedule()
   }
  }
  document.addEventListener('visibilitychange',onVisibility)

  const resize=()=>{
   if(!element.clientWidth||!element.clientHeight||!pictures.has(current))return
   const scale=Math.min(devicePixelRatio,2,2400/element.clientWidth,Math.sqrt((compact?900000:3000000)/(element.clientWidth*element.clientHeight)))
   const w=Math.round(element.clientWidth*scale),h=Math.round(element.clientHeight*scale)
   if(scene&&element.width===w&&element.height===h)return
   releaseCanvas(prepared);prepared=undefined;pattern=undefined
   element.width=w;element.height=h
   releaseCanvas(scene)
   scene=render(current,w,h)
   c.clearRect(0,0,w,h)
   c.drawImage(scene,0,0)
   precompute()
  }
  const observer=new ResizeObserver(resize)

  async function init(){
   try{
    await prepare(current)
   }catch{
    const fallback=ids.find(id=>id!==current)
    if(fallback===undefined)return
    current=fallback
    try{await prepare(current)}catch{return}
   }
   if(disposed)return
   callbacks.current.onChange(current)
   resize()
   observer.observe(element)
   if(ids.length>=2){
    setReady(true)
    schedule()
   }
  }
  void init()

  advance.current=(hit)=>{
   if(!scene||animation)return
   const targetId=pickNext()
   if(!pictures.has(targetId)){
    void prepare(targetId).then(()=>{
     if(!disposed&&!animation)advance.current(hit)
    }).catch(()=>{})
    return
   }
   cancelPrep()
   clearTimeout(timer)
   const w=element.width,h=element.height
   const source=scene
   const mesh=reduced.matches?undefined:(!hit&&pattern)||prepareBreak(hit)
   pattern=undefined
   current=targetId;next=undefined
   scene=prepared??render(current,w,h)
   prepared=undefined
   prunePictures()
   const target=scene
   if(!mesh){
    c.clearRect(0,0,w,h);c.drawImage(target,0,0);releaseCanvas(source);callbacks.current.onChange(current);schedule();return
   }
   callbacks.current.onBreak?.()
   const {chips,strikes,impacts,cracks,hairlines,farthest,drawBatch}=mesh
   const pane=document.createElement('canvas')
   pane.width=w;pane.height=h
   const glass=pane.getContext('2d')!
   glass.drawImage(source,0,0)
   releaseCanvas(source)
   const unit=w/element.clientWidth
   glass.lineJoin='round'
   glass.globalCompositeOperation='source-atop'
   for(const [lines,weight] of [[hairlines,.44],[cracks,.78],[impacts,1.65]] as const){
    glass.strokeStyle='#0a111996';glass.lineWidth=weight*unit*2
    glass.stroke(lines)
    glass.save()
    glass.translate(-.4*weight*unit,-.45*weight*unit)
    glass.lineWidth=weight*unit
    glass.strokeStyle=lines===impacts?'#f7ffff':lines===cracks?'#f7ffffce':'#e5f7ff91'
    glass.stroke(lines)
    glass.restore()
   }
   glass.globalCompositeOperation='destination-out'
   glass.lineWidth=1.4
   glass.strokeStyle='black'
   c.lineWidth=unit*.58
   let released=0,credited=false,paneReleased=false,targetBaseDrawn=false
   let begin:number|undefined
   let lastFrame=-1
   const finish=()=>{
    releaseCanvas(pane)
    animation=0
    schedule()
   }
   function draw(now:number){
    begin??=now
    const elapsed=now-begin
    // Skip redundant redraws on fast displays without slowing the simulation.
    const frameIdx=Math.floor((elapsed+1)*60/1000)
    if(!compact&&frameIdx===lastFrame&&target===scene){
     animation=requestAnimationFrame(draw);return
    }
    lastFrame=frameIdx
    const t=target!==scene?Infinity:(elapsed-spreadMs-holdMs)*releaseRate/1000
    if(!credited&&t>.25){callbacks.current.onChange(current);credited=true}
    if(t===Infinity){
     layer?.clear()
     c.clearRect(0,0,w,h)
     c.drawImage(scene!,0,0)
     finish();return
    }
    // Show each impact ring immediately, then hold the fully cracked pane.
    if(t<0){
     if(elapsed<spreadMs){
      c.save()
      c.beginPath()
      const growth=farthest*Math.pow(elapsed/spreadMs,.68)
      for(const {x,y,core} of strikes){
       const radius=core+growth
       c.moveTo(x+radius,y);c.arc(x,y,radius,0,2*Math.PI)
      }
      c.clip();c.drawImage(pane,0,0);c.restore()
     }else{c.clearRect(0,0,w,h);c.drawImage(pane,0,0)}
     animation=requestAnimationFrame(draw);return
    }
    const prevReleased=released
    if(released<chips.length&&chips[released].start<=t){
     glass.beginPath()
     while(released<chips.length&&chips[released].start<=t){
      const [p0,p1,p2]=chips[released++].vertices
      glass.moveTo(p0.x,p0.y);glass.lineTo(p1.x,p1.y);glass.lineTo(p2.x,p2.y);glass.closePath()
     }
     glass.fill();glass.stroke()
    }
    if(drawBatch){
     // On WebGL2, only re-composite the 2D base canvas when new shards actually detached (or once when finished).
     if(released<chips.length){
      if(!targetBaseDrawn||released!==prevReleased){
       c.clearRect(0,0,w,h)
       c.drawImage(target,0,0)
       c.drawImage(pane,0,0)
       targetBaseDrawn=true
      }
     }else if(!paneReleased){
      c.clearRect(0,0,w,h)
      c.drawImage(target,0,0)
      releaseCanvas(pane)
      paneReleased=true
     }
     const active=drawBatch(t/releaseRate,released)
     if(active)animation=requestAnimationFrame(draw)
     else finish()
     return
    }
    // Canvas 2D fallback (mobile/no-WebGL2).
    c.clearRect(0,0,w,h)
    c.drawImage(target,0,0)
    if(released<chips.length)c.drawImage(pane,0,0)
    else if(!paneReleased){releaseCanvas(pane);paneReleased=true}
    // Let the last shard clear the bottom independently of the fracture wave.
    let falling=false
    for(const {start,vertices:[p0,p1,p2],x,y,radius,spin,drift,gravity,r,g,b:bl} of chips){
     // Keep spin and lateral drift independent of vertical fall speed.
     const age=(t-start)/releaseRate
     if(age<0)break
     const fallTime=age*fallSpeed
     const bottomY=y+h*gravity*fallTime*fallTime
     if(bottomY-radius>h+1)continue
     falling=true
     const {a,b,u,v,glint}=poses[2048+Math.round(2048*age*spin)]
     c.setTransform(a,b,u,v,x+drift*age-a*x-u*y,bottomY-b*x-v*y)
     c.beginPath()
     c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.lineTo(p2.x,p2.y);c.closePath()
     c.fillStyle='rgb('+r+','+g+','+bl+')'
     c.fill()
     if(glint||!compact){
      c.strokeStyle=glint?'#f1f9ff90':'#f1f9ff2e'
      c.stroke()
     }
    }
    c.resetTransform()
    if(released===chips.length&&!falling){finish();return}
    animation=requestAnimationFrame(draw)
   }
   animation=requestAnimationFrame(draw)
  }
  return ()=>{
   disposed=true
   cancelPrep()
   clearTimeout(timer)
   document.removeEventListener('visibilitychange',onVisibility)
   observer.disconnect()
   cancelAnimationFrame(animation)
   layer?.dispose()
   releaseCanvas(scene)
   releaseCanvas(prepared)
   releaseCanvas(element)
   pictures.clear()
  }
 },[])
 return <>
  <canvas className="mural" ref={canvas} role="img" aria-label={description}/>
  <canvas className="mural" ref={overlay} aria-hidden="true"/>
  {ready&&<button className="mural-hit" aria-label="Shatter the wall to change artwork" onClick={event=>{
   const el=canvas.current!,rect=el.getBoundingClientRect()
   advance.current(event.detail?{
    x:(event.clientX-rect.left)*el.width/rect.width,
    y:(event.clientY-rect.top)*el.height/rect.height
   }:undefined)
  }}/>}
 </>
}
