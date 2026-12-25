import {useLayoutEffect,useRef,type RefObject} from 'react'
import {fracture,glassTiming,type Point} from '../pages/fracture'

const spread=glassTiming.spreadMs,hold=420,release=1000/glassTiming.releaseRate,fall=820

type GlassProps={
 active:number
 impact:RefObject<Point|undefined>
 onStart:()=>void
 onRelease:()=>void
 onSettled:(index:number)=>void
}

export default function Glass({active,impact,onStart,onRelease,onSettled}:GlassProps){
 const ref=useRef<HTMLCanvasElement>(null)
 const previous=useRef(active)
 useLayoutEffect(()=>{
  const canvas=ref.current!
  const hit=impact.current
  impact.current=undefined
  const index=previous.current
  previous.current=active
  const pane=canvas.parentElement!
  const image=pane.querySelectorAll('img')[index]
  const ctx=canvas.getContext('2d')
  if(index===active||matchMedia('(prefers-reduced-motion: reduce)').matches||
     !image?.naturalWidth||!ctx||!pane.clientWidth||!pane.clientHeight){
   onSettled(active)
   return
  }
  onStart()
  const w=canvas.width=pane.clientWidth
  const h=canvas.height=pane.clientHeight

  // Reproduce the right-aligned, uncropped backdrop under the glass, including
  // the dark area to the left. No pixel readback is needed for remote photos.
  const texture=document.createElement('canvas')
  texture.width=w
  texture.height=h
  const paint=texture.getContext('2d')!
  const scale=Math.min(w/image.naturalWidth,h/image.naturalHeight)
  const iw=image.naturalWidth*scale,ih=image.naturalHeight*scale
  const clip=pane.querySelector('video')
  paint.drawImage(index===0&&clip&&clip.readyState>=2?clip:image,w-iw,(h-ih)/2,iw,ih)
  const edge=paint.createLinearGradient(w-iw,0,w-iw*.77,0)
  edge.addColorStop(0,'#050d11')
  edge.addColorStop(1,'#050d1100')
  paint.fillStyle=edge
  paint.fillRect(0,0,w,h)
  paint.globalCompositeOperation='destination-over'
  paint.fillStyle='#050d11'
  paint.fillRect(0,0,w,h)
  paint.globalCompositeOperation='source-over'
  const bottom=paint.createLinearGradient(0,h,0,h*.83)
  bottom.addColorStop(0,'#02080cf5')
  bottom.addColorStop(1,'#02080c00')
  paint.fillStyle=bottom
  paint.fillRect(0,0,w,h)
  const shade=paint.createLinearGradient(0,0,w,0)
  shade.addColorStop(0,'#050d11f5')
  shade.addColorStop(.5,'#050d11b8')
  shade.addColorStop(.73,'#050d1100')
  paint.fillStyle=shade
  paint.fillRect(0,0,w,h)
  ctx.drawImage(texture,0,0)

  const {chips,strikes,cracks,impacts,hairlines,farthest}=fracture(w,h,null,hit,true,2)
  // Leave the first half alone, then accelerate from 1x to 2x over the
  // next 40% of the wave. Only release times change, never gravity.
  const duration=chips[chips.length-1]?.start??0
  const midpoint=duration*.5
  const rampTime=duration*.4/1.5 // average speed during the ramp
  for(const chip of chips){
   const distance=chip.start-midpoint
   if(distance<=0)continue
   // Invert distance = t + t²/(2*rampTime), then cruise at 2x.
   chip.start=midpoint+(distance<1.5*rampTime
    ? rampTime*(Math.sqrt(1+2*distance/rampTime)-1)
    : rampTime+(distance-1.5*rampTime)/2)
  }
  paint.lineJoin='round'
  for(const [path,weight,color] of [[hairlines,.5,'#e5f7ff80'],[cracks,.85,'#f7ffffae'],[impacts,1.8,'#fff']] as const){
   paint.strokeStyle='#07121b99'
   paint.lineWidth=weight*2
   paint.stroke(path)
   paint.save()
   paint.translate(-weight*.45,-weight*.45)
   paint.strokeStyle=color
   paint.lineWidth=weight
   paint.stroke(path)
   paint.restore()
  }
  // Keep fractures quieter on the reading side without hiding a direct hit.
  paint.globalAlpha=.52
  paint.fillStyle=shade
  paint.fillRect(0,0,w,h)
  // The pattern snapshots the cracked artwork. The canvas itself becomes
  // the stationary pane, with each released triangle punched out just once.
  ctx.fillStyle=ctx.createPattern(texture,'no-repeat')!
  paint.globalAlpha=1
  paint.globalCompositeOperation='destination-out'
  paint.fillStyle=paint.strokeStyle='#000'
  paint.lineWidth=1
  const moving:typeof chips=[]
  let next=0
  ctx.strokeStyle='#dbf6ff66'
  ctx.lineWidth=.7
  let id=0,timer=0
  const start=performance.now()
  function draw(c:CanvasRenderingContext2D,ms:number){
   if(ms<spread){
    c.save()
    c.beginPath()
    for(const {x,y,core} of strikes){
     const radius=core+farthest*(ms/spread)**.68
     c.moveTo(x+radius,y)
     c.arc(x,y,radius,0,Math.PI*2)
    }
    c.clip()
    c.drawImage(texture,0,0)
    c.restore()
   }else if(ms<spread+hold){
    c.drawImage(texture,0,0)
    timer=window.setTimeout(()=>{id=requestAnimationFrame(tick)},spread+hold-ms)
    return
   }else{
    const elapsed=ms-spread-hold
    const first=next
    paint.beginPath()
    while(next<chips.length&&chips[next].start*release<=elapsed){
     const chip=chips[next++]
     const [a,b,d]=chip.vertices
     paint.moveTo(a.x,a.y)
     paint.lineTo(b.x,b.y)
     paint.lineTo(d.x,d.y)
     paint.closePath()
     moving.push(chip)
    }
    if(first===0&&next>0)onRelease()
    if(first!==next&&next<chips.length){
     paint.fill()
     paint.stroke()
    }
    c.clearRect(0,0,w,h)
    if(next<chips.length)c.drawImage(texture,0,0)
    let live=0
    for(const chip of moving){
     const t=(elapsed-chip.start*release)/fall
     if(t>=1)continue
     const x=chip.x+chip.drift*t,y=chip.y+h*chip.gravity*t*t*1.4
     // Rotation and tilt stay inside this radius. Once clear, motion
     // carries the shard farther out, so retire it permanently.
     if(y-chip.radius>h||x+chip.radius<0||x-chip.radius>w)continue
     moving[live++]=chip
     const [a,b,d]=chip.vertices
     c.globalAlpha=1-t*t
     c.setTransform(1,0,0,1,x,y)
     c.rotate(chip.spin*t*3)
     c.scale(Math.cos(chip.spin*t*6),1)
     c.translate(-chip.x,-chip.y)
     c.beginPath()
     c.moveTo(a.x,a.y)
     c.lineTo(b.x,b.y)
     c.lineTo(d.x,d.y)
     c.closePath()
     c.fill()
     c.stroke()
    }
    moving.length=live
    c.resetTransform()
    c.globalAlpha=1
    if(!live&&next===chips.length){
     canvas.width=texture.width=0
     onSettled(active)
     return
    }
   }
   id=requestAnimationFrame(tick)
  }
  function tick(now:number){draw(ctx!,now-start)}
  draw(ctx,0)
  return ()=>{cancelAnimationFrame(id);clearTimeout(timer);canvas.width=0}
 },[active,impact,onStart,onRelease,onSettled])
 return <canvas ref={ref} width={0}/>
}
