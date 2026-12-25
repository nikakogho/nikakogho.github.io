import {useState,type CSSProperties} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowRight,FiBookOpen,FiHeadphones,FiPlay,FiFileText,FiFeather,FiGlobe,FiTool,FiActivity,FiCamera} from 'react-icons/fi'
import {interestGroups,neuroTitle} from '../data/chapters'
import {cut,indexDesign} from './variant'
import {FiArrowUpRight,FiChevronLeft,FiChevronRight} from 'react-icons/fi'
import {playgroundVideos,podcastsList} from '../data/media'
import {readingList} from '../data/readingList'
import {bookCovers} from '../data/bookCovers'
import {circles,circleColumns,useProjectPhotos,subjects,writing,projects,works,videos,reading,podcasts,published} from './circleData'

const symbols:Record<string,typeof FiGlobe>={
 experiments:FiActivity,constructions:FiTool,cosplay:FiCamera,wiki:FiGlobe,
 research:FiFileText,blog:FiFeather,reading:FiBookOpen,podcasts:FiHeadphones,videos:FiPlay
}

function Elsewhere(){
 return <aside className="elsewhere">
  {interestGroups.slice(1).map(({heading,items})=><section key={heading}>
   {heading&&<h2>{heading}</h2>}
   {items.map(({to,id,label})=>{
    const Icon=symbols[id]
    return <Link to={to} key={id}><Icon/>{label}<FiArrowRight/></Link>
   })}
  </section>)}
 </aside>
}

function ClassicCatalog(){
 const [selected,setSelected]=useState(0)
 const active=subjects[selected]
 const finalist=cut===5
 return <nav aria-label="Interests" className={finalist?'catalog focus-index focus'+cut:'catalog catalog'+cut}>
  <h1>Interests</h1>
  {(finalist||cut===2||cut===4)&&<Link className="feature" tabIndex={-1} to={active.to}>
   <img key={active.id} alt="" src={active.image}/>
   <div><strong>{active.id==='neurotech'?neuroTitle:active.label} <FiArrowRight/></strong><p>{active.text}</p></div>
  </Link>}
  <div className="catalog-topics">
   {subjects.map(({to,id,label,image},i)=>
    <Link to={to} key={id} onMouseEnter={()=>setSelected(i)} onFocus={()=>setSelected(i)}
     data-selected={selected===i} data-topic={id}>
     {cut!==2&&<img src={image} alt=""/>}
     <span>{label} <FiArrowRight/></span>

    </Link>
   )}
  </div>
  <Elsewhere/>
 </nav>
}

const films=[playgroundVideos[2],playgroundVideos[0]]
const books=readingList[0].titles
type Destination=typeof reading

function Route({item}:{item:Destination}){
 const Icon=symbols[item.id]
 return <Link className="directory-link" to={item.to}><Icon/>{item.label}<FiArrowRight/></Link>
}

function Covers(){
 return <div className="book-stack">{books.map(({title})=><img key={title} src={bookCovers[title]} alt={title}/>)}</div>
}

function Waveform(){
 return <svg viewBox="0 0 165 60" className="waveform" aria-hidden="true">
  {Array.from({length:42},(_,i)=>{
   const amp=3+Math.abs(Math.sin(i*.37)*Math.cos(i*.71))*24
   return <path key={i} d={'M'+(i*4+1)+' '+(30-amp)+'v'+(amp*2)} stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  })}
 </svg>
}

function Sources(){
 return <div className="source-pair">
  <Link to={reading.to}><Covers/><div><strong>{reading.label} <FiArrowRight/></strong><small>My bookshelf · Blogs &amp; essays</small></div></Link>
  <Link to={podcasts.to}><Waveform/><div><strong>{podcasts.label} <FiArrowRight/></strong>
   <small>{podcastsList.slice(0,3).map(p=>p.name).join(' · ')}</small></div></Link>
 </div>
}

function FilmLinks(){
 return <div className="made-videos">
  <Link to={videos.to}>{videos.label} <FiArrowRight/></Link>
  <div>{films.map(({id,title,url,poster,thumb})=>
   <a key={id} href={url} target="_blank" rel="noreferrer">
    <div><img src={poster??thumb} alt=""/><FiPlay/></div>
    <span>{title} <FiArrowUpRight/></span>
   </a>)}</div>
 </div>
}

function Directory(){
 const [active,setActive]=useState(circles[0])
 const photos=useProjectPhotos()
 function column(items:typeof circles){
  return <div className="catalog-topics">
   {items.map(item=>
    <Link to={item.to} key={item.id} onMouseEnter={()=>setActive(item)} onFocus={()=>setActive(item)}
     data-topic={item.id} data-selected={active.id===item.id}>
     <img src={photos[item.id]??item.image} alt=""/><span>{item.label}</span>
    </Link>
   )}
  </div>
 }
 return <nav aria-label="Interests" className="catalog focus-index focus3 directory orbit-index">
  <h1>Interests</h1>
  {column(circleColumns[0])}
  {column(circleColumns[1])}
  <Link className="feature" to={active.to} data-topic={active.id}>
   <img key={active.id} alt="" src={photos[active.id]??active.image}/>
   <div><strong>{active.id==='neurotech'?neuroTitle:active.label} <FiArrowRight/></strong><p>{active.text}</p></div>
  </Link>
  <div className="directory-shelves">
   <div className="published">
    {published.map(item=><Route item={item} key={item.id}/>)}
   </div>
   <Sources/>
  </div>
 </nav>
}

function Screening(){
 const [selected,setSelected]=useState(1)
 const active=subjects[selected]
 const advance=(delta:number)=>setSelected(i=>(i+delta+subjects.length)%subjects.length)
 return <nav aria-label="Interests" className="catalog directory screening">
  <header>
   <h1>Interests</h1>
   <div>
    <button aria-label="Previous" onClick={()=>advance(-1)}><FiChevronLeft/></button>
    <button aria-label="Next" onClick={()=>advance(1)}><FiChevronRight/></button>
   </div>
  </header>
  <section className="screen-strip" onKeyDown={e=>{
    if(e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const n=(selected+(e.key==='ArrowLeft'?-1:1)+subjects.length)%subjects.length
    e.currentTarget.querySelectorAll('a')[n].focus()
  }}>
   {subjects.map(({id,label,to,image},i)=>
    <Link key={id} to={to} data-active={i===selected} style={{'--photo':'url('+image+')'} as CSSProperties} onMouseEnter={()=>setSelected(i)} onFocus={()=>setSelected(i)}>
     <img alt="" src={image}/><span>{label}</span>
    </Link>
   )}
  </section>
  <Link className="screen-caption" to={active.to}><strong>{active.label} <FiArrowRight/></strong><p>{active.text}</p></Link>
  <div className="screen-bottom">
   <section className="made"><h2>Things I have made</h2>
    <div className="made-links">
     {[...writing.items,...works].map(item=><Route key={item.id} item={item}/>)}
    </div>
    <FilmLinks/>
   </section>
   <Sources/>
  </div>
 </nav>
}

function LibraryIndex(){
 return <nav aria-label="Interests" className="catalog directory library-index">
  <div className="personal-shelf">
   <h1>Interests</h1>
   <div>{subjects.map(({id,label,to,image})=>
    <Link to={to} key={id}><img src={image} alt=""/><span>{label} <FiArrowRight/></span></Link>
   )}</div>
  </div>
  <div className="studio">
   <section>
    <h2>{writing.heading}</h2>
    {writing.items.map(item=><Route key={item.id} item={item}/>)}
   </section>
   <section>
    <h2>{projects.heading}</h2>
    {works.map(item=><Route key={item.id} item={item}/>)}
   </section>
   <FilmLinks/>
  </div>
  <aside className="listening">
   <Link to={reading.to}>
    <strong>{reading.label} <FiArrowRight/></strong>
    <Covers/>
    <span>My bookshelf · Blogs &amp; essays</span>
   </Link>
   <section>
    <Link to={podcasts.to}><strong>{podcasts.label} <FiArrowRight/></strong></Link>
    <Waveform/>
    {podcastsList.map(({name,url})=><a key={url} href={url} target="_blank" rel="noreferrer">{name} <FiArrowUpRight/></a>)}
   </section>
  </aside>
 </nav>
}

export default function Catalog(){
 if(cut!==3)return <ClassicCatalog/>
 if(indexDesign===2)return <Screening/>
 if(indexDesign===3)return <LibraryIndex/>
 return <Directory/>
}
