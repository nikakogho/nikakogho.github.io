import {ROUTE_META,applyMeta} from '../data/routes'
import ReadingNav from './ReadingNav'
import {ReactNode,useLayoutEffect,useRef} from 'react'
import {useLocation} from 'react-router-dom'

export const menu=[['About me','/about','My background'],['Research','/research','Papers on AI alignment'],['Projects','/projects',''],['Blog','/blog','Essays and projects'],['Nexus notes','/nexus','What I’m learning']]

export default function Layout({children}:{children:ReactNode}){
 const {pathname}=useLocation(),home=pathname==='/',map=pathname==='/nexus/graph',section=pathname.split('/')[1]
 const library=['about','blog','research','projects','nexus'].includes(section)&&!map
 const reader=useRef<HTMLElement>(null)
 useLayoutEffect(()=>{reader.current?.scrollTo(0,0)},[pathname])
 useLayoutEffect(()=>{
  const exact=ROUTE_META[pathname]
  const fallback=ROUTE_META['/'+section]||ROUTE_META['/']
  applyMeta(exact||fallback)
 },[pathname,section])
 return <div className={'shell route8 '+(home?'home':'inside')+(map?' map':library?' library section-'+section:'')}>
 <ReadingNav menu={menu} showBackdrop={library&&section!=='about'}/>
 <main ref={reader} className="reader" id="main">{children}</main>
 </div>
}
