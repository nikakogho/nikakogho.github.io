import ReadingNav from './ReadingNav'
import {ReactNode,useEffect,useLayoutEffect,useRef} from 'react'
import {useLocation} from 'react-router-dom'

export const menu=[['About me','/about','My background'],['Research','/research','Papers on AI alignment'],['Projects','/projects',''],['Blog','/blog','Essays and projects'],['Nexus notes','/nexus','What I’m learning']]

const ROUTE_META:Record<string,{title:string,description:string}>={
 '/': {
  title:'Nika Koghuashvili — AI Alignment Research',
  description:'Nika Koghuashvili — AI alignment researcher at LASR Labs. Essays, research, personal projects, and Nexus, a personal wiki on intelligence, biology, and the future.'
 },
 '/about': {
  title:'About me — Nika Koghuashvili',
  description:'Background, interests, reading list, bookshelf, work history, and teaching — Nika Koghuashvili.'
 },
 '/research': {
  title:'Research — Nika Koghuashvili',
  description:'AI alignment and mechanistic interpretability research by Nika Koghuashvili.'
 },
 '/projects': {
  title:'Projects — Nika Koghuashvili',
  description:'Hardware builds, experiments, and personal projects by Nika Koghuashvili.'
 },
 '/blog': {
  title:'Blog — Nika Koghuashvili',
  description:'Essays on AI alignment, simulations, neurotech, and science fiction by Nika Koghuashvili.'
 },
 '/nexus': {
  title:'Nexus Notes — Nika Koghuashvili',
  description:'Personal wiki and second brain organizing notes across physics, biology, neuroscience, AI, bioengineering, and space tech.'
 },
 '/nexus/graph': {
  title:'Nexus Map — Nika Koghuashvili',
  description:'Interactive knowledge graph of over 1,100 interconnected notes in Nexus.'
 }
}

function setMetaDescription(content:string){
 let tag=document.querySelector<HTMLMetaElement>('meta[name="description"]')
 if(!tag){
  tag=document.createElement('meta')
  tag.name='description'
  document.head.appendChild(tag)
 }
 tag.content=content
}

export default function Layout({children}:{children:ReactNode}){
 const {pathname}=useLocation(),home=pathname==='/',map=pathname==='/nexus/graph',section=pathname.split('/')[1]
 const library=['about','blog','research','projects','nexus'].includes(section)&&!map
 const reader=useRef<HTMLElement>(null)
 useLayoutEffect(()=>{reader.current?.scrollTo(0,0)},[pathname])
 useEffect(()=>{
  const exact=ROUTE_META[pathname]
  const fallback=ROUTE_META['/'+section]||ROUTE_META['/']
  const meta=exact||fallback
  document.title=meta.title
  setMetaDescription(meta.description)
 },[pathname,section])
 return <div className={'shell route8 '+(home?'home':'inside')+(map?' map':library?' library section-'+section:'')}>
 <ReadingNav menu={menu} showBackdrop={library&&section!=='about'}/>
 <main ref={reader} className="reader" id="main">{children}</main>
 </div>
}
