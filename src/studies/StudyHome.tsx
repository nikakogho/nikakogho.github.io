import {useDesktop} from '../utils/useDesktop'
import {openInterests} from '../utils/openInterests'
import {FiArrowLeft,FiChevronDown} from 'react-icons/fi'
import {useCallback,useRef,useState,useEffect,useLayoutEffect,type CSSProperties,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {useMediaQuery} from 'usehooks-ts'
import {FiArrowRight,FiArrowUpRight,FiBook,FiCompass,FiFeather,FiFolder,FiMail,FiMoon,FiStar,FiSun,FiTool,FiZap,FiGlobe,FiMap,FiBox} from 'react-icons/fi'
import {filmTopics} from './circleData'
import {useFilm} from './useFilm'
import {useOpeningClip} from './useOpeningClip'
import {podcastTitle} from '../data/chapters'
import {cvUrl,profileLinks} from '../data/profileLinks'
import Reel from './Reel'
import FrameDetails from './FrameDetails'
import References from './References'
import Glass from './Glass'
import MediaLightbox,{type LightboxState} from '../components/MediaLightbox'
import {cut,variant} from './variant'
import {Sphere,Sky,Wave,Knot,Sunset} from './Visuals'

const topics=[
 ['Transhumanism','transhumanism','hand.webp'],
 ['Post-scarcity utopias and how to make them more likely','utopias','covers/culture-series-consider-phleba.jpeg'],
 ['Lucid dreaming','lucid-dreaming','dream-underwater.webp'],
 ['Warhammer 40K','warhammer','wh40k/wh40k-05.jpg'],
 ['Building a personal wiki / second brain','wiki','lattice.webp'],
 ['Reading sci-fi','books','covers/foundation-series.jpeg'],
 ['Reading blogs & essays','reading','covers/deep-utopia.jpeg'],
 ['Rationality stuff','bio','covers/harry-potter-and-the-methods-of-rat.jpeg'],
 ['Nonsense projects','nonsense','cosplay/scorpion-01.webp'],
 ['Urbex','urbex','urbex/urbex-17.jpg'],
 ['More','interests','urbex/urbex-06.jpg']
]
const icons=[FiZap,FiSun,FiMoon,FiBox,FiGlobe,FiBook,FiFeather,FiStar,FiTool,FiMap,FiCompass]
const title=<h1>Nika Koghuashvili</h1>
const roleText=<>I do <Link to="/research">AI alignment research</Link> <span>at <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer">LASR Labs</a>.</span></>
const role=<p className="v-role">{roleText}</p>
const why=<p className="v-why">Arrival of superintelligence is the most important event in probably all of history, larger than the invention of fire, larger even than the first life forms. We currently don't know how to ensure it goes well for humanity, as opposed to it going whichever way the AIs happen to want due to the currently mysterious processes through which they develop motives. I try to do something about that.</p>
const work=<div className="v-work">
 <a href="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft" target="_blank" rel="noreferrer">Understanding And Stress-Testing Alignment SFT <FiArrowUpRight/></a>
 <a href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a>
</div>
const contacts=[...profileLinks].sort((a,b)=>Number(a.external)-Number(b.external))
const social=<footer className="v-social">
 {contacts.map(p=><a key={p.id} href={p.href} target={p.external?'_blank':undefined} rel="noreferrer">
  {p.id==='email'?<><FiMail/> {p.href.slice(7)}</>:p.label}
 </a>)}
</footer>
const caption=<h2>Some of my interests are</h2>
const topicUrl=(i:number)=>'/about?section='+topics[i][1]
function TopicList({order,photos,ornaments,onPreview,moreArrow}:{moreArrow?:boolean,onPreview?:(index:number|null)=>void,order?:number[],photos?:boolean,ornaments?:boolean}){
 return <div className="v-list">
  {(order||topics.map((_,i)=>i)).map(i=>{
   const [label,id,image]=topics[i],Icon=icons[i]
   return <Link key={id} to={topicUrl(i)}
    onMouseEnter={()=>onPreview?.(i)} onMouseLeave={()=>onPreview?.(null)}
    onFocus={()=>onPreview?.(i)} onBlur={()=>onPreview?.(null)}>
    {photos&&<img src={'/'+image} alt=""/>}
    {ornaments&&<Icon/>}<span>{label}</span>{moreArrow&&id==='interests'&&<FiArrowRight/>}
   </Link>
  })}
 </div>
}

function Press(){
 return <div className="press">
  {title}
  <div className="press-rule">{social}</div>
  <div className="columns">
   <section>{role}{why}{work}</section>
   <figure><Sphere/></figure>
   <aside>{caption}<TopicList/></aside>
  </div>
 </div>
}

function Orbit(){
 const [highlight,setHighlight]=useState<number|null>(null)
 const coords=[[22,18],[50,9],[80,19],[85,37],[86,57],[77,75],[60,84],[36,84],[19,73],[13,54],[14,34]]
 const angle=highlight===null?null:Math.atan2(coords[highlight][1]-47,coords[highlight][0]-50)*180/Math.PI
 return <div className="orbit" onPointerMove={e=>{
  const box=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--drift',((e.clientX-box.left)/box.width-.5)*26+'px,'+((e.clientY-box.top)/box.height-.5)*18+'px')
 }} onPointerLeave={e=>e.currentTarget.style.removeProperty('--drift')}>
  <Sky/>
  {angle!==null&&<svg className="arc" key={highlight} viewBox="0 0 1400 830" preserveAspectRatio="none" aria-hidden="true">
   <g transform="translate(700 388) scale(1.6 1)">
    <path d="M 289 -140 A 321 321 0 0 1 321 0" fill="none" stroke="#ffe4ab" pathLength="1" strokeDasharray="1"
     transform={'rotate('+(angle-7)+ ')'} />
   </g>
  </svg>}
  <section>{title}{role}{why}{work}</section>
  <div className="planets">{topics.map(([label,id],i)=>
   <Link key={id} onMouseEnter={()=>setHighlight(i)} onMouseLeave={()=>setHighlight(null)}
    onFocus={()=>setHighlight(i)} onBlur={()=>setHighlight(null)} style={{left:coords[i][0]+'%',top:coords[i][1]+'%'}} to={topicUrl(i)}><i/>{label}</Link>
  )}</div>
  {social}
 </div>
}

const frames=[9,3,2,8,0,4,5,1,6,7].map(i=>({
 label:topics[i][0],image:i===6?'ink-study.webp':topics[i][2],to:topicUrl(i)
}))

const legacyFrames=frames.flatMap(frame=>{
 if(frame.to===topicUrl(2))return [frame,{label:'Neurotech',to:'/about?section=neurotech',image:'neurotech.svg'}]
 if(frame.to===topicUrl(8))return {...frame,label:'Cosplay',to:'/about?section=cosplay'}
 if(frame.to===topicUrl(5))return {label:'Reading',to:topicUrl(6),image:frame.image}
 if(frame.to===topicUrl(6))return {label:podcastTitle,to:'/about?section=podcasts',image:'aperture.webp'}
 return frame
})
const project=<a className="sft" href="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft" target="_blank" rel="noreferrer">
 Understanding And <span>Stress-Testing</span> Alignment SFT <FiArrowUpRight/>
</a>
const currentWork=<div className="now"><span>Current work</span>{project}</div>
function Signal(){
 return <svg className="signal" aria-hidden="true" viewBox="-260 -240 520 480" fill="none" stroke="currentColor">
  {Array.from({length:90},(_,i)=>{
   const angle=i*Math.PI/45
   return <ellipse key={i} rx={207+23*Math.cos(angle*3)} ry={62+44*Math.sin(angle*2)}
    transform={'rotate('+i*2+') translate(0 '+(31*Math.sin(angle*5))+')'} strokeWidth=".9"/>
  })}
 </svg>
}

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
 const {frames,ready}=useFilm(active)
 const item=frames[active]
 const reduced=useMediaQuery('(prefers-reduced-motion: reduce)')
 const video=useOpeningClip(active===0,false,reduced)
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
   <div className="pocket-art" data-topic={item.id} aria-hidden="true" style={{backgroundImage:'url("'+item.image+'")'}} ref={video}/>
   <section>{title}{role}{currentWork}<References compact/></section>
   <button className="pocket-interests" onClick={openInterests}>My Interests <FiChevronDown/></button>
   <section aria-live="polite"><FrameDetails item={item} open={setGallery}/></section>
   <div ref={controls} className="pocket-strip" data-ready={ready} inert={!ready}>{[-2,-1,0,1,2].map(offset=>{
    const index=wrap(active+offset)
    const frame=frames[index]
    return <button key={offset} aria-current={offset===0?'step':undefined} aria-label={frame.label} onClick={()=>select(index)}>
     <img alt="" src={frame.visible?frame.image:undefined} fetchPriority={offset===0?'high':'low'}/>
    </button>
   })}</div>
   <div className="pocket-controls" data-ready={ready} inert={!ready}>
    <button aria-label="Previous" onClick={()=>step(-1)}><FiArrowLeft/></button>
    <button aria-label="Next" onClick={()=>step(1)}><FiArrowRight/></button>
   </div>
  </div>
  {social}
  <MediaLightbox state={gallery} onClose={()=>setGallery(null)} onChange={index=>setGallery(prev=>prev&&{...prev,index})}/>
 </div>
}

function CutHome(){
 const impact=useRef<{x:number,y:number}|undefined>(undefined)
 const selection=useState(cut===3?0:cut===2?4:2)
 const [active,setActive]=selection
 const {frames:staged,ready:filmReady}=useFilm(active,cut===3)
 const newFrames=cut===3?staged:legacyFrames
 const [details,setDetails]=useState({index:active,exiting:false,breaking:false})
 const startBreak=useCallback(()=>setDetails(old=>old.breaking?old:{...old,breaking:true}),[])
 const dissolve=useCallback(()=>setDetails(old=>old.exiting?old:{...old,exiting:true}),[])
 const reveal=useCallback((index:number)=>setDetails(old=>old.index===index&&!old.breaking?old:{index,exiting:false,breaking:false}),[])
 const [gallery,setGallery]=useState<LightboxState|null>(null)
 const reduced=useMediaQuery('(prefers-reduced-motion: reduce)')
 const opening=cut===3&&filmTopics[active].id==='alignment'
 const clip=useOpeningClip(opening,details.breaking||details.index!==active,reduced)
 const [referencing,setReferencing]=useState(false)
 const [reading,setReading]=useState(false)
 const panel=useRef<HTMLElement>(null)
 useLayoutEffect(()=>{
  if(cut!==3||details.breaking||details.index!==active||gallery||reading||referencing||reduced)return
  let timer:number
  let cancelled=false
  let ready=false
  function restart(){
   clearTimeout(timer)
   if(ready&&!document.hidden)timer=window.setTimeout(()=>setActive(i=>(i+1)%filmTopics.length),30000)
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
 const step=(by:number)=>setActive(i=>(i+by+newFrames.length)%newFrames.length)
 const film=<Reel frames={newFrames} vertical={cut===2} fitted={cut===3} ready={filmReady} selection={selection}/>
 const intro=<section className="statement">
  {cut===3?<h1 className="v-role">{roleText}</h1>:<>{title}{role}</>}
  {cut===4&&currentWork}
  {cut===3?<References onReading={setReferencing}/>:why}
  {cut!==4&&currentWork}
 </section>
 return <div className={'premiere cut'+cut} onPointerMove={event=>{
  if(cut===3)event.currentTarget.classList.toggle('hammer',bareBackground(event))
 }} onClick={event=>{
  if(cut!==3||gallery||event.defaultPrevented||!window.getSelection()?.isCollapsed||!bareBackground(event))return
  const bounds=event.currentTarget.getBoundingClientRect()
  impact.current={x:event.clientX-bounds.left,y:event.clientY-bounds.top}
  step(1)
 }}>
  {cut===3&&<>
   <div className="backdrop" aria-hidden="true">
    {staged.map(({image,visible,id},i)=><img src={visible?image:undefined} fetchPriority={i===active?'high':'low'} key={id} alt="" data-lit={i===active}/>)}
    <div ref={clip}/>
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
  </>}
  {cut===4?<div className="observatory">{intro}<Signal/>{social}</div>:intro}
  {cut!==4&&social}
  {film}
 </div>
}

function Darkroom(){
 if(cut)return <CutHome/>
 return <div className="darkroom">
  <section><div>{title}{role}</div><div>{why}{work}</div></section>
  <Reel frames={frames}/>
  {social}
 </div>
}

function Poster(){
 const [selected,setSelected]=useState<number|null>(null)
 return <div className="poster">
  <section>{title}<div className="print-mark" aria-hidden="true">
   {Array.from({length:17},(_,i)=><i key={i} style={{transform:'rotate('+i*10.59+'deg)'}}/>)}
   {selected!==null&&<img src={'/'+topics[selected][2]} alt=""/>}
  </div></section>
  <article><div>{role}{why}{work}</div><aside>{caption}<TopicList onPreview={setSelected}/></aside></article>
  {social}
 </div>
}

function Library(){
 const [selected,setSelected]=useState<number|null>(null)
 return <div className="shelf">
  <section><div className="fleur"><FiFeather/></div>{title}{role}{why}{work}</section>
  {selected===null?caption:<h2>{topics[selected][0]}</h2>}
  <TopicList ornaments onPreview={setSelected}/>
  <div className="ledge"/>
  {social}
 </div>
}

function Draft(){
 return <div className="draft">
  <aside>{caption}<TopicList ornaments/></aside>
  <div className="schematic">
   <div className="draft-top">{title}{role}{work}</div>
   <Knot/>
   <div className="draft-foot">{why}</div>
  </div>
  {social}
 </div>
}

function Scrapbook(){
 const [selected,setSelected]=useState<number|null>(null)
 return <div className="scraps">
  <section>{title}{role}{why}{work}
   <div className="jottings">{caption}<TopicList moreArrow onPreview={setSelected} order={[9,1,4,5,6,7,10]}/></div>
  </section>
  <div className="album">
   <TopicList photos order={[8,0,3,2]}/>
   {selected!==null&&<figure key={selected} aria-hidden="true">
    <img src={'/'+(selected===6?'ink-study.webp':topics[selected][2])} alt=""/>
    <figcaption>{topics[selected][0]}</figcaption>
   </figure>}
  </div>
  {social}
 </div>
}

function Silk(){
 return <div className="silk">
  <section>{title}{role}{why}{work}</section>
  <Wave/>
  <aside>{caption}<TopicList/></aside>
  {social}
 </div>
}

function WindowPane({label,children}:{label:string,children:ReactNode}){
 const pane=useRef<HTMLDivElement>(null)
 const origin=useRef([0,0])
 const [xy,move]=useState([0,0])
 const [fold,setFold]=useState(false)
 function raise(){
  if(pane.current)pane.current.style.zIndex=String(Math.floor(performance.now()))
 }
 useEffect(()=>{
  const restore=()=>{
   move([0,0])
   setFold(false)
   raise()
   pane.current?.querySelector('button')?.focus()
  }
  const event=label==='About me'?'desk:bio':'desk:interests'
  window.addEventListener(event,restore)
  return ()=>window.removeEventListener(event,restore)
 },[label])
 return <div className="pane" ref={pane} onFocus={raise} onPointerDown={raise} style={{translate:xy.join('px ')+'px'} as CSSProperties}>
  <div className="pane-head" onPointerDown={e=>{
    if(e.target instanceof HTMLButtonElement)return
    origin.current=[e.clientX-xy[0],e.clientY-xy[1]]
    e.currentTarget.setPointerCapture(e.pointerId)
   }} onPointerMove={e=>{
    if(!e.currentTarget.hasPointerCapture(e.pointerId))return
    const p=pane.current!, x=e.clientX-origin.current[0],y=e.clientY-origin.current[1]
    move([Math.min(innerWidth-p.offsetLeft-p.offsetWidth,Math.max(-p.offsetLeft,x)),Math.min(p.parentElement!.clientHeight-p.offsetTop-p.offsetHeight-52,Math.max(-p.offsetTop,y))])
   }} onDoubleClick={()=>move([0,0])}>
    <FiFolder/>{label}<button aria-label={label} aria-expanded={!fold} onClick={()=>setFold(!fold)}>{fold?'+':'−'}</button>
  </div>
  {!fold&&<div className="pane-body">{children}</div>}
 </div>
}

function Desk(){
 return <div className="desk">
  <Sunset/>
  <WindowPane label="About me">{title}{role}{why}{work}</WindowPane>
  <WindowPane label="Interests">{caption}<TopicList ornaments/></WindowPane>
  {social}
 </div>
}
const pages=[Press,Orbit,Darkroom,Poster,Library,Draft,Scrapbook,Silk,Desk]
export default function StudyHome(){
 const desktop=useDesktop()
 if(!desktop&&cut===3)return <CompactHome/>
 const Page=pages[variant-1]
 return <div className="study"><Page/></div>
}
