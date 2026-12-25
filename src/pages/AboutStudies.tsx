import {playgroundVideos,podcastsList} from '../data/media'
import ExperimentLinks from '../components/ExperimentLinks'
import {openInterests} from '../utils/openInterests'
import BioJourney from './BioJourney'
import {interestGroups,desktopChapters,desktopSection,projectChapters,neuroTitle,podcastTitle,videoTitle,tocItems,type TocItem} from '../data/chapters'
import {useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight,FiBookOpen,FiBriefcase,FiChevronLeft,FiChevronRight,FiCompass,FiFileText,FiHeadphones,FiMaximize2,FiPlay,FiTool,FiUsers} from 'react-icons/fi'
import CoverGrid from './CoverGrid'
import WikiConstellation from './WikiConstellation'
import MediaLightbox,{type LightboxState} from '../components/MediaLightbox'
import {fellowship} from '../data/work'
import {cvUrl} from '../data/profileLinks'
import {cosplayEntries,driveVideoThumbnail,driveVideoViewUrl,type CosplayEntry,type CosplayMedia} from '../data/cosplays'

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

type WorkEntry = {org:string,role:string,dates:string,present?:boolean,meta?:string,desc?:ReactNode}
const workEntries:WorkEntry[] = [
 fellowship,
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
 return <Link to={to} data-preview={title} aria-description={title}>{children}</Link>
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
     <div className="video-thumb" style={v.poster?{backgroundImage:'url('+v.poster+')'}:undefined}>
      <img src={v.thumb} alt={v.title} loading="lazy" decoding="async" onError={e=>{if(v.poster)e.currentTarget.hidden=true}}/>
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

function WorkRailSection({compact=false}:{compact?:boolean}){
 return <section id="work" className="about-section" aria-labelledby={compact?undefined:"work-heading"}>
  {!compact&&<div className="section-head-row">
   <h2 id="work-heading"><FiBriefcase aria-hidden="true"/> Work</h2>
   <a className="cv-pill" href={cvUrl} target="_blank" rel="noreferrer"><FiFileText aria-hidden="true"/> Full CV <FiArrowUpRight aria-hidden="true"/></a>
  </div>}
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

function TeachingRailSection({compact=false}:{compact?:boolean}){
 return <section id="teaching" className="about-section" aria-labelledby={compact?undefined:"teaching-heading"}>
  {!compact&&<h2 id="teaching-heading"><FiUsers aria-hidden="true"/> Teaching</h2>}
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

function Neurotech(){
 const grove='https://www.youtube.com/watch?v=EU_obsIUCwc'
 const magnets='https://www.youtube.com/watch?v=UWJwksQClcM'
 return <article className="depth-card depth-card-wide neuro-story">
  <h1>{neuroTitle}</h1>
  <div className="neuro-layout">
   <div className="interest-prose">
    <p>I got interested in cognitive enhancement that should become possible with brain-computer interfaces. To see what I could do to be a part of that, I dived into some basics of neuroscience. Some of my sources in this: "Neuroscience: Exploring The Brain", <Ref to="https://www.youtube.com/@ArtemKirsanov">Artem Kirsanov's videos</Ref>, "Brain-Computer Interfacing" by Rajesh Rao, <Ref to="https://lexfridman.com/elon-musk-and-neuralink-team/">Lex Fridman's interview with Neuralink</Ref>, etc.</p>
    <p>I decided an easy way to get hands on would be to get an <Ref to="/nexus/notes/horizon/neurotech/brain-scanning-methods/electro-encephalography-eeg">EEG</Ref>, so I got a <Ref to="https://neurosity.co/">Neurosity Crown</Ref>. I started learning the basics and <Ref to={grove}>experimenting with neurofeedback</Ref>. Around this time, with a team of 2 other people, started <Ref to="https://www.youtube.com/@synapsecodesociety">SynapseCode</Ref> as well, teaching the basics of Python programming, neuroscience, and their bridge with Python programs to act on signals from Neurosity Crown EEG.</p>
    <p>I started my Bachelor's thesis on machine learning on <Ref to="/nexus/notes/horizon/neurotech/nervous-system-scanning-methods/electromyography-emg">EMG</Ref> data for measuring breathing effort in assisted breathing patients, though this work is unfinished.</p>
    <p>We hosted the <Ref to="https://lnkd.in/p/enU_zPEG">first Georgian neurotech hackathon</Ref> in April 2026.</p>
    <p>In Summer 2026, I decided to try <Ref to="/about?section=transhumanism">sensory augmentation</Ref> and got finger magnet implants. Well, <Ref to={magnets}>that did not go as well as planned</Ref>.</p>
    <p>I made a tracker for all the neurotech orgs at <Ref to="https://nextbci.netlify.app/">NextBCI</Ref>.</p>
    <p className="neuro-conclusion">I remain sentimentally attached to the project of human augmentation, but</p>
    <ol>
     <li>Most neurotech work today is on recovery, we are years behind on a capacity to do any real augmentation</li>
     <li>Bostrom's paper "Future of Human Evolution" and book "Superintelligence" convinced me that human augmentation is not a scalable way to keep up with AIs, so now this feels more like a beautiful thing to do for the sake of understanding and experiencing more and not something necessary</li>
    </ol>
   </div>
   <aside className="neuro-media">
    {[{url:grove,image:'/neurotech.svg',title:playgroundVideos[2].title},
      {url:magnets,image:'/hand.webp',title:playgroundVideos[0].title}].map(({url,image,title})=>
     <a href={url} key={url} target="_blank" rel="noreferrer">
      <div><img alt="" src={image}/><FiPlay/></div>
      <span>{title} <FiArrowUpRight/></span>
     </a>)}
   </aside>
  </div>
 </article>
}

function InterestsSection({topic,onJumpBooks,onOpenLightbox}:{topic?:string,onJumpBooks?:()=>void,onOpenLightbox:(state:LightboxState)=>void}){
 const project=projectChapters.find(item=>item.id===topic)
 const TopicHeading=topic?'h1':'h3'
 return <section id="interests" className="about-section" aria-labelledby={topic?undefined:'interests-heading'}>
  {!topic&&<h2 id="interests-heading"><FiCompass aria-hidden="true"/> Interests</h2>}
  <div className="interests-depth-grid">
   {topic==='neurotech'&&<Neurotech/>}
   {(!topic||topic==='transhumanism')&&<article id="transhumanism" className="depth-card depth-card-wide">
    <TopicHeading>Transhumanism</TopicHeading>
    <div className="interest-prose">
     <p>
      I like the notion of transcending the limitations imposed upon us by nature. I support work of many kinds on this: reverse aging, sensory augmentation, <Ref to="https://en.wikipedia.org/wiki/Morphological_freedom">morphological freedom</Ref>, <Ref to="https://www.youtube.com/watch?v=J3FcbFqSoQY">gene editing</Ref>, etc.
     </p>
     <p>I’ve been messing around with some of those.</p>
     {topic&&<Link className="chapter-research" to="/about?section=neurotech">{neuroTitle} <FiArrowRight/></Link>}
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
       <svg aria-hidden="true" className="grove-art" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">
        {[0,1,2].map(row=><g key={row} fill={['#59886b','#346655','#183f3a'][row]}>
         {Array.from({length:17},(_,i)=>{
          const height=50+row*13+Math.sin(i*2+row)*21+Math.cos(i*5+row)*18
          return <path key={i} transform={'translate('+(i*26-row*5)+' '+(148+row*25)+') scale(1 '+height/85+')'}
           d="M0-85l-14 35h6l-14 26h8l-16 28h60L14-24h8L8-50h6Z"/>
         })}
         <rect y={148+row*25} width="400" height="85"/>
        </g>)}
       </svg>
       <img onLoad={e=>e.currentTarget.classList.add('ready')} src="https://i.ytimg.com/vi/EU_obsIUCwc/hqdefault.jpg" alt="Using focus to grow trees" loading="lazy" decoding="async"/>
       <span className="play-badge" aria-hidden="true"><FiPlay/></span>
      </div>
      <div className="showcase-video-meta">
       <strong>Using focus to grow trees</strong>
       <small>YouTube <FiArrowUpRight aria-hidden="true"/></small>
      </div>
     </a>
    </div>
   </article>}

   {(!topic||topic==='utopias')&&<article id="utopias" className="depth-card depth-card-wide">
    <TopicHeading>Post-scarcity utopias &amp; how to make them more likely</TopicHeading>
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
   </article>}

   {(!topic||topic==='lucid-dreaming')&&<article id="lucid-dreaming" className="depth-card">
    <TopicHeading>Lucid dreaming</TopicHeading>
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
   </article>}

   {(!topic||topic==='warhammer')&&<article id="warhammer" className="depth-card">
    <TopicHeading>Warhammer 40K</TopicHeading>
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
   </article>}

   {(!topic||topic==='wiki')&&<article id="wiki" className="depth-card depth-card-wide depth-wiki-card">
    <div className="depth-card-head">
     <div>
      <TopicHeading>Building a personal wiki / second brain</TopicHeading>
      <p>I take notes on things I study. Watching the mind map grow is satisfying.</p>
     </div>
     <div className="depth-link-row">
      <Link to="/nexus">Open Nexus notes <FiArrowRight aria-hidden="true"/></Link>
      <Link to="/nexus/graph">Open Nexus map <FiArrowRight aria-hidden="true"/></Link>
     </div>
    </div>
    <WikiConstellation/>
   </article>}

   {(!topic||topic==='podcasts')&&<article id="podcasts" className="depth-card">
    <TopicHeading><FiHeadphones className="card-icon" aria-hidden="true"/> {podcastTitle}</TopicHeading>
    <div className="podcast-list">
     {podcastsList.map(pod=>
      <a key={pod.name} className="podcast-pill" href={pod.url} target="_blank" rel="noreferrer">
       <span>{pod.name}</span>
       <FiArrowUpRight aria-hidden="true"/>
      </a>
     )}
    </div>
   </article>}

   {(!topic||topic==='reading')&&<article id="reading" className="depth-card depth-card-wide depth-reading-card">
    <TopicHeading>Reading</TopicHeading>
    <div className="reading-layout">
    {topic&&<section className="about-books"><h2><FiBookOpen/> My bookshelf</h2><CoverGrid/></section>}
    <ul className="reading-tree">
     {!topic&&<li><button type="button" className="reading-branch-btn" onClick={onJumpBooks}>Books ↓</button></li>}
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
    </div>
   </article>}

   {(!topic||topic==='videos')&&<article id="content" className="depth-card depth-card-wide depth-content-card">
    <TopicHeading>{topic?videoTitle:'Content'}</TopicHeading>
    {topic&&<VideoCarousel/>}
    <div className="content-sections">
     {!topic&&<section className="nonsense-sub">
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
     </section>}
     <section className="nonsense-sub">
      {!topic&&<h4>Videos</h4>}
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
   </article>}

   {(!topic||topic==='urbex')&&<article id="urbex" className="depth-card">
    <TopicHeading>Urbex</TopicHeading>
    <p>My friends and I like to explore places, sometimes underground.</p>
    <UrbexCarousel onOpen={onOpenLightbox}/>
    <UrbexVideoEmbed/>
   </article>}

   {(!topic||topic==='nonsense'||project)&&<article id="nonsense" className="depth-card depth-card-wide depth-nonsense-card">
    <TopicHeading>{project?.label||'Nonsense projects'}</TopicHeading>
    <div className="nonsense-grid">
     {(!project||project.id==='experiments')&&<section className="nonsense-sub nonsense-sub-wide">
      {!project&&<h4>Science-y experiments</h4>}
      {project&&<div className="project-links"><ExperimentLinks/></div>}
      <VideoCarousel/>
     </section>}
     {(!project||project.id==='constructions')&&<section className="nonsense-sub nonsense-sub-wide">
      {!project&&<h4>Random constructions</h4>}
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
     </section>}
     {(!project||project.id==='cosplay')&&<section id="cosplay" className="nonsense-sub nonsense-sub-wide cosplay-section">
      {!project&&<h4>Cosplay</h4>}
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
     </section>}
    </div>
   </article>}
  </div>
 </section>
}

const topics=interestGroups.flatMap(group=>group.items.filter(item=>item.to.startsWith('/about')))
const chapterUrl=(id:string)=>id==='bio'?'/about':'/about?section='+id

function AboutChapter({chapter,section}:{chapter:TocItem,section:string}){
 const {hash}=useLocation()
 const [lightbox,setLightbox]=useState<LightboxState|null>(null)
 const {id,sub}=chapter
 const current=topics.findIndex(item=>item.id===id)
 const next=current>=0?topics[current+1]:undefined
 useLayoutEffect(()=>{
  const reader=document.getElementById('main')
  reader?.scrollTo(0,0)
  reader?.querySelector('.about-toc [aria-current]')?.scrollIntoView({block:'nearest'})
  const target=id==='bio'&&hash==='#ai-alignment'?'ai-alignment':section
  if(target!=='ai-alignment'&&!section.startsWith('cosplay-'))return
  // Layout resets the reader on route changes. Apply deep links after that reset.
  const frame=requestAnimationFrame(()=>document.getElementById(target)?.scrollIntoView({block:'start'}))
  return ()=>cancelAnimationFrame(frame)
 },[section,hash,id])

 return <div className="about-page chapters">
  <aside className="about-toc-rail">
   <nav className="about-toc" aria-label={sub?'Interests':'Bio'}>
    {sub?interestGroups.map(({heading,items})=><section className="rail-group" key={heading}>
     {heading&&<strong>{heading}</strong>}
     <ul>{items.map(item=><li key={item.id}>
      <Link to={item.to} aria-current={id===item.id?'page':undefined}>{item.label}</Link>
     </li>)}</ul>
    </section>):<ul>
     {desktopChapters.filter(item=>!item.sub&&item.id!=='interests').map(item=>
      <li key={item.id}>
       <Link to={chapterUrl(item.id)} aria-current={id===item.id?'page':undefined}>{item.label}</Link>
      </li>
     )}
    </ul>}
   </nav>
  </aside>
  <div className="about-main">
   {!sub&&<div className="content-list-header">
    <h1>{chapter.label}</h1>
    {id==='work'&&<a className="cv-pill" href={cvUrl} target="_blank" rel="noreferrer"><FiFileText/> Full CV <FiArrowUpRight/></a>}
    {id==='bio'&&<Link className="chapter-research" to="/research">AI alignment research <FiArrowRight/></Link>}
   </div>}
   {id==='bio'&&<section id="bio" className="about-section">
    <BioJourney key={hash} initiallyExpanded={hash==='#ai-alignment'}/>
    <div className="chapter-links">
     <Link to={chapterUrl('work')}>Work <FiArrowRight/></Link>
     <Link to={chapterUrl('teaching')}>Teaching <FiArrowRight/></Link>
     <button type="button" onClick={openInterests}>Interests</button>
    </div>
   </section>}
   {sub&&<>
    <InterestsSection topic={id} onOpenLightbox={setLightbox}/>
    <div className="chapter-links">
     <button type="button" onClick={openInterests}>Interests</button>
     {next&&<Link to={chapterUrl(next.id)}>{next.label} <FiArrowRight/></Link>}
    </div>
   </>}
   {id==='work'&&<WorkRailSection compact/>}
   {id==='teaching'&&<TeachingRailSection compact/>}
  </div>
  <MediaLightbox state={lightbox} onClose={()=>setLightbox(null)}
   onChange={index=>setLightbox(prev=>prev?{...prev,index}:null)}/>
 </div>
}

export default function AboutStudies(){
 const {search}=useLocation()
 const params=new URLSearchParams(search)
 const section=params.get('section')||(params.get('part')==='5'?'books':'bio')
 const id=section==='interests'?'bio':desktopSection(section)
 const chapter=desktopChapters.find(item=>item.id===id)||tocItems.find(item=>item.id===id)||desktopChapters[0]
 return <AboutChapter key={section} chapter={chapter} section={section}/>
}
