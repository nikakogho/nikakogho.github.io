import SourceSheet from '../components/SourceSheet'
import {useDesktop} from '../utils/useDesktop'
import {useEffect,useRef,useState,type ReactNode} from 'react'
import {createPortal} from 'react-dom'
import {Link} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight,FiChevronDown,FiX} from 'react-icons/fi'
import {books,motives} from '../data/alignmentSources'
import {bookCovers} from '../data/bookCovers'
import {Branches,Cloud} from './Interests'
import './bioJourney.css'

const nexus='/nexus/notes/horizon/'
const ai=nexus+'ai/'
const bio=nexus+'bioengineering/'
const space=nexus+'space-tech/'
const sequences='https://www.lesswrong.com/rationality'
const topics={
 bioengineering:[
  ['gene editing',bio+'genetic-engineering/genetic-engineering'],
  ['synthetic biology',bio+'synthetic-biology/synthetic-biology'],
  ['bioprinting',bio+'tissue-engineering/3d-bioprinting'],
  ['reverse aging',bio+'reverse-aging/reverse-aging'],
  ['de-extinction','https://en.wikipedia.org/wiki/De-extinction']
 ],
 'space stuff':[
  ['space mining','https://en.wikipedia.org/wiki/Asteroid_mining'],
  ['mars colony',space+'missions/mars-colonization'],
  ['dyson swarm','https://en.wikipedia.org/wiki/Dyson_sphere#Dyson_swarm'],
  ['self-replicating space probes',space+'von-neumann-probe']
 ],
 'a bit of time in each':[
  ['Dreamscape Grove','/blog/dreamscape-grove---grow-a-forest-with-focus'],
  ["Braitenberg's Vehicles",'/blog/braitenbergs-vehicles--the-illusion-of-aliveness---intro'],
  ['Turing Test Game Between LLMs','/blog/turing-test-game-between-llms'],
  ['Making a CubeSat',space+'satellite/making-a-cubesat/making-a-cubesat'],
  ['ECM Scaffold Fabrication',bio+'tissue-engineering/ecm-scaffold/ecm-scaffold-fabrication'],
  ['Nanofabrication Tools',nexus+'nanotech/nanofabrication-tools']
 ],
 'AI will be far more influential than everything else on this list':[
  ['Most Important Century','https://www.cold-takes.com/most-important-century/'],...books
 ],
 'not necessarily go well by default':[
  ...motives,
  ['If Anyone Builds It, Everyone Dies','https://ifanyonebuildsit.com/'],
  ['Without specific countermeasures…','https://www.alignmentforum.org/posts/pRkFkzwKZ2zfa3R6H/without-specific-countermeasures-the-easiest-path-to'],
  ['What Failure Looks Like','https://www.alignmentforum.org/posts/HBxe6wdjxK239zajf/more-realistic-tales-of-doom'],
  ['AGI Ruin: A List of Lethalities','https://www.lesswrong.com/posts/uMQ3cqWDPHhjtiesc/agi-ruin-a-list-of-lethalities'],
  ['Orthogonality Thesis','https://nickbostrom.com/superintelligentwill.pdf']
 ]
}
type Topic=keyof typeof topics
function Ref({to,children,className}:{to:string,children:ReactNode,className?:string}){
 return to.startsWith('http')?<a className={className} href={to} target="_blank" rel="noreferrer">{children}</a>:<Link className={className} to={to}>{children}</Link>
}
const steps=[
 <>Read the <Ref to={sequences}>rationality sequences</Ref></>,
 <>Went through <Ref to="https://www.arena.education/">ARENA</Ref> at my pace</>,
 <>Read some papers and blog posts across <Ref to={ai+'mechanistic-interpretability/mechanistic-interpretability'}>mech interp</Ref>, <Ref to={ai+'ai-alignment/ai-alignment'}>alignment</Ref>, <Ref to={ai+'ai-safety/ai-control/ai-control'}>AI control</Ref>, <Ref to={ai+'ai-alignment/alignment-problems/sandbagging'}>sandbagging</Ref>, <Ref to={ai+'ai-alignment/alignment-problems/alignment-faking'}>alignment faking</Ref>, etc.</>,
 <>Did a small experiment on <Ref to="/research/steering-vector-for-deception-without-lying-gave-mixed-results-in-gemma-2-2b-it">looking for a steering vector for paltering (deception without lying)</Ref> for Neel Nanda's MATS application (rejected)</>,
 <>Did a small experiment with <Ref to="https://github.com/nikakogho/MATS-Simplex-Takehome">Simplex</Ref></>,
 <>Took BlueDot Impact's Technical AI Safety course</>,
 <>Entered a research fellowship at LASR Labs where my team is <Ref to="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft">stress testing alignment finetuning</Ref>, building on Anthropic's blog post <Ref to="https://alignment.anthropic.com/2026/teaching-claude-why/">Teaching Claude Why</Ref></>
]
const prompt='I had some notion of machine learning and using LLM systems from uni, but lacked a proper understanding of AI alignment as it exists today, so I did some catching up'
type Active={name:Topic,origin:HTMLElement}
function Timeline(){
 return <ol className="bio-steps">{steps.map((step,i)=><li key={i}>{step}</li>)}</ol>
}

export default function BioJourney({initiallyExpanded}:{initiallyExpanded:boolean}){
 const desktop=useDesktop()
 const [active,setActive]=useState<Active|null>(null)
 const [expanded,setExpanded]=useState(initiallyExpanded)
 const dismiss=useRef<number>(undefined)
 const pinned=useRef(false)
 const overlay=useRef<HTMLDivElement>(null)
 const cancel=()=>clearTimeout(dismiss.current)
 function close(){
  cancel()
  pinned.current=false
  setActive(null)
 }
 function leave(){
  cancel()
  if(!pinned.current&&!overlay.current?.contains(document.activeElement))dismiss.current=window.setTimeout(close,700)
 }
 useEffect(()=>()=>clearTimeout(dismiss.current),[])
 useEffect(()=>{
  if(!active||!desktop)return
  const origin=active.origin
  function outside(e:Event){
   const node=e.target as Node
   if(!overlay.current?.contains(node)&&!origin.contains(node))close()
  }
  function keys(e:KeyboardEvent){
   if(e.key==='Escape'){origin.focus({preventScroll:true});close()}
   if(e.key==='Tab'&&!e.shiftKey&&document.activeElement===origin){
    e.preventDefault()
    overlay.current?.querySelector<HTMLElement>('a')?.focus()
   }
  }
  document.addEventListener('keydown',keys)
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  return ()=>{
   document.removeEventListener('keydown',keys)
   document.removeEventListener('pointerdown',outside)
   document.removeEventListener('focusin',outside)
  }
 },[active,desktop])
 function trigger(name:Active['name']){
  const open=active?.name===name
  const to=name==='bioengineering'?bio+'bioengineering':name==='space stuff'?space+'space-tech':null
  const props={
   className:'bio-trigger',
   'aria-expanded':open,
   onMouseEnter(e:React.MouseEvent<HTMLElement>){
    cancel()
    if(desktop&&!pinned.current&&!overlay.current?.contains(document.activeElement))setActive({name,origin:e.currentTarget})
   },
   onMouseLeave:leave,
   onFocus(e:React.FocusEvent<HTMLElement>){
    if(desktop&&e.currentTarget.matches(':focus-visible'))setActive({name,origin:e.currentTarget})
   },
   onClick(e:React.MouseEvent<HTMLElement>){
    if(open&&pinned.current)close()
    else{
     cancel()
     pinned.current=true
     setActive({name,origin:e.currentTarget})
    }
   }
  }
  if(desktop&&to)return <Link {...props} to={to}>{name}</Link>
  return <span role="button" tabIndex={0} {...props} onKeyDown={e=>{
   if(e.key==='Enter'||e.key===' '){e.preventDefault();e.currentTarget.click()}
  }}>{name}</span>
 }
 function toggleTimeline(e:React.MouseEvent<HTMLButtonElement>){
  close()
  setExpanded(!expanded)
  if(!expanded){
   const node=e.currentTarget
   requestAnimationFrame(()=>node.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))
  }
 }
 return <div className="bio-layout">
  <div className="about-bio">
   {!desktop&&<img className="bio-portrait" src="/bio-portrait.png" alt="Nika Koghuashvili"/>}
   <p>I was into Unity game development for a few years. Fun times. Then dived into competitive programming, Codeforces grind (not fun times). Eventually I found myself doing backend software engineering, writing C# code.</p>
   <p>In 2022, I tried 2 jobs together, burned out, realized I was unhappy with my job and wanted something more meaningful in life. A bit of exploration led me to consider biotech that thing. This was also when I started doing <Link to="/nexus">Nexus</Link>, at first just to take biology notes.</p>
   <p>Over time, it became pretty clear to me that certain themes would dominate the future: {trigger('bioengineering')}, <Link to="/about?section=neurotech">neurotech</Link>, {trigger('space stuff')}, <Ref to={nexus+'robots/robotics'}>robots</Ref>, <Ref to={nexus+'nanotech/nanotechnology'}>nanotech</Ref>, and, most of all, <Ref to={ai+'ai'}>superintelligence</Ref>.</p>
   <p id="ai-alignment">I spent {trigger('a bit of time in each')}, got deep into <Link to="/about?section=transhumanism">transhumanism</Link>, and came across Bostrom's book <Ref to="https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies">"Superintelligence"</Ref>. It became pretty clear at this point that {trigger('AI will be far more influential than everything else on this list')}, that there are reasons to expect it to {trigger('not necessarily go well by default')}, and that I can ask for no other time period to be born into if I wish to maximize meaning in life. This rabbit hole brought me to <Ref to="https://www.lesswrong.com/">LessWrong</Ref>, <Ref to={sequences}>rationality sequences</Ref>, the worlds of <Ref to="https://www.lesswrong.com/w/rationality">rationality</Ref> and <Ref to={nexus+'future/organizations/effective-altruism'}>Effective Altruism</Ref> etc.</p>
   <p><button type="button" className="bio-trigger bio-catch" aria-expanded={expanded} onClick={toggleTimeline}>{prompt} <FiChevronDown/></button></p>
   {expanded&&<Timeline/>}
  </div>
  {desktop&&<img className="bio-portrait" src="/bio-portrait.png" alt="Nika Koghuashvili"/>}
  {active&&!desktop&&<SourceSheet label={active.name} close={close} items={[
   ...(active.name==='bioengineering'?[[active.name,bio+'bioengineering']]:active.name==='space stuff'?[[active.name,space+'space-tech']]:[]),
   ...topics[active.name]
  ]}/>}
  {active&&desktop&&createPortal(<div ref={overlay} className="bio-overlay" onMouseEnter={cancel} onMouseLeave={leave} onFocus={cancel}>
   <div className="bio-shade"/>
   <Branches key={active.name} inline origin={active.origin} topic={topics[active.name].length>7?'bio-risk':'bio-sources'}>
    {topics[active.name].map(([label,url],i)=><Ref key={url} className="portal" to={url}>
     <Cloud seed={53+i} compact/>{bookCovers[label]&&<img src={bookCovers[label]} alt=""/>}
     <strong>{label}</strong>{url.startsWith('http')?<FiArrowUpRight/>:<FiArrowRight/>}
    </Ref>)}
   </Branches>
   <button className="bio-close" aria-label="Close" onClick={close}><FiX/></button>
  </div>,document.body)}
 </div>
}
