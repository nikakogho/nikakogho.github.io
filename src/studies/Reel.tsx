import {openInterests} from '../utils/openInterests'
import {useEffect,useRef,useState,type CSSProperties,type Dispatch,type SetStateAction} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowLeft,FiArrowRight,FiArrowUp,FiArrowDown,FiPause,FiPlay} from 'react-icons/fi'
import {useMediaQuery} from 'usehooks-ts'

export type Frame={label:string,to:string,image:string,shortLabel?:string,visible?:boolean}
const wrap=(n:number,length:number)=>((n%length)+length)%length

type ReelProps={
 frames:Frame[]
 vertical?:boolean
 fitted?:boolean
 selection?:[number,Dispatch<SetStateAction<number>>]
}

export default function Reel({frames,vertical=false,fitted=false,selection}:ReelProps){
 const localSelection=useState(2)
 const [current,setCurrent]=selection??localSelection
 const reduced=useMediaQuery('(prefers-reduced-motion: reduce)')
 const [playing,setPlaying]=useState(!fitted&&!reduced)
 const [over,setOver]=useState(false)
 // Reserve the opening frames at their settled ratios so the center stays still.
 const [ratios,setRatios]=useState<Record<string,number>>({
  '/dec-temple.webp':.75,'/lattice.webp':.5,'/man-and-machine.webp':720/814,
  '/neurotech.svg':1.5,'/dream-underwater.webp':956/1400
 })
 const track=useRef<HTMLDivElement>(null)
 const drag=useRef<{id:number,x:number,moved:boolean}|null>(null)
 const count=frames.length
 // Size and position the five visible frames in units of the active photo's height.
 const scale=(step:number)=>[1,.89,.8][Math.abs(step)]??.8
 const width=(step:number)=>scale(step)*(ratios[frames[wrap(current+step,count)].image]??.75)
 const offsets=[0]
 if(fitted)for(let n=-2;n<=2;n++)offsets.push(offsets[n+2]+width(n))
 function frameStyle(step:number,image:string,label:string){
  if(!fitted)return {'--photo':'url(/'+image+')'} as CSSProperties
  const slot=Math.max(-1,Math.min(step+2,5))
  const longest=Math.max(...label.split(' ').map(word=>word.length))
  return {'--ratio':width(step),'--scale':scale(step),'--offset':offsets[slot]??-width(step),
   '--slot':slot,'--caption-size':160/longest+'cqw'} as CSSProperties
 }
 function rotate(by:number){
  setPlaying(false)
  setCurrent(i=>wrap(i+by,count))
 }
 function select(i:number){
  setPlaying(false)
  setCurrent(i)
 }

 useEffect(()=>{if(reduced)setPlaying(false)},[reduced])
 useEffect(()=>{
  if(!playing||over)return
  const id=window.setInterval(()=>{
   if(!document.hidden&&!track.current?.matches(':focus-within'))setCurrent(i=>wrap(i+1,count))
  },6000)
  return ()=>clearInterval(id)
 },[playing,over,count,setCurrent])

 useEffect(()=>{
  const el=track.current!
  let total=0,last=0
  function onWheel(e:WheelEvent){
   const x=vertical?(e.deltaY||e.deltaX):e.shiftKey?e.deltaY:e.deltaX
   if(e.ctrlKey||!x||(!vertical&&!e.shiftKey&&Math.abs(x)<Math.abs(e.deltaY)))return
   e.preventDefault()
   const now=performance.now()
   if(now-last>180)total=0
   if(now<last)return
   total+=x
   if(Math.abs(total)>38){
    const delta=Math.sign(total)
    setPlaying(false)
    setCurrent(i=>wrap(i+delta,count))
    total=0
    last=now+500
   }else last=now
  }
  el.addEventListener('wheel',onWheel,{passive:false})
  return ()=>el.removeEventListener('wheel',onWheel)
 },[count,vertical,setCurrent])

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
   const directions=vertical?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight']
   if(e.altKey||e.ctrlKey||!directions.includes(e.key))return
   e.preventDefault()
   const follow=track.current?.contains(e.target as Node)
   rotate(e.key===directions[1]?1:-1)
   if(follow)requestAnimationFrame(()=>track.current?.querySelector('a')?.focus({preventScroll:true}))
  }}>
  <div className="reel-head">
   {fitted?<button type="button" className="reel-interests" onClick={openInterests}>Interests</button>:<h2>Some of my interests are</h2>}
   <div className="reel-controls">
    <button aria-label="Previous" onClick={()=>rotate(-1)}>{vertical?<FiArrowUp/>:<FiArrowLeft/>}</button>
    {!fitted&&<button aria-label={playing?'Pause':'Play'} onClick={()=>setPlaying(!playing)}>{playing?<FiPause/>:<FiPlay/>}</button>}
    <button aria-label="Next" onClick={()=>rotate(1)}>{vertical?<FiArrowDown/>:<FiArrowRight/>}</button>
   </div>
  </div>
  <div className="reel-track" ref={track}
    style={fitted?{'--length':offsets[5]} as CSSProperties:undefined}
    onMouseEnter={()=>setOver(true)} onMouseLeave={()=>setOver(false)}
    onDragStart={e=>e.preventDefault()}
    onPointerDown={e=>{
     if(e.button===0)drag.current={id:e.pointerId,x:vertical?e.clientY:e.clientX,moved:false}
    }}
    onPointerMove={e=>{
     const start=drag.current
     if(!start||start.id!==e.pointerId)return
     const dx=(vertical?e.clientY:e.clientX)-start.x
     if(!start.moved&&Math.abs(dx)>6){
      start.moved=true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.add('dragging')
     }
     if(start.moved)e.currentTarget.style.setProperty('--pull',Math.max(-160,Math.min(160,dx*.6))+'px')
    }}
    onPointerUp={e=>release(vertical?e.clientY:e.clientX)}
    onPointerCancel={()=>release()}
    onPointerLeave={()=>{if(!drag.current?.moved)release()}}>
   {frames.map(({image,to,label,shortLabel,visible},i)=>{
    const mid=Math.floor(count/2)
    const step=wrap(i-current+mid,count)-mid
    const picture=<><img draggable={false} src={visible===false?undefined:fitted?image:'/'+image} fetchPriority={step===0?'high':'low'} alt="" onLoad={fitted?e=>{
     const {naturalWidth,naturalHeight}=e.currentTarget
     const ratio=naturalWidth/naturalHeight
     setRatios(previous=>previous[image]===ratio?previous:{...previous,[image]:ratio})
    }:undefined}/><span title={shortLabel&&shortLabel!==label?label:undefined}>{shortLabel??label}{step===0&&<FiArrowRight/>}</span></>
    return <div key={to} className="still" inert={visible===false} data-step={step} data-cover={image.startsWith('covers/')}
      style={frameStyle(step,image,shortLabel??label)} aria-hidden={Math.abs(step)>2}>
     {step===0?<Link to={to} draggable={false}>{picture}</Link>:
      <button tabIndex={-1} onClick={()=>select(i)}>{picture}</button>}
    </div>
   })}
  </div>
  <div className="reel-tail">
   <div className="reel-index">{frames.map(({label,to},i)=>
    <button key={to} aria-label={label} aria-current={current===i?'step':undefined} onClick={()=>select(i)}/>
   )}</div>
   {!fitted&&<button type="button" onClick={openInterests}>Interests <FiArrowRight/></button>}
  </div>
 </div>
}
