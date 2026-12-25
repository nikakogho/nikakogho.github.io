import {cut,variant} from '../studies/variant'
import {lazy,Suspense,useState} from 'react'
import StudyHome from '../studies/StudyHome'
import Interests from './Interests'
import {Link} from 'react-router-dom'
import {useDesktop} from '../utils/useDesktop'
import {FiArrowUpRight,FiMail} from 'react-icons/fi'
import {cvUrl,profileLinks} from '../data/profileLinks'

const decFacebook='https://www.facebook.com/decArt.it'
const overvision='https://www.reddit.com/r/Art/comments/ebxj4i/overvision_me_ink_and_watercolors_on_paper_2019/'
const samsara='https://www.facebook.com/decArt.it/photos/the-samsara-simulation-a-temple-on-the-edge-of-time-and-space-a-master-as-old-as/612528347095664/'
const facebook='https://www.facebook.com/photo?fbid=1713814286967059&set=pcb.1713814406967047'
const gallery='https://dec-art.it/pages/dec-art-gallery'
const label='Davide Edoardo Cassano'
const email=profileLinks.find(p=>p.id==='email')!
const mirrorGallery=gallery+'#shopify-section-template--33216470483283__featured_columns_XqwcQL'
const alts:Record<number,string>={
 11:'A lotus and a winged skull suspended above a procession of seated figures.',
 12:'The Samsara Simulation — a three-eyed monkey holds a skull before a gathering of robed figures.',
 13:'A wired meditating figure seated before carved monoliths beneath a glowing cosmic orb.',
 14:'A young man reaches out to a winged skeletal creature inside a golden cosmic grid.',
 15:'A multi-faced figure holding a glowing sphere before a temple flanked by twin serpents.',
 16:'A meditating figure beneath a rising cosmic DNA helix and nested eyes.',
 17:'Over-vision — a glowing figure among a crowd beneath a monumental binary-inscribed structure of golden eyes.',
 0:'A tiny traveller carrying an hourglass climbs the stairs towards a towering mechanical figure.',
 5:'A rider approaches a city shaped like a sleeping face.',
 6:'A girl holds up a mirror to a robot bending down to meet her.'
}
function Credit({id}:{id:number}){
 const source=<a href={id===17?overvision:id>=13?decFacebook:id===12?samsara:id===0?facebook:id===6?mirrorGallery:gallery} target="_blank" rel="noreferrer">Art by {label} · D.E.C. <FiArrowUpRight/></a>
 return <div className="credit">{source}</div>
}
function Contact({desktop}:{desktop:boolean}){
 return <div className="where"><a href={email.href}><FiMail/> {email.href.slice(7)}</a><div>
 {profileLinks.filter(p=>p.external).map(p=><a key={p.id} href={p.href} target="_blank" rel="me noreferrer">{p.label}</a>)}
 {!desktop&&<a href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a>}</div></div>
}
const reflections:Partial<Record<number,string>>={
 0:'How it feels working on alignment',
 11:'(Literally me)',
 12:'Samsara Simulation'
}
const Mural=lazy(()=>import('./Mural'))
export default function HomePage(){
 const desktop=useDesktop()
 if(cut===3||(desktop&&variant&&variant!==10))return <StudyHome/>
 return <Suspense><MuralHome/></Suspense>
}

function MuralHome(){
 const desktop=useDesktop()
 const [id,setId]=useState(6)
 const [expanded,setExpanded]=useState(false)
 const cinema=desktop&&variant===10
 const [breaking,setBreaking]=useState(false)
 return <div className="landing">
  <div className="mural-stage">
   <Mural description={alts[id]||alts[6]} onBreak={()=>setBreaking(true)} onChange={next=>{setBreaking(false);setId(next)}}/>
  </div>
  <div className="nameplate">
   <h1>Nika Koghuashvili</h1>
   {desktop?<div className="home-intro">
    <p className="home-role">I do <Link to="/research">AI alignment research</Link> at <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer">LASR Labs</a>.</p>
    <p>Arrival of superintelligence is the most important event in probably all of history, larger than the invention of fire, larger even than the first life forms.</p>
    <div className="home-work">
     <a href="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft" target="_blank" rel="noreferrer">Understanding And Stress-Testing Alignment SFT <FiArrowUpRight/></a>
     <a href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a>
    </div>
   </div>:
   <p>Arrival of superintelligence is the most important event in probably all of history, larger than the invention of fire, larger even than the first life forms. I do <Link to="/research">AI alignment research</Link> at <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer" style={{whiteSpace:'nowrap'}}>LASR Labs</a>, trying to make it go well for us.</p>}
  </div>
  {cinema&&<button className="show-topics" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>Interests <span>{expanded?'−':'+'}</span></button>}
  {(!cinema||expanded)&&<Interests desktop={desktop}/>}
  {!breaking&&reflections[id]&&<div key={id} className={'reflection painting-'+id}>
   {id===11&&<svg className="angel-arrow" viewBox="0 0 28 32" width="22" height="26" aria-hidden="true">
    <path d="M14.5 30 C13 21 14 13 14 4"/>
    <path d="M9 10 L14 3.5 L19 10"/>
   </svg>}
   <span>{reflections[id]}</span>
  </div>}
  <Contact desktop={desktop}/>
  <Credit id={id}/>
 </div>
}
