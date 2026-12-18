import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight,FiBookOpen,FiBriefcase,FiChevronLeft,FiChevronRight,FiCompass,FiFileText,FiHeadphones,FiList,FiMaximize2,FiPlay,FiTool,FiUser,FiUsers,FiX} from 'react-icons/fi'
import CoverGrid from './CoverGrid'
import WikiConstellation from './WikiConstellation'
import MediaLightbox,{type LightboxState} from '../components/MediaLightbox'
import {cvUrl} from '../data/profileLinks'
import {cosplayEntries,driveVideoThumbnail,driveVideoViewUrl,type CosplayEntry,type CosplayMedia} from '../data/cosplays'

const playgroundVideos = [
 {
  id:'UWJwksQClcM',
  title:'Story of My (Failed) Magnet Implants',
  url:'https://www.youtube.com/watch?v=UWJwksQClcM',
  thumb:'/hand.webp'
 },
 {
  id:'wJSxviBw5n4',
  title:'The Reverse Turing Roundtable: Can AIs Tell Who’s Human?',
  url:'https://www.youtube.com/watch?v=wJSxviBw5n4',
  thumb:'https://i.ytimg.com/vi/wJSxviBw5n4/hqdefault.jpg'
 },
 {
  id:'EU_obsIUCwc',
  title:'Grow a forest with focus | Dreamscape Grove',
  url:'https://www.youtube.com/watch?v=EU_obsIUCwc',
  thumb:'https://i.ytimg.com/vi/EU_obsIUCwc/hqdefault.jpg'
 },
 {
  id:'1cJKEKF63jg',
  title:'Braitenberg Playground Part 1',
  url:'https://www.youtube.com/watch?v=1cJKEKF63jg',
  thumb:'https://i.ytimg.com/vi/1cJKEKF63jg/hqdefault.jpg'
 }
]

const urbexPhotos:CosplayMedia[] = Array.from({length:17},(_,i)=>({
 kind:'photo' as const,
 src:'/urbex/urbex-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Urban exploration photograph '+(i+1)
}))

const wh40kPhotos:CosplayMedia[] = Array.from({length:6},(_,i)=>({
 kind:'photo' as const,
 src:'/wh40k/wh40k-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Warhammer 40K Blood Angels miniature '+(i+1)
}))

const podcastsList = [
 {name:'Dwarkesh Patel',url:'https://www.dwarkesh.com/'},
 {name:'80,000 Hours',url:'https://80000hours.org/podcast/'},
 {name:'Machine Learning Street Talk',url:'https://www.youtube.com/@MachineLearningStreetTalk'},
 {name:'Lex Fridman',url:'https://lexfridman.com/podcast/'},
 {name:'Joe Rogan',url:'https://www.youtube.com/@joerogan'}
]

type WorkEntry = {org:string,role:string,dates:string,present?:boolean,meta?:string,desc?:ReactNode}
const workEntries:WorkEntry[] = [
 {
  org:'LASR Labs',
  role:'AI Alignment Research Fellow',
  dates:'Jul 2026 - ',
  present:true,
  meta:'London, UK',
  desc:'Investigating and stress-testing alignment finetuning (building on Teaching Claude Why): synthetic training data, SFT experiments, behavioral audits, and chat vs. agentic generalization.'
 },
 {
  org:'Microsoft',
  role:'Software Engineer',
  dates:'Feb 2024 - Jun 2026',
  desc:'Created, tested, deployed, and maintained Azure Functions for Bing Sports.'
 },
 {
  org:'BP',
  role:'Senior .NET Developer',
  dates:'Nov 2023 - Feb 2025',
  desc:'Developed microservices and AWS Lambdas with .NET 8 and refactored a legacy monolith into modular code.'
 },
 {
  org:'Liberty Bank',
  role:'.NET Developer',
  dates:'Jun 2021 - Oct 2022',
  meta:'Tbilisi, Georgia',
  desc:'Co-architected and implemented a new banking module in .NET 6 and Angular; refactored and optimized a legacy .NET Framework project into modern .NET 6.'
 },
 {
  org:'Freelancer.com',
  role:'Software Developer',
  dates:'Nov 2020 - Apr 2021'
 },
 {
  org:'Independent',
  role:'Unity Game Developer',
  dates:'2016 - 2020',
  desc:<>Built prototype games including a <Ref to="https://github.com/nikakogho/EpicBattleSimulator">battle simulation</Ref> and a <Ref to="https://github.com/nikakogho/MultiDimensionalWorlds">4D game</Ref>.</>
 }
]

const teachingItems:ReactNode[] = [
 <>Organized and mentored at the Georgian hub of <Ref to="https://lnkd.in/p/enU_zPEG">g.tec neurotech hackathon</Ref></>,
 <>Teaching <Ref to="https://www.youtube.com/watch?v=jHx1cLBnBGc">algorithms</Ref> and <Ref to="https://www.youtube.com/watch?v=JATSGnHSoQ4">databases</Ref> at <Ref to="https://www.youtube.com/@qbit-geo">QBit</Ref></>,
 <>Teaching Python and neuroscience at <Ref to="https://www.youtube.com/@synapsecodesociety">SynapseCode</Ref></>,
 <>Teaching Python at <Ref to="https://digitalcredential.stanford.edu/check/974B6B20365AB39031AC61832A5B35BCBAEC0A75659990EAF835996FC9D4B0CAYUF4NDFSN2YxU0puVm95SHNpTXhrZ3ptcmJIZzRsMERuWjJNSnhaNlp5UmJyWU5B">Stanford Code in Place</Ref></>,
 <>Gave a seminar on AI alignment in Georgian during a hackathon and <Ref to="https://www.youtube.com/watch?v=kGK1YFlHlm4">posted on YouTube</Ref></>,
 'Teaching C# Programming'
]

function Ref({to,title,children}:{to:string,title?:string,children:ReactNode}){
 if(to.startsWith('http')){
  return <a href={to} target="_blank" rel="noreferrer" title={title}>{children}</a>
 }
 return <Link to={to} title={title}>{children}</Link>
}

function BioProse(){
 return <div className="about-bio">
  <p>
   I was into Unity game development for a few years. Fun times. Then dived into competitive programming, Codeforces grind (not fun times). Eventually I found myself doing backend software engineering, writing C# code.
  </p>
  <p>
   In 2022, I tried 2 jobs together, burned out, realized I was unhappy with my job and wanted something more meaningful in life. A bit of exploration led me to consider biotech that thing. This was also when I started doing <Ref to="/nexus">Nexus</Ref>, at first just to take biology notes. Over time, it became pretty clear to me that certain themes would dominate the future: <Ref to="/nexus/notes/horizon/bioengineering/bioengineering">bioengineering</Ref> (<Ref to="/nexus/notes/horizon/bioengineering/genetic-engineering/genetic-engineering">gene editing</Ref>, <Ref to="/nexus/notes/horizon/bioengineering/synthetic-biology/synthetic-biology">synthetic biology</Ref>, <Ref to="/nexus/notes/horizon/bioengineering/tissue-engineering/3d-bioprinting">bioprinting</Ref>, <Ref to="/nexus/notes/horizon/bioengineering/reverse-aging/reverse-aging">reverse aging</Ref>, <Ref to="https://en.wikipedia.org/wiki/De-extinction">de-extinction</Ref>...), <Ref to="/nexus/notes/horizon/neurotech/neurotech">neurotech</Ref>, <Ref to="/nexus/notes/horizon/space-tech/space-tech">space stuff</Ref> (<Ref to="https://en.wikipedia.org/wiki/Asteroid_mining">space mining</Ref>, mars colony, <Ref to="https://en.wikipedia.org/wiki/Dyson_sphere#Dyson_swarm">dyson swarm</Ref>, <Ref to="/nexus/notes/horizon/space-tech/von-neumann-probe">self-replicating space probes</Ref>), <Ref to="/nexus/notes/horizon/robots/robotics">robots</Ref>, <Ref to="/nexus/notes/horizon/nanotech/nanotechnology">nanotech</Ref>, and, most of all, <Ref to="/nexus/notes/horizon/ai/ai">superintelligence</Ref>.
  </p>
  <p>
   I spent <Ref to="/blog/dreamscape-grove---grow-a-forest-with-focus" title="Dreamscape Grove — neurotech project">a</Ref> <Ref to="/blog/braitenbergs-vehicles--the-illusion-of-aliveness---intro" title="Braitenberg's Vehicles — robotics simulation">bit</Ref> <Ref to="/blog/turing-test-game-between-llms" title="Turing Test Game Between LLMs — AI experiment">of</Ref> <Ref to="/nexus/notes/horizon/space-tech/satellite/making-a-cubesat/making-a-cubesat" title="Making a CubeSat — space tech notes">time</Ref> <Ref to="/nexus/notes/horizon/bioengineering/tissue-engineering/ecm-scaffold/ecm-scaffold-fabrication" title="ECM Scaffold Fabrication — bioengineering notes">in</Ref> <Ref to="/nexus/notes/horizon/nanotech/nanofabrication-tools" title="Nanofabrication Tools — nanotech notes">each</Ref>, got deep into <Ref to="https://en.wikipedia.org/wiki/Transhumanism">transhumanism</Ref>, and came across Bostrom's book <Ref to="https://en.wikipedia.org/wiki/Superintelligence:_Paths,_Dangers,_Strategies">"Superintelligence"</Ref>. It became pretty clear at this point that AI will be far more influential than everything else on this list, that there are reasons to expect it to not necessarily go well by default, and that I can ask for no time period to be born into if I wish to maximize meaning in life. This rabbit hole brought me to <Ref to="https://www.lesswrong.com/">LessWrong</Ref>, <Ref to="https://www.lesswrong.com/rationality">rationality sequences</Ref>, the worlds of <Ref to="https://www.lesswrong.com/w/rationality">rationality</Ref> and <Ref to="/nexus/notes/horizon/future/organizations/effective-altruism">Effective Altruism</Ref> etc.
  </p>
  <p>
   Fast-forward to now: doing AI alignment research at <Ref to="https://www.lasrlabs.org/">LASR Labs</Ref>, working on <Ref to="https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft">understanding and stress-testing alignment SFT</Ref>, building on <Ref to="https://alignment.anthropic.com/2026/teaching-claude-why/">Teaching Claude Why</Ref>.
  </p>
 </div>
}

function VideoCarousel(){
 const trackRef=useRef<HTMLDivElement>(null)
 const slide=(dir:number)=>{
  const el=trackRef.current
  if(!el)return
  const step=Math.max(260,Math.round(el.clientWidth*.72))
  el.scrollBy({left:dir*step,behavior:'smooth'})
 }
 return <div className="video-carousel">
  <div className="video-carousel-controls">
   <span className="video-carousel-channel">
    <a href="https://www.youtube.com/@Playground_Of_Tomorrow/" target="_blank" rel="noreferrer">
     Playground of Tomorrow <FiArrowUpRight aria-hidden="true"/>
    </a>
   </span>
   <div className="carousel-arrows">
    <button type="button" aria-label="Scroll videos left" onClick={()=>slide(-1)}><FiChevronLeft aria-hidden="true"/></button>
    <button type="button" aria-label="Scroll videos right" onClick={()=>slide(1)}><FiChevronRight aria-hidden="true"/></button>
   </div>
  </div>
  <div className="video-carousel-track" ref={trackRef}>
   {playgroundVideos.map(v=>
    <a key={v.id} className="video-slide" href={v.url} target="_blank" rel="noreferrer">
     <div className="video-thumb">
      <img src={v.thumb} alt={v.title} loading="lazy" decoding="async"/>
      <span className="play-badge" aria-hidden="true"><FiPlay/></span>
     </div>
     <strong>{v.title}</strong>
    </a>
   )}
  </div>
 </div>
}

function CosplayGalleryEntry({entry,onOpen}:{entry:CosplayEntry,onOpen:(state:LightboxState)=>void}){
 const trackRef=useRef<HTMLDivElement>(null)
 const scrollBy=(dir:number)=>{
  const el=trackRef.current
  if(!el)return
  const step=Math.max(260,Math.round(el.clientWidth*.72))
  el.scrollBy({left:dir*step,behavior:'smooth'})
 }
 let videoIdx=0
 return <div id={'cosplay-'+entry.id} className="cosplay-entry">
  <div className="cosplay-entry-head">
   <div>
    <h5>{entry.title}</h5>
    <span className="photo-carousel-count">{entry.subtitle}</span>
   </div>
   <div className="carousel-arrows">
    <button type="button" aria-label={'Scroll '+entry.title+' left'} onClick={()=>scrollBy(-1)}><FiChevronLeft aria-hidden="true"/></button>
    <button type="button" aria-label={'Scroll '+entry.title+' right'} onClick={()=>scrollBy(1)}><FiChevronRight aria-hidden="true"/></button>
   </div>
  </div>
  <div ref={trackRef} className="photo-carousel-track cosplay-track">
   {entry.media.map((item,idx)=>{
    if(item.kind==='photo'){
     return <figure key={item.src} className="cosplay-slide cosplay-photo-slide">
      <button type="button" className="media-expand-trigger" onClick={()=>onOpen({title:entry.title,items:entry.media,index:idx})} aria-label={'Expand '+item.alt}>
       <img src={item.src} alt={item.alt} loading="lazy" decoding="async"/>
       <span className="expand-hint" aria-hidden="true"><FiMaximize2/></span>
      </button>
     </figure>
    }
    videoIdx+=1
    return <div key={item.fileId} className="cosplay-slide cosplay-video-slide">
     <button type="button" className="cosplay-video-trigger" onClick={()=>onOpen({title:entry.title,items:entry.media,index:idx})} aria-label={'Play '+item.title}>
      <img src={driveVideoThumbnail(item.fileId)} alt={item.title} loading="lazy" decoding="async"/>
      <span className="play-badge" aria-hidden="true"><FiPlay/></span>
      <span className="cosplay-video-badge">Video {videoIdx}</span>
     </button>
     <a className="cosplay-drive-link" href={driveVideoViewUrl(item.fileId)} target="_blank" rel="noreferrer" title="Open video in Google Drive">
      Drive <FiArrowUpRight aria-hidden="true"/>
     </a>
    </div>
   })}
  </div>
 </div>
}

function UrbexVideoEmbed(){
 const [playing,setPlaying]=useState(false)
 return <div className="urbex-video-card">
  <div className="video-thumb">
   {playing?(
    <iframe
     src="https://www.youtube-nocookie.com/embed/C5FuL1tFehA?autoplay=1"
     title="Visiting a large bunker — YouTube"
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
     allowFullScreen
    />
   ):(
    <button type="button" className="urbex-video-trigger" onClick={()=>setPlaying(true)} aria-label="Play Visiting a large bunker on YouTube">
     <img src="https://i.ytimg.com/vi/C5FuL1tFehA/hqdefault.jpg" alt="Visiting a large bunker (YouTube video)" loading="lazy" decoding="async"/>
     <span className="play-badge" aria-hidden="true"><FiPlay/></span>
     <span className="yt-corner-badge">YouTube</span>
    </button>
   )}
  </div>
  <div className="showcase-video-meta">
   <strong>Visiting a large bunker</strong>
   <a href="https://www.youtube.com/watch?v=C5FuL1tFehA" target="_blank" rel="noreferrer">
    Watch on YouTube <FiArrowUpRight aria-hidden="true"/>
   </a>
  </div>
 </div>
}

function UrbexCarousel({onOpen}:{onOpen:(state:LightboxState)=>void}){
 const trackRef=useRef<HTMLDivElement>(null)
 const slide=(dir:number)=>{
  const el=trackRef.current
  if(!el)return
  const step=Math.max(260,Math.round(el.clientWidth*.75))
  el.scrollBy({left:dir*step,behavior:'smooth'})
 }
 return <div className="photo-carousel">
  <div className="photo-carousel-controls">
   <span className="photo-carousel-count">{urbexPhotos.length} photos</span>
   <div className="carousel-arrows">
    <button type="button" aria-label="Scroll urbex photos left" onClick={()=>slide(-1)}><FiChevronLeft aria-hidden="true"/></button>
    <button type="button" aria-label="Scroll urbex photos right" onClick={()=>slide(1)}><FiChevronRight aria-hidden="true"/></button>
   </div>
  </div>
  <div className="photo-carousel-track" ref={trackRef}>
   {urbexPhotos.map((photo,idx)=>
    photo.kind==='photo'&&<figure className="photo-slide" key={photo.src}>
     <button type="button" className="media-expand-trigger" onClick={()=>onOpen({title:'Urbex',items:urbexPhotos,index:idx})} aria-label={'Expand '+photo.alt}>
      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
      <span className="expand-hint" aria-hidden="true"><FiMaximize2/></span>
     </button>
    </figure>
   )}
  </div>
 </div>
}

function WorkRailSection(){
 return <section id="work" className="about-section" aria-labelledby="work-heading">
  <div className="section-head-row">
   <h2 id="work-heading"><FiBriefcase aria-hidden="true"/> Work</h2>
   <a className="cv-pill" href={cvUrl} target="_blank" rel="noreferrer"><FiFileText aria-hidden="true"/> Full CV <FiArrowUpRight aria-hidden="true"/></a>
  </div>
  <ol className="resume-rail">
   {workEntries.map(item=>
    <li key={item.org+item.dates}>
     <span className="resume-dot" aria-hidden="true"/>
     <div className="resume-row">
      <div className="resume-title">
       <strong>{item.org}</strong> <span>{item.role}</span>
      </div>
      <time>{item.dates}{item.present&&<b>Present</b>}</time>
     </div>
     {item.meta&&<div className="resume-meta">{item.meta}</div>}
     {item.desc&&<p className="resume-desc">{item.desc}</p>}
    </li>
   )}
  </ol>
 </section>
}

function TeachingRailSection(){
 return <section id="teaching" className="about-section" aria-labelledby="teaching-heading">
  <h2 id="teaching-heading"><FiUsers aria-hidden="true"/> Teaching</h2>
  <ul className="resume-rail teaching-rail">
   {teachingItems.map((item,i)=>
    <li key={i}>
     <span className="resume-dot" aria-hidden="true"/>
     <p className="teaching-line">{item}</p>
    </li>
   )}
  </ul>
 </section>
}

function InterestsSection({onJumpBooks,onOpenLightbox}:{onJumpBooks?:()=>void,onOpenLightbox:(state:LightboxState)=>void}){
 return <section id="interests" className="about-section" aria-labelledby="interests-heading">
  <h2 id="interests-heading"><FiCompass aria-hidden="true"/> Interests</h2>
  <div className="interests-depth-grid">
   <article id="transhumanism" className="depth-card depth-card-wide">
    <h3>Transhumanism</h3>
    <div className="interest-prose">
     <p>
      I like the notion of transcending the limitations imposed upon us by nature. I support work of many kinds on this: reverse aging, sensory augmentation, <Ref to="https://en.wikipedia.org/wiki/Morphological_freedom">morphological freedom</Ref>, <Ref to="https://www.youtube.com/watch?v=J3FcbFqSoQY">gene editing</Ref>, etc.
     </p>
     <p>I’ve been messing around with some of those.</p>
    </div>
    <div className="showcase-video-grid">
     <a className="showcase-video-card" href="https://www.youtube.com/watch?v=UWJwksQClcM" target="_blank" rel="noreferrer">
      <div className="video-thumb">
       <img src="/hand.webp" alt="Story of My (Failed) Magnet Implants" loading="lazy" decoding="async"/>
       <span className="play-badge" aria-hidden="true"><FiPlay/></span>
      </div>
      <div className="showcase-video-meta">
       <strong>Story of My (Failed) Magnet Implants</strong>
       <small>YouTube <FiArrowUpRight aria-hidden="true"/></small>
      </div>
     </a>
     <a className="showcase-video-card" href="https://www.youtube.com/watch?v=EU_obsIUCwc" target="_blank" rel="noreferrer">
      <div className="video-thumb">
       <img src="https://i.ytimg.com/vi/EU_obsIUCwc/hqdefault.jpg" alt="Using focus to grow trees" loading="lazy" decoding="async"/>
       <span className="play-badge" aria-hidden="true"><FiPlay/></span>
      </div>
      <div className="showcase-video-meta">
       <strong>Using focus to grow trees</strong>
       <small>YouTube <FiArrowUpRight aria-hidden="true"/></small>
      </div>
     </a>
    </div>
   </article>

   <article id="utopias" className="depth-card depth-card-wide">
    <h3>Post-scarcity utopias &amp; how to make them more likely</h3>
    <div className="interest-prose utopia-essay">
     <p>Sometime in our century, we will accomplish the following world-changing feats:</p>
     <ol>
      <li>Cure literally all disease</li>
      <li>Cure aging, with reversal and not just slowing</li>
      <li>Master the techniques of embryo selection and gene editing, putting us in direct charge of our evolution</li>
      <li>Attain cognitive enhancement of all sorts with brain-computer interfaces, from curing mental illnesses to adding new senses to increasing our comprehension speed to giving ourselves perfect memory and perfect self-control to ability to directly transfer experiences between people etc. The frontier here is vast, exciting, and terrifying.</li>
      <li>Create techniques for <Ref to="https://en.wikipedia.org/wiki/Mind_uploading">mind upload</Ref>.</li>
      <li>Create general-purpose robots like humanoids that can automate any physical labor</li>
      <li>Seriously move to space: space mining, orbital data centers / dyson swarm, giant orbital habitats with millions of people, moon city, mars colony, self-replicating space probes allowing automated colonization of space</li>
      <li>Create true nanotechnology: atomically precise manufacturing that Eric Drexler envisioned in <Ref to="https://en.wikipedia.org/wiki/Engines_of_Creation">Engines of Creation</Ref>, giving us radical material abundance</li>
      <li>Create superintelligent AIs that will automate labor, massively speed up science and engineering, speed up all of the above, and possibly become our “mind children”. This part has the most upsides and the most downsides on this list.</li>
     </ol>
     <p>
      These bring many <Ref to="https://80000hours.org/articles/extinction-risk/">existential risks</Ref>, as well as <Ref to="https://centerforreducingsuffering.org/research/intro/">risks of astronomical scale of suffering</Ref>. They also offer an insanely positive future on the other side of the singularity that people are typically not well aware of, as unfortunately the people most loudly welcoming the singularity (effective accelerationists) do not seem to spend too much time articulating this, so instead the job of depicting a good post-AGI outcome also largely falls on people most concerned with risks.
     </p>
     <p>
      Many people unfortunately have a notion that a good future after solving scarcity is impossible, due to believing that this must inherently mean a meaningless life, or that solving aging will bring problems that are so terrible that we should just accept our limitations instead. This is wrong. The pro-death cult has ruled for too long. We are close to <Ref to="https://www.youtube.com/watch?v=cZYNADOHhVY">slaying the dragon for good</Ref>. More people need to be familiar with works around this question. From fiction, a good example of this is <Ref to="https://www.hachettebookgroup.com/series/culture/">The Culture series</Ref> from Iain M. Banks. On a non-fiction note, there’s Yudkowsky’s <Ref to="https://www.lesswrong.com/posts/K4aGvLnHvYgX9pZHS/the-fun-theory-sequence">Fun Theory</Ref>, Bostrom’s <Ref to="https://nickbostrom.com/deep-utopia/">Deep Utopia</Ref>, Forethought’s <Ref to="https://www.forethought.org/research/introducing-better-futures">Better Futures</Ref>, X-Prize and Foresight Institute’s <Ref to="https://www.existentialhope.com/">Existential Hope</Ref>, and Anders Sandberg’s upcoming <Ref to="https://www.youtube.com/watch?v=9a5uYOoFJvE">Grand Futures</Ref>.
     </p>
     <p>Getting there will require solving many problems, such as:</p>
     <ol>
      <li><Ref to="/nexus/notes/horizon/ai/ai-alignment/ai-alignment">AI alignment</Ref></li>
      <li>Preventing massive concentrations of power that can lead to world dictatorships</li>
      <li>Universal Basic Income / Universal High Income or some other way to give everyone a decent life in a post-labor world (in principle doable, as evidenced for instance by millenia of feudalism in which many people lived fine without ever doing labor)</li>
     </ol>
    </div>
    <div className="depth-chip-grid">
     <a className="depth-mini-card" href="https://www.hachettebookgroup.com/series/culture/" target="_blank" rel="noreferrer">
      <img src="/covers/culture-series-consider-phleba.jpeg" alt="" loading="lazy" decoding="async"/>
      <span><strong>The Culture</strong><small>Iain M. Banks</small></span>
     </a>
     <a className="depth-mini-card" href="https://www.lesswrong.com/posts/K4aGvLnHvYgX9pZHS/the-fun-theory-sequence" target="_blank" rel="noreferrer">
      <img src="/covers/fun-theory.png" alt="" loading="lazy" decoding="async"/>
      <span><strong>Fun Theory</strong><small>Eliezer Yudkowsky</small></span>
     </a>
     <a className="depth-mini-card" href="https://nickbostrom.com/deep-utopia/" target="_blank" rel="noreferrer">
      <img src="/covers/deep-utopia.jpeg" alt="" loading="lazy" decoding="async"/>
      <span><strong>Deep Utopia</strong><small>Nick Bostrom</small></span>
     </a>
     <a className="depth-mini-card" href="https://www.forethought.org/research/introducing-better-futures" target="_blank" rel="noreferrer">
      <img src="/ink-study.webp" alt="" loading="lazy" decoding="async"/>
      <span><strong>Better Futures</strong><small>Forethought</small></span>
     </a>
     <Link className="depth-mini-card" to="/nexus/notes/horizon/ai/ai-alignment/ai-alignment">
      <img src="/lattice.webp" alt="" loading="lazy" decoding="async"/>
      <span><strong>AI alignment</strong><small>Nexus notes</small></span>
     </Link>
    </div>
   </article>

   <article id="lucid-dreaming" className="depth-card">
    <h3>Lucid dreaming</h3>
    <div className="interest-prose">
     <p>
      I used to have lucid dreams consistently. I now have them 1-3 times a month. I suspect I will have more as soon as I get around to fixing my sleep. Pretty cool things can happen in lucid dreams.
     </p>
     <p>Some of the accomplished feats so far:</p>
     <ul className="lucid-feats">
      <li>Flying (50% success rate)</li>
      <li>Jumping really high</li>
      <li>Walking up in the air on a nonexistent surface</li>
      <li>Teleporting using "imagine a door behind you that once opened goes there"</li>
      <li>Spawning items using "imagine the item is behind you"</li>
      <li>Spawning people with "imagine this person is behind you"</li>
      <li>Spawning a dragon with "imagine a dragon is behind you"</li>
      <li>Riding a dragon, on ground and in flight</li>
      <li>Turning back time</li>
      <li>Jumping out of body</li>
      <li>Making a clone</li>
      <li>Killing a clone</li>
      <li>Being a clone, getting killed by original, staying dead for a few seconds, then merging back with original</li>
      <li>Laser eyes (woke up with eyes hurting from strain)</li>
      <li>Becoming bulletproof</li>
      <li>Disabling fall damage and falling from huge heights</li>
      <li>Dream in a dream, helps with stabilizing lucid dreams</li>
      <li>Bringing characters across dreams</li>
      <li>Giving powers to dream characters, is sometimes more reliable than using the power myself</li>
      <li>Phasing through walls</li>
      <li>Catching reality in the process of rendering, going from all blank white slate to separation of sky and ground into slightly different 2 shades, then ground forming with lines being drawn, then ground becoming green and sky becoming blue, then grass and trees growing</li>
      <li>Changing size and colors of objects and creatures</li>
      <li>Causing a specific dream (very inconsistently)</li>
      <li>Returning into a nightmare I just woke up from to confront the creature (not too consistently)</li>
      <li>Overcoming fears of specific nightmare creatures, after which they never show up against me</li>
     </ul>
    </div>
    <div className="depth-banner-art">
     <img src="/dream-underwater.webp" alt="Dreaming self floating underwater" loading="lazy" decoding="async"/>
    </div>
    <div className="depth-link-row">
     <a href="https://www.facebook.com/groups/luciddreamingPLANIT/" target="_blank" rel="noreferrer">PLANIT group <FiArrowUpRight aria-hidden="true"/></a>
     <a href="https://www.facebook.com/groups/1061578314048618/" target="_blank" rel="noreferrer">Lucid dreaming community <FiArrowUpRight aria-hidden="true"/></a>
    </div>
   </article>

   <article id="warhammer" className="depth-card">
    <h3>Warhammer 40K</h3>
    <p>
     I collect <Ref to="https://www.warhammer.com/en-GB/shop/warhammer-40000/space-marines/blood-angels">Blood Angels</Ref>. I also just overall like the books, games, shows, everything about Warhammer 40K.
    </p>
    <div className="mini-photo-strip wh40k-strip">
     {wh40kPhotos.map((photo,idx)=>
      photo.kind==='photo'&&<button key={photo.src} type="button" className="media-expand-trigger wh40k-thumb-btn" onClick={()=>onOpenLightbox({title:'Warhammer 40K',items:wh40kPhotos,index:idx})} aria-label={'Expand '+photo.alt}>
       <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async"/>
       <span className="expand-hint" aria-hidden="true"><FiMaximize2/></span>
      </button>
     )}
    </div>
    <div className="depth-link-row">
     <a href="https://warhammer40000.com/" target="_blank" rel="noreferrer">Warhammer 40,000 <FiArrowUpRight aria-hidden="true"/></a>
     <a href="https://store.steampowered.com/app/2183900/Warhammer_40000_Space_Marine_2/" target="_blank" rel="noreferrer">Space Marine 2 <FiArrowUpRight aria-hidden="true"/></a>
     <a href="https://www.blacklibrary.com/" target="_blank" rel="noreferrer">Black Library <FiArrowUpRight aria-hidden="true"/></a>
    </div>
   </article>

   <article id="wiki" className="depth-card depth-card-wide depth-wiki-card">
    <div className="depth-card-head">
     <div>
      <h3>Building a personal wiki / second brain</h3>
      <p>I take notes on things I study. Watching the mind map grow is satisfying.</p>
     </div>
     <div className="depth-link-row">
      <Link to="/nexus">Open Nexus notes <FiArrowRight aria-hidden="true"/></Link>
      <Link to="/nexus/graph">Open Nexus map <FiArrowRight aria-hidden="true"/></Link>
     </div>
    </div>
    <WikiConstellation/>
   </article>

   <article id="podcasts" className="depth-card">
    <h3><FiHeadphones className="card-icon" aria-hidden="true"/> Podcasts</h3>
    <div className="podcast-list">
     {podcastsList.map(pod=>
      <a key={pod.name} className="podcast-pill" href={pod.url} target="_blank" rel="noreferrer">
       <span>{pod.name}</span>
       <FiArrowUpRight aria-hidden="true"/>
      </a>
     )}
    </div>
   </article>

   <article id="reading" className="depth-card depth-card-wide depth-reading-card">
    <h3>Reading</h3>
    <ul className="reading-tree">
     <li>
      <button type="button" className="reading-branch-btn" onClick={onJumpBooks}>
       Books ↓
      </button>
     </li>
     <li>
      <strong>Blogs &amp; essays</strong>
      <ul>
       <li><Ref to="https://www.lesswrong.com/">LessWrong</Ref></li>
       <li><Ref to="https://www.astralcodexten.com/">Astral Codex Ten</Ref></li>
       <li><Ref to="https://substack.com/">Substack</Ref></li>
       <li><Ref to="https://80000hours.org/">80,000 Hours</Ref></li>
       <li><Ref to="https://metr.org/">METR</Ref></li>
       <li><Ref to="https://www.planned-obsolescence.org/">Planned Obsolescence</Ref></li>
      </ul>
     </li>
    </ul>
   </article>

   <article id="content" className="depth-card depth-card-wide depth-content-card">
    <h3>Content</h3>
    <div className="content-sections">
     <section className="nonsense-sub">
      <h4>Writing</h4>
      <div className="content-writing-grid">
       <Link className="podcast-pill" to="/research">
        <span>Research</span>
        <FiArrowRight aria-hidden="true"/>
       </Link>
       <Link className="podcast-pill" to="/blog">
        <span>Blog</span>
        <FiArrowRight aria-hidden="true"/>
       </Link>
      </div>
     </section>
     <section className="nonsense-sub">
      <h4>Videos</h4>
      <div className="content-videos-list">
       <div className="content-video-entry">
        <a className="content-video-title" href="https://www.youtube.com/@Playground_Of_Tomorrow/" target="_blank" rel="noreferrer">
         Playground of Tomorrow <FiArrowUpRight aria-hidden="true"/>
        </a>
        <p>Experimenting with and discussing the building blocks of our future.</p>
       </div>
       <div className="content-video-entry">
        <a className="content-video-title" href="https://www.youtube.com/@synapsecodesociety" target="_blank" rel="noreferrer">
         SynapseCode <FiArrowUpRight aria-hidden="true"/>
        </a>
        <p>Holding online lectures on Python programming, neuroscience and neurotech.</p>
       </div>
       <div className="content-video-entry">
        <a className="content-video-title" href="https://www.youtube.com/@qbit-geo" target="_blank" rel="noreferrer">
         Qbit <FiArrowUpRight aria-hidden="true"/>
        </a>
        <p>
         Online computer science course. My part was a lecture on <Ref to="https://www.youtube.com/watch?v=jHx1cLBnBGc">algorithms</Ref> and on <Ref to="https://www.youtube.com/watch?v=JATSGnHSoQ4">databases</Ref>.
        </p>
       </div>
       <div className="content-video-entry">
        <a className="content-video-title" href="https://www.youtube.com/watch?v=kGK1YFlHlm4" target="_blank" rel="noreferrer">
         Humanity’s Last Problem — Building Safe Superintelligence (Hack The Halls 2025) <FiArrowUpRight aria-hidden="true"/>
        </a>
        <p>Seminar on AI alignment in Georgian during a hackathon.</p>
       </div>
      </div>
     </section>
    </div>
   </article>

   <article id="urbex" className="depth-card">
    <h3>Urbex</h3>
    <p>My friends and I like to explore places, sometimes underground.</p>
    <UrbexCarousel onOpen={onOpenLightbox}/>
    <UrbexVideoEmbed/>
   </article>

   <article id="nonsense" className="depth-card depth-card-wide depth-nonsense-card">
    <h3>Nonsense projects</h3>
    <div className="nonsense-grid">
     <section className="nonsense-sub nonsense-sub-wide">
      <h4>Science-y experiments</h4>
      <VideoCarousel/>
     </section>
     <section className="nonsense-sub nonsense-sub-wide">
      <h4>Random constructions</h4>
      <p>For fun and glory.</p>
      <div className="depth-media-list constructions-list">
       <Link className="depth-media-item" to="/projects/cloud-ceiling">
        <img src="https://drive.google.com/thumbnail?id=1az1BzbF2v3JRJIDW7bCgHGEONEuzxOJN&sz=w1000" alt="Cloud Ceiling" loading="lazy" decoding="async"/>
        <span><strong>Cloud Ceiling</strong><small>Projects</small></span>
        <FiArrowRight aria-hidden="true"/>
       </Link>
       <Link className="depth-media-item" to="/projects/wrist-attached-flamethrower">
        <span className="media-icon-box" aria-hidden="true"><FiTool/></span>
        <span><strong>Wrist-Attached Flamethrower</strong><small>Projects</small></span>
        <FiArrowRight aria-hidden="true"/>
       </Link>
      </div>
      <div className="depth-link-row">
       <Link to="/projects">All projects <FiArrowRight aria-hidden="true"/></Link>
      </div>
     </section>
     <section id="cosplay" className="nonsense-sub nonsense-sub-wide cosplay-section">
      <h4>Cosplay</h4>
      <div className="cosplay-entries">
       <div id="cosplay-hidan" className="cosplay-entry cosplay-entry-link">
        <div className="depth-media-list">
         <a className="depth-media-item cosplay-item" href="https://www.instagram.com/p/DVHZIMIDf9i" target="_blank" rel="noreferrer">
          <img className="cosplay-thumb" src="/hidan-cosplay.webp" alt="Hidan cosplay" loading="lazy" decoding="async"/>
          <span><strong>Hidan</strong><small>Instagram</small></span>
          <FiArrowUpRight aria-hidden="true"/>
         </a>
        </div>
       </div>
       {cosplayEntries.filter(c=>c.id!=='hidan').map(entry=>(
        <CosplayGalleryEntry key={entry.id} entry={entry} onOpen={onOpenLightbox}/>
       ))}
      </div>
     </section>
    </div>
   </article>
  </div>
 </section>
}

type TocItem = {id:string,label:string,sub?:boolean}
const tocItems:TocItem[] = [
 {id:'bio',label:'Bio'},
 {id:'interests',label:'Interests'},
 {id:'transhumanism',label:'Transhumanism',sub:true},
 {id:'utopias',label:'Post-scarcity utopias',sub:true},
 {id:'lucid-dreaming',label:'Lucid dreaming',sub:true},
 {id:'warhammer',label:'Warhammer 40K',sub:true},
 {id:'wiki',label:'Second brain',sub:true},
 {id:'podcasts',label:'Podcasts',sub:true},
 {id:'reading',label:'Reading',sub:true},
 {id:'content',label:'Content',sub:true},
 {id:'urbex',label:'Urbex',sub:true},
 {id:'nonsense',label:'Nonsense projects',sub:true},
 {id:'books',label:'My bookshelf'},
 {id:'work',label:'Work'},
 {id:'teaching',label:'Teaching'}
]

function Toc({activeId,onJump,open,onClose}:{activeId:string,onJump:(id:string)=>void,open:boolean,onClose:()=>void}){
 const railRef=useRef<HTMLElement>(null)
 useEffect(()=>{
  const rail=railRef.current
  const activeBtn=rail?.querySelector<HTMLButtonElement>('button.active')
  if(!rail||!activeBtn)return
  const item=activeBtn.getBoundingClientRect(),bounds=rail.getBoundingClientRect()
  if(activeId==='bio')rail.scrollTop=0
  else if(item.bottom>bounds.bottom)rail.scrollTop+=item.bottom-bounds.bottom+4
  else if(item.top<bounds.top)rail.scrollTop+=item.top-bounds.top-4
 },[activeId])
 return <>
  {open&&<div className="about-toc-backdrop" onClick={onClose} aria-hidden="true"/>}
  <aside ref={railRef} className={'about-toc-rail'+(open?' is-open':'')} aria-label="On this page">
   <nav className="about-toc">
    <div className="toc-head">
     <span className="toc-label">Contents</span>
     {open&&<button type="button" className="toc-close" aria-label="Close contents" onClick={onClose}><FiX aria-hidden="true"/></button>}
    </div>
    <ul>
     {tocItems.map(({id,label,sub})=>
      <li key={id} className={sub?'toc-sub':undefined}>
       <button type="button" className={activeId===id?'active':undefined} aria-current={activeId===id?'location':undefined} onClick={()=>{onJump(id);onClose()}}>
        {label}
       </button>
      </li>
     )}
    </ul>
   </nav>
  </aside>
 </>
}

export default function AboutStudies(){
 const {search}=useLocation()
 const booksRef=useRef<HTMLElement>(null)
 const [activeId,setActiveId]=useState('bio')
 const [tocOpen,setTocOpen]=useState(false)
 const [lightbox,setLightbox]=useState<LightboxState|null>(null)
 const lockUntil=useRef(0)

 useEffect(()=>{
  if(!tocOpen)return
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setTocOpen(false)}
  document.addEventListener('keydown',onKey)
  return ()=>document.removeEventListener('keydown',onKey)
 },[tocOpen])

 const jumpTo=(id:string)=>{
  const target=document.getElementById(id)
  const reader=target?.closest('main')
  if(!target||!reader)return
  setActiveId(id)
  const instant=window.matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)').matches
  lockUntil.current=Date.now()+(instant?80:650)
  const offset=window.innerWidth<=900?58:18
  const top=reader.scrollTop+target.getBoundingClientRect().top-reader.getBoundingClientRect().top-offset
  reader.scrollTo({top,behavior:instant?'instant':'smooth'})
 }

 useEffect(()=>{
  const params=new URLSearchParams(search||location.search)
  const part=Number(params.get('part'))
  const section=params.get('section')
  const reader=document.getElementById('main')
  if(!reader)return
  const frame=requestAnimationFrame(()=>{
   if(section){
    const target=document.getElementById(section)
    if(target){
     const offset=window.innerWidth<=900?58:18
     const top=reader.scrollTop+target.getBoundingClientRect().top-reader.getBoundingClientRect().top-offset
     reader.scrollTo({top,behavior:'instant'})
     setActiveId(section.startsWith('cosplay')?'nonsense':section)
     return
    }
   }
   if(part===5&&booksRef.current){
    const offset=18
    const top=reader.scrollTop+booksRef.current.getBoundingClientRect().top-reader.getBoundingClientRect().top-offset
    reader.scrollTo({top,behavior:'instant'})
    setActiveId('books')
   }else{
    reader.scrollTop=0
    setActiveId('bio')
   }
  })
  return ()=>cancelAnimationFrame(frame)
 },[search])

 useEffect(()=>{
  const reader=document.getElementById('main')
  if(!reader)return
  const ids=tocItems.map(item=>item.id)
  const update=()=>{
   if(Date.now()<lockUntil.current)return
   const rTop=reader.getBoundingClientRect().top
   if(reader.scrollTop+reader.clientHeight>=reader.scrollHeight-24){
    setActiveId(ids[ids.length-1])
    return
   }
   let current=ids[0]
   let bestTop=-Infinity
   for(const id of ids){
    const el=document.getElementById(id)
    if(!el)continue
    const top=el.getBoundingClientRect().top-rTop
    if(top<=160&&top>bestTop+8){
     current=id
     bestTop=top
    }
   }
   setActiveId(current)
  }
  reader.addEventListener('scroll',update,{passive:true})
  update()
  return ()=>reader.removeEventListener('scroll',update)
 },[])

 const activeLabel=tocItems.find(item=>item.id===activeId)?.label||'Contents'

 return <div className="about-page">
  <div className="about-toc-bar">
   <button type="button" className="about-toc-toggle" aria-expanded={tocOpen} onClick={()=>setTocOpen(v=>!v)}>
    <FiList aria-hidden="true"/><span>Contents</span><small>· {activeLabel}</small>
   </button>
  </div>
  <Toc activeId={activeId} onJump={jumpTo} open={tocOpen} onClose={()=>setTocOpen(false)}/>
  <div className="about-main">
   <div className="content-list-header">
    <div><h1>About me</h1></div>
    <a className="cv-pill" href={cvUrl} target="_blank" rel="noreferrer"><FiFileText aria-hidden="true"/> CV <FiArrowUpRight aria-hidden="true"/></a>
   </div>
   <section id="bio" className="about-section" aria-labelledby="bio-heading">
    <h2 id="bio-heading"><FiUser aria-hidden="true"/> Bio</h2>
    <BioProse/>
   </section>
   <InterestsSection onJumpBooks={()=>jumpTo('books')} onOpenLightbox={setLightbox}/>
   <section ref={booksRef} id="books" className="about-section about-books" data-chapter="5" aria-labelledby="about-books-heading">
    <h2 id="about-books-heading"><FiBookOpen aria-hidden="true"/> My bookshelf</h2>
    <CoverGrid/>
   </section>
   <WorkRailSection/>
   <TeachingRailSection/>
  </div>
  <MediaLightbox
   state={lightbox}
   onClose={()=>setLightbox(null)}
   onChange={index=>setLightbox(prev=>prev?{...prev,index}:null)}
  />
 </div>
}
