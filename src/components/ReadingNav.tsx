import {Link, NavLink, useLocation} from 'react-router-dom'
import {useLayoutEffect, useRef} from 'react'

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

export default function ReadingNav({menu,showBackdrop=true}:{menu:string[][],showBackdrop?:boolean}){
 const {pathname}=useLocation()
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
 },[pathname])
 return <>
 {showBackdrop&&<div className={pathname.startsWith('/nexus') ? 'nexus-wash' : 'plate'} aria-hidden="true"/>}
 <header className="journal">
  <Link to="/" className="signature"><Ouroboros/>Nika Koghuashvili</Link>
  <nav aria-label="Site">{[['Home','/'],...menu].map(([name,path])=>
   path==='/nexus'?<Link to={path} key={path} aria-current={pathname.startsWith('/nexus')?'page':undefined}>{name}</Link>:
   <NavLink to={path} key={path} end={path==='/'}>{name}</NavLink>
  )}</nav>
  <div className="progress" ref={progress}/>
 </header>
 </>
}
