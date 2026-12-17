import {useState} from 'react'
import Mural from './Mural'
import Interests from './Interests'
import {Link,useLocation} from 'react-router-dom'
import {FiArrowRight, FiArrowUpRight, FiMail} from 'react-icons/fi'
import {getAllBlogPosts} from '../utils/blogHelper'
import {getAllResearchPosts} from '../utils/researchHelper'
import {design as d,number} from '../design'
import {cvUrl,profileLinks} from '../data/profileLinks'
import AboutStudies from './AboutStudies'
import {menu} from '../components/Layout'

const decFacebook='https://www.facebook.com/decArt.it'
const samsara='https://www.facebook.com/decArt.it/photos/the-samsara-simulation-a-temple-on-the-edge-of-time-and-space-a-master-as-old-as/612528347095664/'
const facebook='https://www.facebook.com/photo?fbid=1713814286967059&set=pcb.1713814406967047'
const gallery='https://dec-art.it/pages/dec-art-gallery'
const label='Davide Edoardo Cassano'
const email=profileLinks.find(p=>p.id==='email')!
const latest=getAllBlogPosts()[0], paper=getAllResearchPosts()[0]
const artwork=[6,4,6,3,10]
const mirrorGallery=gallery+'#shopify-section-template--33216470483283__featured_columns_XqwcQL'
const alts:Record<number,string>={
 11:'A lotus and a winged skull suspended above a procession of seated figures.',
 12:'The Samsara Simulation — a three-eyed monkey holds a skull before a gathering of robed figures.',
 13:'A wired meditating figure seated before carved monoliths beneath a glowing cosmic orb.',
 14:'A young man reaches out to a winged skeletal creature inside a golden cosmic grid.',
 15:'A multi-faced figure holding a glowing sphere before a temple flanked by twin serpents.',
 16:'A meditating figure beneath a rising cosmic DNA helix and nested eyes.',
 0:'A tiny traveller carrying an hourglass climbs the stairs towards a towering mechanical figure.',
 2:'A traveller with a clock for a head waits by a railway track.',
 3:'A procession crosses the dunes beneath a floating geometric structure.',
 4:'A musician and a cat face a city in the moonlight.',
 5:'A rider approaches a city shaped like a sleeping face.',
 6:'A girl holds up a mirror to a robot bending down to meet her.',
 7:'A mechanical hand reaches for a butterfly.',
 10:'A flowering tree grows from a heart with an eye.'
}
function Paint({id,description=id}:{id:number,description?:number}){
 return <div className={'paint art'+id}><img src={id===0?'/hourglass.webp':'/dec'+id+(id===4?'.jpg':'.png')} alt={alts[description]}/></div>
}
function Credit({id,extended=false}:{id:number,extended?:boolean}){
 const source=<a href={id>=13?decFacebook:id===12?samsara:id===0?facebook:id===6?mirrorGallery:gallery} target="_blank" rel="noreferrer">Art by {label} · D.E.C. <FiArrowUpRight/></a>
 return <div className="credit">{source}{extended&&<span>· Left side extended with AI</span>}</div>
}
function Contact(){
 return <div className="where"><a href={email.href}><FiMail/> {email.href.slice(7)}</a><div>
 {profileLinks.filter(p=>p.external).map(p=><a key={p.id} href={p.href} target="_blank" rel="me noreferrer">{p.label}</a>)}
 <a href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a></div></div>
}
const reflections:Partial<Record<number,string>>={
 0:'How it feels working on alignment',
 11:'(Literally me)',
 12:'Samsara Simulation'
}
function Directory(){return <nav className="direct" aria-label="Explore">{menu.filter(([,url])=>url!=="/nexus/graph").map(([name,url])=><Link to={url} key={url}>
 <span>{name}</span>{d==='moon'&&<small>[What’s in {name}]</small>}{d==='glass'&&<FiArrowRight/>}</Link>)}</nav>}
function Landing(){
 const [id,setId]=useState(artwork[number])
 const [breaking,setBreaking]=useState(false)
 return <div className="landing">{d!=='path'&&<Paint id={artwork[number]}/>}
 {d==='path'&&<Mural description={alts[id]} onBreak={()=>setBreaking(true)} onChange={next=>{setBreaking(false);setId(next)}}/>}
 <div className="nameplate"><h1>Nika Koghuashvili</h1>
 {d==='path'?<p>Arrival of superintelligence is the most important event in probably all of history, larger than the invention of fire, larger even than the first life forms. I do <Link to="/research">AI alignment research</Link> at <a href="https://www.lasrlabs.org/" target="_blank" rel="noreferrer" style={{whiteSpace:"nowrap"}}>LASR Labs</a>, trying to make it go well for us.</p>:<p>AI alignment research fellow at <span style={{whiteSpace:"nowrap"}}>LASR Labs,</span> trying to make the future go well</p>}</div>
 {d!=='path'&&<Directory/>}
 {d==='path'&&<>
  <Interests/>
  {!breaking&&reflections[id]&&<div key={id} className={'reflection painting-'+id}>
   {id===11&&<svg className="angel-arrow" viewBox="0 0 28 32" width="22" height="26" aria-hidden="true">
    <path d="M14.5 30 C13 21 14 13 14 4"/>
    <path d="M9 10 L14 3.5 L19 10"/>
   </svg>}
   <span>{reflections[id]}</span>
  </div>}
 </>}
 <Contact/>{d==='bloom'&&<div className="latest"><div>[Recent writing]</div>
 <Link to={'/blog/'+latest.slug}>[Latest blog post title] <FiArrowRight/></Link>
 {paper.externalUrl?<a href={paper.externalUrl} target="_blank" rel="noreferrer">[Latest paper title] <FiArrowUpRight/></a>:<Link to={'/research/'+paper.slug}>[Latest paper title] <FiArrowRight/></Link>}</div>}
 <Credit id={id}/></div>
}
export default function HomePage(){return useLocation().pathname==='/about'?<AboutStudies/>:<Landing/>}
