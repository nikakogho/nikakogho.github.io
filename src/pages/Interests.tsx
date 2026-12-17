import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowUpRight,FiArrowRight,FiChevronDown,FiPlay} from 'react-icons/fi'
import {TbAtom2,TbBrain,TbFlask,TbMathFunction,TbLeaf,TbSettings,TbCpu,TbDna,TbHexagons,TbCircuitCell,TbRobot,TbRocket,TbWorld} from 'react-icons/tb'
import {readingList} from '../data/readingList'
import {bookCovers} from '../data/bookCovers'
import {cosplayEntries} from '../data/cosplays'
import './interests.css'

const presentAllBooks:CollageArt[] = readingList[0].titles
 .filter(b=>bookCovers[b.title])
 .map(({title,author})=>({src:bookCovers[title],alt:title+(author?' — '+author:'')}))
const pastSciFi:CollageArt[] = readingList.slice(1).flatMap(shelf=>shelf.titles)
 .filter(b=>b.scifi && bookCovers[b.title])
 .map(({title,author})=>({src:bookCovers[title],alt:title+(author?' — '+author:'')}))

function pickSciFiCovers():CollageShot[]{
 const upperSlots=[[57,29.5],[72.5,29],[88,30]]
 const flip=Math.random()<.5?1:-1
 const upper=presentAllBooks.map((art,i)=>{
  const [bx,by]=upperSlots[i]||[72.5,29]
  const sign=i%2===0?flip:-flip
  return {
   ...art,
   left:bx+(Math.random()*2.4-1.2),
   top:by+(Math.random()*2.2-1.1),
   angle:sign*(3.5+Math.random()*5.5),
   z:i+1
  }
 })
 const extraCount=Math.random()<.5?2:3
 const pastChosen=shuffle(pastSciFi).slice(0,extraCount)
 const lowerSlots=extraCount===2?[[64,75],[81,74.5]]:[[57,75],[72.5,74.5],[88,75.5]]
 const lower=pastChosen.map((art,i)=>{
  const [bx,by]=lowerSlots[i]
  const sign=i%2===0?-flip:flip
  return {
   ...art,
   left:bx+(Math.random()*2.4-1.2),
   top:by+(Math.random()*2.2-1.1),
   angle:sign*(4+Math.random()*6.5),
   z:upper.length+i+1
  }
 })
 return [...upper,...lower]
}

type Card={title:string,by:string,url:string,image:string}
const video='https://www.youtube.com/watch?v=UWJwksQClcM'
const treesVideo='https://www.youtube.com/watch?v=EU_obsIUCwc'
const urbexVideo='https://www.youtube.com/watch?v=C5FuL1tFehA'
const channel='https://www.youtube.com/@Playground_Of_Tomorrow/'
const cloudCover='https://drive.google.com/thumbnail?id=1az1BzbF2v3JRJIDW7bCgHGEONEuzxOJN&sz=w2000'
const better={title:'Better Futures',by:'Forethought',url:'https://www.forethought.org/research/introducing-better-futures',image:'/ink-study.webp'}
const culture={title:'The Culture',by:'Iain M. Banks',url:'https://www.hachettebookgroup.com/series/culture/',image:'/covers/culture-series-consider-phleba.jpeg'}
const alignment={title:'AI alignment',by:'Nexus',url:'/nexus/notes/horizon/ai/ai-alignment/ai-alignment',image:'/lattice.webp'}
const books='/about?part=5'
const sequences='https://www.lesswrong.com/rationality'
const groups=['https://www.facebook.com/groups/luciddreamingPLANIT/','https://www.facebook.com/groups/1061578314048618/']

type CollageArt={src:string,alt:string}
type CollageShot=CollageArt&{left:number,top:number,angle:number,z:number}
const battleArt:CollageArt[]=Array.from({length:6},(_,i)=>({
 src:'/wh40k/wh40k-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Warhammer 40K photograph '+(i+1)
}))
const urbexArt:CollageArt[]=Array.from({length:17},(_,i)=>({
 src:'/urbex/urbex-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Urban exploration photograph '+(i+1)
}))

function shuffle<T>(items:readonly T[]):T[]{
 const copy=[...items]
 for(let i=copy.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[copy[i],copy[j]]=[copy[j],copy[i]]
 }
 return copy
}
function pickCollage(pool:readonly CollageArt[],large=false):CollageShot[]{
 const count=large?(Math.random()<.45?2:3):(Math.random()<.5?3:4)
 const chosen=shuffle(pool).slice(0,count)
 const slots=count===2
  ?(Math.random()<.5?[[65,29],[79,71]]:[[79,28],[65,71]])
  :count===3
   ?(Math.random()<.5?[[63,25],[82,50],[64,75]]:[[81,25],[63,50],[81,75]])
   :[[63,25],[83,28],[64,73],[83,74]]
 const placed=shuffle(slots)
 const order=shuffle(chosen.map((_,i)=>i+1))
 const flip=Math.random()<.5?1:-1
 return chosen.map((art,i)=>{
  const [bx,by]=placed[i]
  const sign=i%2===0?flip:-flip
  return {
   ...art,
   left:bx+(Math.random()*3-1.5),
   top:by+(Math.random()*4-2),
   angle:sign*(4+Math.random()*7),
   z:order[i]
  }
 })
}

const nonsenseMain:Card[]=[
 {title:'Playground of Tomorrow',by:'YouTube',url:channel,image:'/aperture.webp'},
 {title:'Projects',by:'Builds & experiments',url:'/projects',image:cloudCover}
]

const cosplayArmCoords:Record<string,[number,number,string]>={
 hidan:[81,58,'#ffb7a3'],
 scorpion:[83,74,'#ffd166'],
 'skeleton-ninja':[80,89,'#c9d6e8']
}

function pickCosplayThumbs():Record<string,string>{
 const out:Record<string,string>={}
 for(const entry of cosplayEntries){
  const photos=entry.media.filter((m):m is {kind:'photo',src:string,alt:string}=>m.kind==='photo')
  out[entry.id]=photos.length>1?photos[Math.floor(Math.random()*photos.length)].src:entry.thumb
 }
 return out
}

const paths:Record<string,Card[]>={
 trans:[
  {title:'Story of My (Failed) Magnet Implants',by:'YouTube',url:video,image:'/hand.webp'},
  {title:'Using focus to grow trees',by:'YouTube',url:treesVideo,image:'https://i.ytimg.com/vi/EU_obsIUCwc/mqdefault.jpg'}
 ],
 worlds:[culture,
 {title:'Fun Theory',by:'Eliezer Yudkowsky',url:'https://www.lesswrong.com/posts/K4aGvLnHvYgX9pZHS/the-fun-theory-sequence',image:'/covers/fun-theory.png'},
 {title:'Deep Utopia',by:'Nick Bostrom',url:'https://nickbostrom.com/deep-utopia/',image:'/covers/deep-utopia.jpeg'},better],
 means:[alignment,better]
}

// Colors match graphHelper.tsx / nexus-graph.json; coords are [x%, y%] around each hub.
const hubCoords:Record<string,[number,number]>={
 Core:[68,24],
 Horizon:[69,72]
}
const subjects={
 Core:[
  ['Maths',TbMathFunction,'maths/maths','#f4f4f4',53,10],
  ['Physics',TbAtom2,'physics/physics','#ff1717',70,8],
  ['Chemistry',TbFlask,'chemistry/chemistry','#56d9d4',87,12],
  ['Biology',TbLeaf,'biology/biology','#20f318',89,28],
  ['Neuroscience',TbBrain,'neuroscience/neuroscience','#dc4eaa',74,40],
  ['Engineering',TbSettings,'engineering/engineering','#9aa3ad',54,37]
 ],
 Horizon:[
  ['AI',TbCpu,'ai/ai','#2b4bff',51,57],
  ['Bioengineering',TbDna,'bioengineering/bioengineering','#6c9c33',68,54],
  ['Nanotechnology',TbHexagons,'nanotech/nanotechnology','#ffd60a',87,56],
  ['Neurotech',TbCircuitCell,'neurotech/neurotech','#ad48d8',89,72],
  ['Space Tech',TbRocket,'space-tech/space-tech','#e95858',87,88],
  ['Environmental Engineering',TbWorld,'future/environmental-engineering/environmental-engineering','#7ea89a',65,90],
  ['Robotics',TbRobot,'robots/robotics','#f58a0b',52,75]
 ]
} as const

// Overlapping lobes around a dark core. Only the mist is distorted, never the text.
function Cloud({seed,compact=false}:{seed:number,compact?:boolean}){
 const noise=(i:number)=>Math.sin(seed*43+i*19.43)*.5+.5
 const count=compact?19:27
 const lobes=Array.from({length:count},(_,i)=>{
  const t=i*Math.PI*2/count
  const round=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.68)
  return <ellipse key={i} cx={200+round(Math.cos(t))*174} cy={80+round(Math.sin(t))*51}
   rx={22+noise(i)*31} ry={15+noise(i+12)*18}/>
 })
 return <svg className="nebula" aria-hidden="true" viewBox="0 0 400 160" preserveAspectRatio="none">
  <g className="vapour"><ellipse cx="200" cy="80" rx="194" ry="65"/>{lobes}</g>
  <g className="billows"><rect x="20" y="17" width="360" height="126" rx="46"/>{lobes}</g>
  {!compact&&Array.from({length:18},(_,i)=><circle className="spark" key={i} cx={noise(i+5)*420-10}
   cy={i%2?155+noise(i)*19:5-noise(i)*18} r={.6+noise(i+4)*1.5} style={{animationDelay:-i*.33+'s'}}/>)}
 </svg>
}

type SubLine={main:string,fibre:string,color:string,index:number}

function Branches({origin,topic,cosplayThumbs}:{origin:HTMLElement,topic:string,cosplayThumbs?:Record<string,string>}){
 const root=useRef<HTMLDivElement>(null)
 const [lines,setLines]=useState<string[][]>([])
 const [subLines,setSubLines]=useState<SubLine[]>([])
 const [seed]=useState(()=>Math.floor(Math.random()*500))
 useLayoutEffect(()=>{
  const box=root.current!
  function measure(){
   const rect=box.getBoundingClientRect()
   const bounds=origin.getClientRects()
   const start=bounds[bounds.length-1]
   const x=start.right-rect.left,y=start.bottom-rect.top-1
   const neighbours=Array.from(origin.closest('ul')!.querySelectorAll('.thread'))
   const selector=topic==='wiki'?'.wiki-hub':topic==='nonsense'?'.nonsense-main-node':'.portal'
   const ends=Array.from(box.querySelectorAll(selector))
   setLines(ends.map((card,i)=>{
    const b=card.getBoundingClientRect()
    const end=b.left-rect.left+(topic==='wiki'||topic==='nonsense'?14:24)
    const cy=b.top-rect.top+b.height/2
    const edges=neighbours.flatMap(a=>Array.from(a.getClientRects()))
     .filter(r=>r.bottom-rect.top>=Math.min(y,cy)-28&&r.top-rect.top<=Math.max(y,cy)+28)
    const edge=Math.max(...edges.map(r=>r.right-rect.left))
    const trunk=Math.min(end-42,Math.max(x+14,edge+12))
    const gap=end-trunk,dy=cy-y
    const wave=Math.sin(seed+i*3)*9+(dy>0?18:-18)
    // A bundle of fine fibres diverges and rejoins the luminous spine.
    return [0,-1,1].map(f=>{
     const midX=trunk+gap*.46+f*8,midY=y+dy*.51+wave
     const pull=Math.min(56,gap*.44)+f*7
     return 'M'+(x-6)+' '+y+
      ' C'+(x+12)+' '+(y+5+f*3)+' '+(trunk-23)+' '+(y-6-f*3)+' '+trunk+' '+y+
      ' C'+(trunk+pull)+' '+(y+10+f*10)+' '+(midX-pull*.75)+' '+(midY-dy*.23)+' '+midX+' '+midY+
      ' S'+(end-pull)+' '+(cy-wave*1.3+f*18)+' '+end+' '+cy
    })
   }))
   if(topic==='wiki'){
    const secondary:SubLine[]=[]
    let idx=0
    box.querySelectorAll('.wiki-group').forEach((group,gi)=>{
     const hub=group.querySelector('.wiki-hub')?.getBoundingClientRect()
     if(!hub)return
     const sx=hub.left-rect.left+hub.width/2,sy=hub.top-rect.top+hub.height/2
     group.querySelectorAll<HTMLElement>('.wiki-leaf').forEach((leaf,li)=>{
      const lb=leaf.getBoundingClientRect()
      const ex=lb.left-rect.left+lb.width/2,ey=lb.top-rect.top+lb.height/2
      const dx=ex-sx,dy=ey-sy,dist=Math.hypot(dx,dy)||1
      const nx=-dy/dist,ny=dx/dist
      const bow=(li%2?1:-1)*Math.min(24,dist*.14)+Math.sin(seed+gi*11+li*5)*6
      const c1x=sx+dx*.36+nx*bow,c1y=sy+dy*.36+ny*bow
      const c2x=sx+dx*.68-nx*bow*.65,c2y=sy+dy*.68-ny*bow*.65
      const main='M'+sx+' '+sy+' C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+ex+' '+ey
      const fibre='M'+sx+' '+sy+' C'+(c1x+nx*7)+' '+(c1y+ny*7)+' '+(c2x-nx*7)+' '+(c2y-ny*7)+' '+ex+' '+ey
      secondary.push({main,fibre,color:leaf.dataset.color||'#8bf5df',index:idx++})
     })
    })
    setSubLines(secondary)
   }else if(topic==='nonsense'){
    const secondary:SubLine[]=[]
    const hub=box.querySelector('.cosplay-hub')?.getBoundingClientRect()
    if(hub){
     const sx=hub.right-rect.left-12,sy=hub.top-rect.top+hub.height/2
     box.querySelectorAll<HTMLElement>('.cosplay-leaf').forEach((leaf,li)=>{
      const lb=leaf.getBoundingClientRect()
      const ex=lb.left-rect.left+12,ey=lb.top-rect.top+lb.height/2
      const dx=ex-sx,dy=ey-sy
      const bow=(li-1)*18+Math.sin(seed+li*7)*5
      const c1x=sx+dx*.42,c1y=sy+dy*.18+bow
      const c2x=sx+dx*.66,c2y=ey-dy*.14-bow*.5
      const main='M'+sx+' '+sy+' C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+ex+' '+ey
      const fibre='M'+sx+' '+sy+' C'+c1x+' '+(c1y+7)+' '+c2x+' '+(c2y-7)+' '+ex+' '+ey
      secondary.push({main,fibre,color:leaf.dataset.color||'#ffb7a3',index:li})
     })
    }
    setSubLines(secondary)
   }else{
    setSubLines([])
   }
  }
  const observer=new ResizeObserver(measure)
  observer.observe(box);observer.observe(origin.parentElement!)
  box.querySelectorAll('.portal,.wiki-hub,.wiki-leaf,.nonsense-main-node,.cosplay-leaf').forEach(card=>observer.observe(card))
  measure()
  return ()=>observer.disconnect()
 },[origin,seed,topic])
 return <div className={'branches '+topic} ref={root}>
  <svg className="filaments" aria-hidden="true">
   <defs><filter id="cloud-fringe" x="-30%" width="160%" y="-60%" height="220%">
    <feTurbulence type="fractalNoise" baseFrequency=".023" numOctaves="3" seed={seed} result="noise"/>
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="48" xChannelSelector="R" yChannelSelector="G"/>
    <feGaussianBlur stdDeviation="5"/>
   </filter></defs>
   {lines.map(([line,left,right],i)=><g className="main-tendril" key={'m'+i}>
    <path className="aura" d={line} pathLength="1"/>
    <path d={line} pathLength="1"/>
    <path className="fibre" d={left} pathLength="1"/><path className="fibre" d={right} pathLength="1"/>
    <path className="pulse" d={line} pathLength="1" style={{animationDelay:i*.22+'s'}}/>
   </g>)}
   {subLines.map(({main,fibre,color,index})=><g className="sub-tendril" key={'s'+index} style={{'--c':color,'--d':(.26+index*.035)+'s'} as CSSProperties}>
    <path className="aura" d={main} pathLength="1"/>
    <path className="spine" d={main} pathLength="1"/>
    <path className="fibre" d={fibre} pathLength="1"/>
    <path className="pulse" d={main} pathLength="1" style={{animationDelay:(.55+index*.18)+'s'}}/>
   </g>)}
  </svg>
  <div className="destinations">
   {topic==='wiki'&&<div className="wiki-tree">
    {Object.entries(subjects).map(([section,links],gi)=>{
     const [hx,hy]=hubCoords[section]
     return <div className="wiki-group" key={section}>
      <Link className="portal wiki-hub" style={{left:hx+'%',top:hy+'%','--i':gi} as CSSProperties} to={'/nexus/notes/-nexus#'+section.toLowerCase()}>
       <Cloud seed={seed+gi*13} compact/>
       <strong>{section}</strong>
       <FiArrowRight/>
      </Link>
      {links.map(([title,Icon,path,color,lx,ly],li)=>
       <Link className="portal wiki-leaf" key={path} data-color={color}
        style={{left:lx+'%',top:ly+'%','--c':color,'--i':gi*6+li+2} as CSSProperties}
        to={'/nexus/notes/'+section.toLowerCase()+'/'+path}>
        <Cloud seed={seed+gi*31+li*7+3} compact/>
        <Icon aria-hidden="true"/>
        <span>{title}</span>
       </Link>
      )}
     </div>
    })}
   </div>}
   {topic==='nonsense'&&<div className="nonsense-tree">
    {nonsenseMain.map(({title,url,image,by},i)=>{
     const external=url.startsWith('https')
     const content=<><Cloud seed={seed+i}/><img src={image} alt=""/><span><strong>{title}</strong><small>{by}</small></span>{external?<FiArrowUpRight/>:<FiArrowRight/>}</>
     const style={left:(i===0?62:64)+'%',top:(i===0?18:40)+'%','--i':i} as CSSProperties
     return external
      ?<a className="portal nonsense-main-node nonsense-card" style={style} key={url} href={url} target="_blank" rel="noreferrer">{content}</a>
      :<Link className="portal nonsense-main-node nonsense-card" style={style} key={url} to={url}>{content}</Link>
    })}
    <Link className="portal nonsense-main-node cosplay-hub" style={{left:'55%',top:'73%','--i':2} as CSSProperties} to="/about?section=cosplay">
     <Cloud seed={seed+17} compact/>
     <strong>Cosplay</strong>
     <FiArrowRight/>
    </Link>
    {cosplayEntries.map((entry,li)=>{
     const [lx,ly,color]=cosplayArmCoords[entry.id]||[80,74,'#ffb7a3']
     const thumb=cosplayThumbs?.[entry.id]||entry.thumb
     const style={left:lx+'%',top:ly+'%','--c':color,'--i':li+3} as CSSProperties
     const inner=<><Cloud seed={seed+31+li*9} compact/><img src={thumb} alt={entry.title}/><span><strong>{entry.title}</strong><small>{entry.subtitle}</small></span>{entry.href?<FiArrowUpRight/>:<FiArrowRight/>}</>
     return entry.href
      ?<a key={entry.id} className="portal cosplay-leaf" data-color={color} style={style} href={entry.href} target="_blank" rel="noreferrer">{inner}</a>
      :<Link key={entry.id} className="portal cosplay-leaf" data-color={color} style={style} to={'/about?section=cosplay-'+entry.id}>{inner}</Link>
    })}
   </div>}
   {paths[topic]?.map(({title,url,image,by},i)=>{
    const external=url.startsWith('https')
    const content=<><Cloud seed={seed+i}/><img src={image} alt="" decoding="async"/><span><strong>{title}</strong><small>{by}</small></span>{topic==='trans'?<FiPlay/>:external?<FiArrowUpRight/>:<FiArrowRight/>}</>
    const style={'--i':i} as CSSProperties
    return external?<a className="portal" style={style} key={url} href={url} target="_blank" rel="noreferrer">{content}</a>:
     <Link className="portal" style={style} key={url} to={url}>{content}</Link>
   })}
  </div>
 </div>
}

function TouchDrawer({topic}:{topic:string}){
 if(topic==='nonsense'){
  return <div className="touch-drawer" role="region" aria-label="Nonsense projects">
   <div className="touch-cards">
    {nonsenseMain.map(({title,url,image,by})=>{
     const external=url.startsWith('https')
     const body=<><img src={image} alt="" loading="lazy"/><span><strong>{title}</strong><small>{by}</small></span>{external?<FiArrowUpRight/>:<FiArrowRight/>}</>
     return external
      ?<a className="touch-card" key={url} href={url} target="_blank" rel="noreferrer">{body}</a>
      :<Link className="touch-card" key={url} to={url}>{body}</Link>
    })}
   </div>
   <span className="touch-sublabel">Cosplay</span>
   <div className="touch-cards">
    {cosplayEntries.map(entry=>{
     const body=<><img src={entry.thumb} alt={entry.title} loading="lazy"/><span><strong>{entry.title}</strong><small>{entry.subtitle}</small></span>{entry.href?<FiArrowUpRight/>:<FiArrowRight/>}</>
     return entry.href
      ?<a className="touch-card" key={entry.id} href={entry.href} target="_blank" rel="noreferrer">{body}</a>
      :<Link className="touch-card" key={entry.id} to={'/about?section=cosplay-'+entry.id}>{body}</Link>
    })}
   </div>
  </div>
 }
 if(paths[topic]){
  return <div className="touch-drawer" role="region" aria-label="Related destinations">
   <div className="touch-cards">
    {paths[topic].map(({title,url,image,by})=>{
     const external=url.startsWith('https')
     const body=<><img src={image} alt="" loading="lazy"/><span><strong>{title}</strong><small>{by}</small></span>{topic==='trans'?<FiPlay/>:external?<FiArrowUpRight/>:<FiArrowRight/>}</>
     return external
      ?<a className="touch-card" key={url} href={url} target="_blank" rel="noreferrer">{body}</a>
      :<Link className="touch-card" key={url} to={url}>{body}</Link>
    })}
   </div>
  </div>
 }
 if(topic==='wiki'){
  return <div className="touch-drawer" role="region" aria-label="Nexus domains">
   <div className="touch-wiki">
    {Object.entries(subjects).map(([section,links])=>(
     <div key={section} className="touch-wiki-group">
      <Link className="touch-wiki-hub" to={'/nexus/notes/-nexus#'+section.toLowerCase()}>{section} <FiArrowRight/></Link>
      <div className="touch-wiki-chips">
       {links.map(([title,Icon,path,color])=>(
        <Link key={path} className="touch-wiki-chip" style={{'--c':color} as CSSProperties} to={'/nexus/notes/'+section.toLowerCase()+'/'+path}>
         <Icon aria-hidden="true"/><span>{title}</span>
        </Link>
       ))}
      </div>
     </div>
    ))}
   </div>
  </div>
 }
 if(topic==='dream'){
  return <div className="touch-drawer" role="region" aria-label="Lucid dreaming">
   <img className="touch-dream-img" src="/dream-underwater.webp" alt="Lucid dreaming illustration" loading="lazy"/>
   <div className="touch-links">
    <a className="touch-pill" href={groups[0]} target="_blank" rel="noreferrer">Lucid Dreaming PLANIT <FiArrowUpRight/></a>
    <a className="touch-pill" href={groups[1]} target="_blank" rel="noreferrer">Lucid Dreaming group <FiArrowUpRight/></a>
   </div>
  </div>
 }
 if(topic==='battle'||topic==='urbex'){
  const pool=topic==='battle'?battleArt:urbexArt.slice(0,8)
  const href=topic==='battle'?'https://warhammer40000.com/':urbexVideo
  const cta=topic==='battle'?'Open Warhammer 40K':'Watch climb video'
  return <div className="touch-drawer" role="region" aria-label={topic==='battle'?'Warhammer 40K':'Urbex'}>
   <div className="touch-strip">
    {pool.map(art=><img key={art.src} src={art.src} alt={art.alt} loading="lazy"/>)}
   </div>
   <div className="touch-links">
    <a className="touch-pill" href={href} target="_blank" rel="noreferrer">{cta} <FiArrowUpRight/></a>
   </div>
  </div>
 }
 if(topic==='sci'){
  return <div className="touch-drawer" role="region" aria-label="Sci-fi books">
   <span className="touch-sublabel">Reading now</span>
   <div className="touch-covers">
    {presentAllBooks.map(art=><img key={art.src} src={art.src} alt={art.alt} loading="lazy"/>)}
   </div>
   <span className="touch-sublabel">Past sci-fi</span>
   <div className="touch-covers">
    {pastSciFi.map(art=><img key={art.src} src={art.src} alt={art.alt} loading="lazy" decoding="async"/>)}
   </div>
   <div className="touch-links">
    <Link className="touch-pill" to={books}>Open my bookshelf <FiArrowRight/></Link>
   </div>
  </div>
 }
 return null
}

export default function Interests(){
 const [active,setActive]=useState<{topic:string,origin:HTMLElement}|null>(null)
 const [touchTopic,setTouchTopic]=useState<string|null>(null)
 const [touchMode,setTouchMode]=useState(()=>
  typeof window!=='undefined' && window.matchMedia('(hover: none), (max-width: 760px)').matches
 )
 const [collage,setCollage]=useState<{id:number,topic:string,shots:CollageShot[]}>(()=>({id:0,topic:'battle',shots:pickCollage(battleArt,true)}))
 const [sciRoll,setSciRoll]=useState<{id:number,shots:CollageShot[]}>(()=>({id:0,shots:pickSciFiCovers()}))
 const [cosplayThumbs,setCosplayThumbs]=useState<Record<string,string>>(()=>pickCosplayThumbs())
 const root=useRef<HTMLDivElement>(null)
 const timer=useRef<number|undefined>(undefined)
 const pending=useRef<number|undefined>(undefined)
 const lastPointer=useRef<string>('mouse')
 const clear=()=>{window.clearTimeout(timer.current);window.clearTimeout(pending.current)}
 const close=()=>{clear();setActive(null)}

 useEffect(()=>{
  const mq=window.matchMedia('(hover: none), (max-width: 760px)')
  const update=()=>setTouchMode(mq.matches)
  update()
  mq.addEventListener('change',update)
  return ()=>mq.removeEventListener('change',update)
 },[])

 useLayoutEffect(()=>{
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){close();setTouchTopic(null)}}
  const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))close()}
  document.addEventListener('keydown',escape)
  document.addEventListener('pointerdown',outside)
  return ()=>{clear();document.removeEventListener('keydown',escape);document.removeEventListener('pointerdown',outside)}
 },[])
 const topic=active?.topic
 // Allow diagonal travel across neighbouring links. Only switch branches
 // after the pointer settles on a different phrase.
 useLayoutEffect(()=>{
  if(!active||touchMode)return
  const move=(e:PointerEvent)=>{
   const el=root.current!
   if(el.contains(e.target as Node))return
   const menu=el.querySelector('.destinations')?.getBoundingClientRect()
   if(!menu)return
   const from=active.origin.getBoundingClientRect()
   if(e.clientX>from.left&&e.clientX<menu.right&&e.clientY>Math.min(menu.top,from.top)-25&&e.clientY<Math.max(menu.bottom,from.bottom)+25){
    clear()
   }else close()
  }
  document.addEventListener('pointermove',move)
  return ()=>document.removeEventListener('pointermove',move)
 },[active,touchMode])

 function interest(id:string|null,url:string,label:ReactNode){
  const show=(e:{currentTarget:HTMLElement},refresh=false)=>{
   if(touchMode)return
   clear()
   if(!id){setActive(null);return}
   if((id==='battle'||id==='urbex')&&(refresh||topic!==id)){
    setCollage(prev=>({id:prev.id+1,topic:id,shots:pickCollage(id==='battle'?battleArt:urbexArt,id==='battle')}))
   }
   if(id==='nonsense'&&(refresh||topic!==id)){
    setCosplayThumbs(pickCosplayThumbs())
   }
   setActive({topic:id,origin:e.currentTarget})
  }
  const isOpen=touchMode?touchTopic===id:topic===id
  const props={
   className:'thread'+(id&&isOpen?' lit':''),
   'aria-expanded':(touchMode&&id)?isOpen:undefined,
   onPointerDown:(e:React.PointerEvent)=>{lastPointer.current=e.pointerType},
   onMouseEnter:(e:{currentTarget:HTMLElement})=>{
    if(touchMode||lastPointer.current==='touch')return
    const origin=e.currentTarget
    clear()
    if(!id){if(active)pending.current=window.setTimeout(close,155);return}
    if(active&&active.topic!==id)pending.current=window.setTimeout(()=>show({currentTarget:origin},true),155)
    else show(e,true)
   },
   onMouseLeave:()=>window.clearTimeout(pending.current),
   onFocus:(e:{currentTarget:HTMLElement})=>{if(!touchMode)show(e)},
   onClick:(e:React.MouseEvent<HTMLElement>)=>{
    if(id&&(touchMode||lastPointer.current==='touch')){
     e.preventDefault()
     setActive(null)
     setTouchTopic(prev=>prev===id?null:id)
     return
    }
    show(e)
   }
  }
  const inner=<>{label}{touchMode&&id&&<FiChevronDown className={'touch-caret'+(isOpen?' open':'')} aria-hidden="true"/>}</>
  return url.startsWith('https')?<a href={url} target="_blank" rel="noreferrer" {...props}>{inner}</a>:<Link to={url} {...props}>{inner}</Link>
 }
 function openSci(origin:HTMLElement,refresh=false){
  if(touchMode)return
  clear()
  if(refresh||topic!=='sci')setSciRoll(prev=>({id:prev.id+1,shots:pickSciFiCovers()}))
  setActive({topic:'sci',origin})
 }
 function sciFiLink(){
  const isOpen=touchMode?touchTopic==='sci':topic==='sci'
  const props={
   className:'thread'+(isOpen?' lit':''),
   'aria-expanded':touchMode?isOpen:undefined,
   onPointerDown:(e:React.PointerEvent)=>{lastPointer.current=e.pointerType},
   onMouseEnter:(e:{currentTarget:HTMLElement})=>{
    if(touchMode||lastPointer.current==='touch')return
    const origin=e.currentTarget
    clear()
    if(active&&active.topic!=='sci')pending.current=window.setTimeout(()=>openSci(origin,true),155)
    else openSci(origin,true)
   },
   onMouseLeave:()=>window.clearTimeout(pending.current),
   onFocus:(e:{currentTarget:HTMLElement})=>{if(!touchMode)openSci(e.currentTarget,false)},
   onClick:(e:React.MouseEvent<HTMLElement>)=>{
    if(touchMode||lastPointer.current==='touch'){
     e.preventDefault()
     setActive(null)
     setTouchTopic(prev=>prev==='sci'?null:'sci')
    }
   }
  }
  return <Link to={books} {...props}>Reading sci-fi{touchMode&&<FiChevronDown className={'touch-caret'+(isOpen?' open':'')} aria-hidden="true"/>}</Link>
 }
 return <div ref={root} className="interests" onMouseEnter={clear}
  onMouseLeave={()=>{if(!touchMode){clear();timer.current=window.setTimeout(close,550)}}}
  onKeyDown={e=>{
   if(e.key!=='Tab'||!active)return
   const first=root.current?.querySelector<HTMLElement>('.destinations a')
   if(!first)return
   if(!e.shiftKey&&e.target===active.origin){e.preventDefault();first.focus()}
   else if(e.shiftKey&&e.target===first){e.preventDefault();active.origin.focus()}
   else if(!e.shiftKey){
    const cards=root.current!.querySelectorAll('.destinations a')
    const links=Array.from(root.current!.querySelectorAll<HTMLElement>('.thread'))
    const next=links[links.indexOf(active.origin)+1]
    if(e.target===cards[cards.length-1]&&next){e.preventDefault();next.focus()}
   }
  }}
  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}}>
  <p className="interests-heading">Some of my interests are <span className="interests-cue">{touchMode?'(tap to explore)':'(hover to explore)'}</span></p>
  <ul>
   <li>
    {interest('trans',video,'Transhumanism')}
    {touchMode&&touchTopic==='trans'&&<TouchDrawer topic="trans"/>}
   </li>
   <li>
    {interest('worlds',culture.url,'Post-scarcity utopias')} and {interest('means',alignment.url,'how to make them more likely')}
    {touchMode&&(touchTopic==='worlds'||touchTopic==='means')&&<TouchDrawer topic={touchTopic}/>}
   </li>
   <li>
    {interest('dream',groups[0],'Lucid')} {interest('dream',groups[1],'dreaming')}
    {touchMode&&touchTopic==='dream'&&<TouchDrawer topic="dream"/>}
   </li>
   <li>
    {interest('battle','https://warhammer40000.com/','Warhammer 40K')}
    {touchMode&&touchTopic==='battle'&&<TouchDrawer topic="battle"/>}
   </li>
   <li>
    {interest('wiki','/nexus','Building a personal wiki / second brain')}
    {touchMode&&touchTopic==='wiki'&&<TouchDrawer topic="wiki"/>}
   </li>
   <li>
    {sciFiLink()}
    {touchMode&&touchTopic==='sci'&&<TouchDrawer topic="sci"/>}
   </li>
   <li>{interest(null,'/about?section=reading','Reading blogs & essays')}</li>
   <li>{interest(null,sequences,'Rationality stuff')}</li>
   <li>
    {interest('nonsense','/projects','Nonsense projects')}
    {touchMode&&touchTopic==='nonsense'&&<TouchDrawer topic="nonsense"/>}
   </li>
   <li>
    {interest('urbex',urbexVideo,'Urbex')}
    {touchMode&&touchTopic==='urbex'&&<TouchDrawer topic="urbex"/>}
   </li>
   <li>{interest(null,'/about?section=interests','More')}</li>
  </ul>
  {!touchMode&&active&&<div className={'vision '+topic} onMouseEnter={clear}>
   {topic==='dream'?
    <img className="reverie" src="/dream-underwater.webp" alt="Beneath a sleeping woman, her dreaming self floats in a luminous underwater world."/>:
    topic==='battle'||topic==='urbex'?
    <div className="battle-collage" key={collage.id}>
     {collage.shots.map((shot,i)=>
      <figure className="battle-card" key={shot.src} style={{left:shot.left+'%',top:shot.top+'%',zIndex:shot.z,'--angle':shot.angle.toFixed(1)+'deg','--start':(shot.angle*1.45).toFixed(1)+'deg','--i':i} as CSSProperties}>
       <img src={shot.src} alt={shot.alt} decoding="async"/>
      </figure>)}
    </div>:
    topic==='sci'?
    <div className="scifi-scatter" key={sciRoll.id}>
     <span className="scifi-tier-label now">Reading now</span>
     <span className="scifi-tier-label past">Past</span>
     {sciRoll.shots.map((shot,i)=>
      <figure className="scifi-cover" key={shot.src}
       style={{left:shot.left+'%',top:shot.top+'%',zIndex:shot.z,'--angle':shot.angle.toFixed(1)+'deg','--start':(shot.angle*1.45).toFixed(1)+'deg','--i':i} as CSSProperties}>
       <img src={shot.src} alt={shot.alt} decoding="async"/>
      </figure>
     )}
    </div>:
    <Branches key={topic} {...active} cosplayThumbs={cosplayThumbs}/>}
  </div>}
 </div>
}
