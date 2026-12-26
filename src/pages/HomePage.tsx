import {useDesktop} from '../utils/useDesktop'
import {openInterests} from '../utils/openInterests'
import {FiArrowLeft,FiChevronDown} from 'react-icons/fi'
import {useCallback,useRef,useState,useLayoutEffect} from 'react'
import {Link} from 'react-router-dom'
import {useMediaQuery} from 'usehooks-ts'
import {FiArrowRight,FiArrowUpRight,FiMail} from 'react-icons/fi'
import {filmTopics} from '../studies/circleData'
import {useFilm} from '../studies/useFilm'
import {profileLinks} from '../data/profileLinks'
import Reel from '../studies/Reel'
import FrameDetails from '../studies/FrameDetails'
import References from '../studies/References'
import Glass from '../studies/Glass'
import MediaLightbox,{type LightboxState} from '../components/MediaLightbox'
const title=<h1>Nika Koghuashvili</h1>
const roleText=<>I do <Link to="/research">AI alignment research</Link> <span>at <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer">LASR Labs</a>.</span></>
const role=<p className="v-role">{roleText}</p>
const contacts=[...profileLinks].sort((a,b)=>Number(a.external)-Number(b.external))
const social=<footer className="v-social">
 {contacts.map(p=><a key={p.id} href={p.href} target={p.external?'_blank':undefined} rel="noreferrer">
  {p.id==='email'?<><FiMail/> {p.href.slice(7)}</>:p.label}
 </a>)}
</footer>
const project=<a className="sft" href="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft" target="_blank" rel="noreferrer">
 Understanding And <span>Stress-Testing</span> Alignment SFT <FiArrowUpRight/>
</a>
const currentWork=<div className="now"><span>Current work</span>{project}</div>
function bareBackground(event:React.MouseEvent<HTMLDivElement>){
 const target=event.target
 if(!(target instanceof Element)||!event.currentTarget.contains(target)||target.closest('a,button,dialog,.reel-track,.reference'))return false
 // Ignore the painted text, but allow the blank remainder of each line.
 for(const node of target.childNodes){
  if(node.nodeType!==Node.TEXT_NODE)continue
  const range=document.createRange()
  range.selectNodeContents(node)
  for(const box of range.getClientRects()){
   if(event.clientX>=box.left&&event.clientX<=box.right&&event.clientY>=box.top-5&&event.clientY<=box.bottom+5)return false
  }
 }
 return true
}

function startSmoke(node:SVGFEDisplacementMapElement|null){
 if(!node)return
 const start=performance.now()
 let id=0
 function drift(now:number){
  const t=Math.min(1,Math.max(0,(now-start)/1300))
  node!.scale.baseVal=180*t*t+12*t
  if(t<1)id=requestAnimationFrame(drift)
 }
 id=requestAnimationFrame(drift)
 return ()=>cancelAnimationFrame(id)
}

function CompactHome(){
 const [active,setActive]=useState(0)
 const [gallery,setGallery]=useState<LightboxState|null>(null)
 const frames=useFilm(active)
 const item=frames[active]
 const swipe=useRef<{x:number,y:number}|null>(null)
 const wrap=(i:number)=>(i+filmTopics.length)%filmTopics.length
 const controls=useRef<HTMLDivElement>(null)
 const before=useRef<number|null>(null)
 function select(i:number){
  if(i===active)return
  before.current=controls.current?.getBoundingClientRect().top??null
  setActive(i)
 }
 // Keep the film under the finger when a topic has more links than its neighbour.
 useLayoutEffect(()=>{
  if(before.current===null||!controls.current)return
  const reader=controls.current.closest('main')
  if(reader&&reader.scrollTop>0)reader.scrollTop+=controls.current.getBoundingClientRect().top-before.current
  before.current=null
 },[active])
 const step=(delta:number)=>select(wrap(active+delta))
 return <div className="compact-home">
  <div className="pocket-view" onTouchStart={e=>{
   const touch=e.touches[0]
   swipe.current=e.touches.length===1?{x:touch.clientX,y:touch.clientY}:null
  }} onTouchEnd={e=>{
   const start=swipe.current
   if(!start)return
   swipe.current=null
   const dx=e.changedTouches[0].clientX-start.x
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.y)*1.4)step(dx>0?-1:1)
  }}>
   <div className="pocket-art" data-topic={item.id} aria-hidden="true" style={{backgroundImage:'url("'+item.image+'")'}}/>
   <section>{title}{role}{currentWork}<References compact/></section>
   <button className="pocket-interests" onClick={openInterests}>My Interests <FiChevronDown/></button>
   <section aria-live="polite"><FrameDetails item={item} open={setGallery}/></section>
   <div ref={controls} className="pocket-strip">{[-2,-1,0,1,2].map(offset=>{
    const index=wrap(active+offset)
    const frame=frames[index]
    return <button key={offset} inert={!frame.visible} aria-current={offset===0?'step':undefined} aria-label={frame.label} onClick={()=>select(index)}>
     <img alt="" src={frame.visible?frame.image:undefined} fetchPriority={offset===0?'high':'low'}/>
    </button>
   })}</div>
   <div className="pocket-controls">
    <button aria-label="Previous" onClick={()=>step(-1)}><FiArrowLeft/></button>
    <button aria-label="Next" onClick={()=>step(1)}><FiArrowRight/></button>
   </div>
  </div>
  {social}
  <MediaLightbox state={gallery} onClose={()=>setGallery(null)} onChange={index=>setGallery(prev=>prev&&{...prev,index})}/>
 </div>
}

function DesktopHome(){
 const impact=useRef<{x:number,y:number}|undefined>(undefined)
 const selection=useState(0)
 const [active,setActive]=selection
 const staged=useFilm(active)
 const [details,setDetails]=useState({index:active,exiting:false,breaking:false})
 const startBreak=useCallback(()=>setDetails(old=>old.breaking?old:{...old,breaking:true}),[])
 const dissolve=useCallback(()=>setDetails(old=>old.exiting?old:{...old,exiting:true}),[])
 const reveal=useCallback((index:number)=>setDetails(old=>old.index===index&&!old.breaking?old:{index,exiting:false,breaking:false}),[])
 const [gallery,setGallery]=useState<LightboxState|null>(null)
 const reduced=useMediaQuery('(prefers-reduced-motion: reduce)')
 const [referencing,setReferencing]=useState(false)
 const [reading,setReading]=useState(false)
 const panel=useRef<HTMLElement>(null)
 useLayoutEffect(()=>{
  if(details.breaking||details.index!==active||gallery||reading||referencing||reduced)return
  let timer:number
  let cancelled=false
  let ready=false
  function restart(){
   clearTimeout(timer)
   if(ready&&!document.hidden)timer=window.setTimeout(()=>setActive(i=>(i+1)%filmTopics.length),60_000)
  }
  // A later click cancels this reveal, even if it returns to the same frame.
  const animations=panel.current?.querySelector('.frame-content')?.getAnimations()??[]
  Promise.allSettled(animations.map(animation=>animation.finished)).then(()=>{
   if(cancelled)return
   ready=true
   restart()
  })
  document.addEventListener('visibilitychange',restart)
  return ()=>{
   cancelled=true
   clearTimeout(timer)
   document.removeEventListener('visibilitychange',restart)
  }
 },[active,details,gallery,reading,referencing,reduced,setActive])
 const step=(by:number)=>setActive(i=>(i+by+staged.length)%staged.length)
 const film=<Reel frames={staged} selection={selection}/>
 const intro=<section className="statement">
  <h1 className="v-role">{roleText}</h1>
  <References onReading={setReferencing}/>
  {currentWork}
 </section>
 return <div className="premiere cut3" onPointerMove={event=>{
  event.currentTarget.classList.toggle('hammer',bareBackground(event))
 }} onClick={event=>{
  if(gallery||event.defaultPrevented||!window.getSelection()?.isCollapsed||!bareBackground(event))return
  const bounds=event.currentTarget.getBoundingClientRect()
  impact.current={x:event.clientX-bounds.left,y:event.clientY-bounds.top}
  step(1)
 }}>
   <div className="backdrop" aria-hidden="true">
    {staged.map(({image,visible,id},i)=><img src={visible?image:undefined} fetchPriority={i===active?'high':'low'} key={id} alt="" data-lit={i===active}/>)}
    <Glass active={active} impact={impact} onStart={startBreak} onRelease={dissolve} onSettled={reveal}/>
   </div>
   <aside ref={panel} className="frame-details" data-topic={filmTopics[details.index].id} aria-label={filmTopics[details.index].label}
    data-exiting={details.exiting} inert={details.breaking}
    onFocus={()=>setReading(true)} onBlur={()=>setReading(false)}>
    {details.exiting&&<svg width="0" height="0" aria-hidden="true" style={{position:'absolute'}}>
     <filter id="film-smoke" x="-25%" y="-60%" width="150%" height="200%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".023 .009" numOctaves="2" seed="8" result="air"/>
      <feDisplacementMap in="SourceGraphic" in2="air" xChannelSelector="R" yChannelSelector="G" scale="0" ref={startSmoke}/>
     </filter>
    </svg>}
    <FrameDetails key={details.index} item={filmTopics[details.index]} open={setGallery}/>
   </aside>
   <MediaLightbox state={gallery} onClose={()=>setGallery(null)}
    onChange={index=>setGallery(prev=>prev&&{...prev,index})}/>
  {intro}
  {social}
  {film}
 </div>
}


export default function HomePage(){
 const desktop=useDesktop()
 return desktop?<div className="study"><DesktopHome/></div>:<CompactHome/>
}
