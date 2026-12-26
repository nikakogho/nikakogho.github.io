import {openInterests} from '../utils/openInterests'
import {useEffect,useRef,useState,type CSSProperties,type Dispatch,type SetStateAction} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowLeft,FiArrowRight} from 'react-icons/fi'

export type Frame={label:string,to:string,image:string,shortLabel?:string,visible?:boolean}
const wrap=(n:number,length:number)=>((n%length)+length)%length

type ReelProps={
 frames:Frame[]
 selection:[number,Dispatch<SetStateAction<number>>]
}

export default function Reel({frames,selection}:ReelProps){
 const [current,setCurrent]=selection
 // Reserve the opening frames at their settled ratios so the center stays still.
 const [ratios,setRatios]=useState<Record<string,number>>({
  '/dec-temple.webp':.75,'/lattice.webp':.5,'/man-and-machine.webp':720/730,
  '/neurotech.svg':1.5,'/dream-underwater.webp':956/1400
 })
 const track=useRef<HTMLDivElement>(null)
 const drag=useRef<{id:number,x:number,moved:boolean}|null>(null)
 const count=frames.length
 // Size and position the five visible frames in units of the active photo's height.
 const scale=(step:number)=>[1,.89,.8][Math.abs(step)]??.8
 const width=(step:number)=>scale(step)*(ratios[frames[wrap(current+step,count)].image]??.75)
 const offsets=[0]
 for(let n=-2;n<=2;n++)offsets.push(offsets[n+2]+width(n))
 function frameStyle(step:number,label:string){
  const slot=Math.max(-1,Math.min(step+2,5))
  const longest=Math.max(...label.split(' ').map(word=>word.length))
  return {'--ratio':width(step),'--scale':scale(step),'--offset':offsets[slot]??-width(step),
   '--slot':slot,'--caption-size':160/longest+'cqw'} as CSSProperties
 }
 function rotate(by:number){
  setCurrent(i=>wrap(i+by,count))
 }
 function select(i:number){
  setCurrent(i)
 }

 useEffect(()=>{
  const el=track.current!
  let total=0,last=0
  function onWheel(e:WheelEvent){
   const x=e.shiftKey?e.deltaY:e.deltaX
   if(e.ctrlKey||!x||(!e.shiftKey&&Math.abs(x)<Math.abs(e.deltaY)))return
   e.preventDefault()
   const now=performance.now()
   if(now-last>180)total=0
   if(now<last)return
   total+=x
   if(Math.abs(total)>38){
    const delta=Math.sign(total)
    setCurrent(i=>wrap(i+delta,count))
    total=0
    last=now+500
   }else last=now
  }
  el.addEventListener('wheel',onWheel,{passive:false})
  return ()=>el.removeEventListener('wheel',onWheel)
 },[count,setCurrent])

 function release(x?:number){
  const gesture=drag.current
  if(!gesture)return
  track.current?.style.removeProperty('--pull')
  track.current?.classList.remove('dragging')
  if(gesture.moved&&x!==undefined&&Math.abs(x-gesture.x)>36)rotate(Math.sign(gesture.x-x))
  drag.current=null
 }

 return <div className="reel" role="region" aria-label="Interests"
  onKeyDown={e=>{
   const directions=['ArrowLeft','ArrowRight']
   if(e.altKey||e.ctrlKey||!directions.includes(e.key))return
   e.preventDefault()
   const follow=track.current?.contains(e.target as Node)
   rotate(e.key===directions[1]?1:-1)
   if(follow)requestAnimationFrame(()=>track.current?.querySelector('a')?.focus({preventScroll:true}))
  }}>
  <div className="reel-head">
   <button type="button" className="reel-interests" onClick={openInterests}>Interests</button>
   <div className="reel-controls">
    <button aria-label="Previous" onClick={()=>rotate(-1)}><FiArrowLeft/></button>
    <button aria-label="Next" onClick={()=>rotate(1)}><FiArrowRight/></button>
   </div>
  </div>
  <div className="reel-track" ref={track}
    style={{'--length':offsets[5]} as CSSProperties}
    onDragStart={e=>e.preventDefault()}
    onPointerDown={e=>{
     if(e.button===0)drag.current={id:e.pointerId,x:e.clientX,moved:false}
    }}
    onPointerMove={e=>{
     const start=drag.current
     if(!start||start.id!==e.pointerId)return
     const dx=(e.clientX)-start.x
     if(!start.moved&&Math.abs(dx)>6){
      start.moved=true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('dragging')
     }
     if(start.moved)e.currentTarget.style.setProperty('--pull',Math.max(-160,Math.min(160,dx*.6))+'px')
    }}
    onPointerUp={e=>release(e.clientX)}
    onPointerCancel={()=>release()}
    onPointerLeave={()=>{if(!drag.current?.moved)release()}}>
   {frames.map(({image,to,label,shortLabel,visible},i)=>{
    const mid=Math.floor(count/2)
    const step=wrap(i-current+mid,count)-mid
    const picture=<><img draggable={false} src={visible===false?undefined:image} fetchPriority={step===0?'high':'low'} alt="" onLoad={e=>{
     const {naturalWidth,naturalHeight}=e.currentTarget
     const ratio=naturalWidth/naturalHeight
     setRatios(previous=>previous[image]===ratio?previous:{...previous,[image]:ratio})
    }}/><span title={shortLabel&&shortLabel!==label?label:undefined}>{shortLabel??label}{step===0&&<FiArrowRight/>}</span></>
    return <div key={to} className="still" inert={visible===false} data-step={step} data-cover={image.startsWith('covers/')}
      style={frameStyle(step,shortLabel??label)} aria-hidden={Math.abs(step)>2}>
     {step===0?<Link to={to} draggable={false}>{picture}</Link>:
      <button tabIndex={-1} onClick={()=>select(i)}>{picture}</button>}
    </div>
   })}
  </div>
  <div className="reel-tail">
   <div className="reel-index">{frames.map(({label,to},i)=>
    <button key={to} aria-label={label} aria-current={current===i?'step':undefined} onClick={()=>select(i)}/>
   )}</div>
  </div>
 </div>
}
