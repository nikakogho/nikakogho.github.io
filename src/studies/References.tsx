import SourceSheet from '../components/SourceSheet'
import {paths} from '../data/interestLinks'
import {useEffect,useRef,useState,type CSSProperties} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowUpRight,FiPlay} from 'react-icons/fi'
import {Branches,Cloud} from '../pages/Interests'
import {bookCovers} from '../data/bookCovers'
import {filmTopics} from './circleData'
import './references.css'

import {books,motives} from '../data/alignmentSources'
const utopia=filmTopics.find(item=>item.id==='utopias')!
type Topic='books'|'worlds'|'motives'
const delay=(i:number)=>({'--i':i} as CSSProperties)

function Sources({topic}:{topic:Topic}){
 if(topic==='books')return books.map(([title,url],i)=>
  <a key={title} className="portal" href={url} target="_blank" rel="noreferrer" style={delay(i)}>
   {bookCovers[title]?<img src={bookCovers[title]} alt={title}/>:<strong>{title}</strong>}
  </a>)
 return motives.map(([title,url],i)=>
  <a key={title} className="portal" href={url} target="_blank" rel="noreferrer" style={delay(i)}>
   <Cloud seed={32+i}/><strong>{title}</strong>{i===1?<FiPlay/>:<FiArrowUpRight/>}
  </a>)
}

export default function References({onReading,compact=false}:{onReading?:(value:boolean)=>void,compact?:boolean}){
 const [active,setActive]=useState<{topic:Topic,origin:HTMLElement}|null>(null)
 const timer=useRef<number>(undefined)
 const cancel=()=>clearTimeout(timer.current)
 function close(){
  cancel()
  setActive(null)
 }
 function leave(){
  cancel()
  timer.current=window.setTimeout(close,600)
 }
 useEffect(()=>()=>clearTimeout(timer.current),[])
 useEffect(()=>{onReading?.(!!active)},[active,onReading])
 useEffect(()=>{
  if(!active||compact)return
  function escape(event:KeyboardEvent){
   if(event.key==='Escape'){
    if(document.activeElement?.closest('.references'))active?.origin.focus()
    close()
   }
  }
  document.addEventListener('keydown',escape)
  return ()=>document.removeEventListener('keydown',escape)
 },[active,compact])
 function trigger(topic:Topic){
  function show(event:React.SyntheticEvent<HTMLElement>){
   cancel()
   setActive({topic,origin:event.currentTarget})
  }
  return {className:'reference',onMouseEnter:show,onMouseLeave:leave,onFocus:show,'aria-expanded':active?.topic===topic}
 }
 function phrase(topic:Topic,label:string){
  if(compact)return <span className="reference" role="button" tabIndex={0} aria-haspopup="dialog"
   onClick={e=>setActive({topic,origin:e.currentTarget})}
   onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.currentTarget.click()}}}>{label}</span>
  if(topic==='books')return <a {...trigger(topic)} href="https://www.cold-takes.com/most-important-century/" target="_blank" rel="noreferrer">{label}</a>
  if(topic==='worlds')return <Link {...trigger(topic)} to={utopia.to}>{label}</Link>
  return <span {...trigger(topic)} tabIndex={0}>{label}</span>
 }
 function preview(topic:Topic){
  if(compact)return null
  return active?.topic===topic&&<div className="vision references" onMouseEnter={cancel} onMouseLeave={leave} onFocus={cancel}>
   <Branches origin={active.origin} topic={topic} inline>{topic!=='worlds'&&<Sources topic={topic}/>}</Branches>
  </div>
 }
 return <div className="v-why" onBlur={event=>{if(!compact&&!event.currentTarget.contains(event.relatedTarget))close()}}>
  Arrival of superintelligence is the {phrase('books','most important event')}{preview('books')} in probably all of history, larger than the invention of fire, larger even than the first life forms. We currently don't know how to ensure it {phrase('worlds','goes well for humanity')}{preview('worlds')}, as opposed to it going whichever way the AIs happen to want due to the {phrase('motives','currently mysterious processes through which they develop motives')}{preview('motives')}. I try to do something about that.
  {compact&&active&&<SourceSheet label={active.origin.textContent!} close={close} items={
   active.topic==='books'?[['Most Important Century','https://www.cold-takes.com/most-important-century/'],...books]:
   active.topic==='worlds'?[[utopia.label,utopia.to],...paths.worlds.map(p=>[p.title,p.url,p.image])]:motives
  }/>}
 </div>
}
