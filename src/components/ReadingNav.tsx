import {Fragment,useEffect,useState,useLayoutEffect,useRef} from 'react'
import {FiMenu,FiX,FiFolder,FiUser,FiChevronDown} from 'react-icons/fi'
import {interestGroups,desktopChapters,desktopSection} from '../data/chapters'
import {circleColumns,published,reading,podcasts,useProjectPhotos} from '../studies/circleData'
import {cut,variant} from '../studies/variant'
import {Link, NavLink, useLocation, useNavigate} from 'react-router-dom'

import {cvUrl} from '../data/profileLinks'
import {useDesktop} from '../utils/useDesktop'
import {FiArrowUpRight} from 'react-icons/fi'

function Ouroboros(){
 return <svg className="ouroboros" width="34" height="34" viewBox="0 0 48 48" aria-hidden="true">
  {/* Coiled serpent body tapering clockwise into its own jaws at top */}
  <path
   fill="currentColor"
   d="M 30.6 7.0 C 41.2 10.6 45.2 22.8 40.1 33.1 C 35.0 43.2 22.3 46.2 12.7 40.3 C 4.2 35.1 2.1 23.1 7.4 14.3 C 10.3 9.5 14.7 8.4 19.2 10.0 L 18.6 11.4 C 15.0 10.7 12.2 12.6 10.5 16.0 C 7.0 23.0 9.0 31.8 15.5 35.6 C 22.6 39.8 31.8 37.2 35.2 29.7 C 38.4 22.5 35.4 14.4 28.2 12.7 Z"
  />
  {/* Serpent head with crest and open jaws gripping the tail tip */}
  <path
   fill="currentColor"
   d="M 30.8 7.0 L 32.0 4.3 C 29.5 4.8 27.6 4.7 25.4 4.8 C 22.2 5.0 19.7 6.3 17.5 8.2 C 19.6 8.9 21.5 9.3 23.3 9.7 L 23.0 11.1 C 21.1 11.2 19.5 11.4 17.8 12.1 C 20.1 13.4 23.6 13.7 28.3 12.8 Z"
  />
  {/* Eye cutout */}
  <circle cx="24.6" cy="7.4" r="1.25" fill="var(--bg,#131419)"/>
  {/* Subtle engraved dorsal line along the coil */}
  <path
   fill="none"
   stroke="var(--bg,#131419)"
   strokeWidth="1.05"
   strokeLinecap="round"
   strokeDasharray="2.2 3.2"
   opacity=".45"
   d="M 33.2 11.6 C 40.0 16.8 41.2 27.2 35.2 34.4 C 29.2 41.4 18.6 41.8 12.2 35.4 C 6.8 30.0 6.2 21.0 10.2 14.8"
  />
 </svg>
}

function CircleMenu({active,close}:{active:string,close:()=>void}){
 const photos=useProjectPhotos()
 return <div className="circle-menu" id="topic-options">
  {circleColumns.map(column=><div key={column[0].id}>
   {column.map(({id,label,to,image})=>
    <Link key={id} to={to} data-chapter={id} onClick={close} aria-current={active===id?'page':undefined}>
     <img src={photos[id]??image} alt=""/>{label}
    </Link>)}
  </div>)}
  <footer>{[published,[reading,podcasts]].map(group=><div key={group[0].id}>
   {group.map(({id,label,to})=><Link key={id} to={to} data-chapter={id} onClick={close}
    aria-current={active===id?'page':undefined}>{label}</Link>)}
  </div>)}</footer>
 </div>
}

function ChapterMenu({current}:{current:boolean}){
 const [open,setOpen]=useState(false)
 const root=useRef<HTMLDivElement>(null)
 const {pathname,search}=useLocation()
 const navigate=useNavigate()
 const active=desktopSection(new URLSearchParams(search).get('section')||'')
 useEffect(()=>{
  if(pathname==='/about'&&active==='interests'){
   navigate('/about',{replace:true})
   setOpen(true)
   root.current?.querySelector('button')?.focus({preventScroll:true})
  }
 },[pathname,active,navigate])
 useEffect(()=>{
  if(!open)return
  function outside(e:PointerEvent){
   if(!root.current?.contains(e.target as Node))setOpen(false)
  }
  document.addEventListener('pointerdown',outside)
  return ()=>document.removeEventListener('pointerdown',outside)
 },[open])
 return <div className="chapter-menu" ref={root}
   onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}
   onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);root.current?.querySelector('button')?.focus()}}}>
  <button id="interests-toggle" type="button" aria-current={current?'location':undefined} aria-expanded={open}
   aria-controls={open?'topic-options':undefined} onClick={()=>setOpen(value=>!value)}>Interests<FiChevronDown aria-hidden="true"/></button>
  {open&&cut===3&&<CircleMenu active={pathname==='/about'?active:pathname.slice(1)} close={()=>setOpen(false)}/>}
  {open&&cut!==3&&<div className="chapter-options" id="topic-options">
   {interestGroups.map(({heading,items},i)=><div key={heading}>
    {i>0&&heading&&<strong>{heading}</strong>}
    {items.map(({id,label,to})=>
     <Link key={id} data-chapter={id} to={to} onClick={()=>setOpen(false)}
       aria-current={(pathname==='/about'&&id===active)||pathname===to?'page':undefined}>{label}</Link>)}
   </div>)}
  </div>}
 </div>
}

export default function ReadingNav({menu,showBackdrop=true}:{menu:string[][],showBackdrop?:boolean}){
 const {pathname,search}=useLocation()
 const desktop=useDesktop()
 const params=new URLSearchParams(search)
 const section=params.get('section')||(params.get('part')==='5'?'reading':'')
 const exploring=pathname==='/about'&&(section.startsWith('cosplay')||section==='books'||section==='content'||desktopChapters.some(item=>item.id===section&&item.sub))
 const links=menu.map(item=>item[1]==='/about'?['Bio','/about']:item)
 const [showLinks,setShowLinks]=useState(false)
 const siteNav=useRef<HTMLElement>(null)
 useEffect(()=>setShowLinks(false),[pathname,search,desktop])
 useEffect(()=>{
  if(!showLinks)return
  function dismiss(event:PointerEvent){
   if(!siteNav.current?.contains(event.target as Node))setShowLinks(false)
  }
  document.addEventListener('pointerdown',dismiss)
  return ()=>document.removeEventListener('pointerdown',dismiss)
 },[showLinks])
 const LinkGroup=desktop?Fragment:'div'
 const progress=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
  const el=document.getElementById('main')!
  const update=()=>{
    const max=el.scrollHeight-el.clientHeight
    const fraction=max>0?el.scrollTop/max:0
    progress.current!.style.transform='scaleX('+fraction+')'
    el.parentElement!.style.setProperty('--read',String(fraction))
  }
  el.addEventListener('scroll',update)
  update()
  return ()=>el.removeEventListener('scroll',update)
 },[pathname,search])
 return <>
 {showBackdrop&&<div className={pathname.startsWith('/nexus') ? 'nexus-wash' : 'plate'} aria-hidden="true"/>}
 <header className="journal">
  <Link to="/" className="signature"><Ouroboros/>Nika Koghuashvili</Link>
  {!desktop&&<ChapterMenu current={exploring}/>}
  <nav ref={siteNav} aria-label="Site" data-open={showLinks}
   onKeyDown={e=>{if(e.key==='Escape'){setShowLinks(false);siteNav.current?.querySelector('button')?.focus()}}}
   onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setShowLinks(false)}}>
   {!desktop&&<button className="site-toggle" aria-label="Menu" aria-expanded={showLinks} onClick={()=>setShowLinks(!showLinks)}>{showLinks?<FiX/>:<FiMenu/>}</button>}
   {(desktop||showLinks)&&<LinkGroup {...(desktop?{}:{className:"site-options"})}>
   {!desktop&&<Link to="/" onClick={()=>setShowLinks(false)}>Home</Link>}
   {links.map(([name,path])=>
   <Fragment key={path}>
    {exploring&&path==='/about'?<Link onClick={()=>setShowLinks(false)} to={path}>{name}</Link>:
     path==='/nexus'?<Link onClick={()=>setShowLinks(false)} to={path} aria-current={pathname.startsWith('/nexus')?'page':undefined}>{name}</Link>:
     <NavLink onClick={()=>setShowLinks(false)} to={path} end={path==='/'}>{name}</NavLink>}
    {desktop&&path==='/about'&&<ChapterMenu current={exploring}/>}
   </Fragment>
  )}
  <a className="nav-cv" onClick={()=>setShowLinks(false)} href={cvUrl} target="_blank" rel="noreferrer">CV <FiArrowUpRight/></a>
   </LinkGroup>}
  </nav>
  {desktop&&variant===9&&pathname==='/'&&<div className="desk-shortcuts">
   <button title="About me" aria-label="About me" onClick={()=>window.dispatchEvent(new Event('desk:bio'))}><FiUser/></button>
   <button title="Interests" aria-label="Interests" onClick={()=>window.dispatchEvent(new Event('desk:interests'))}><FiFolder/></button>
  </div>}
  <div className="progress" ref={progress}/>
 </header>
 </>
}
