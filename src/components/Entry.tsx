import {useEffect,useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import type {FilterablePost} from '../utils/postCollectionHelper'
import MarkdownRenderer from './MarkdownRenderer'
import type {VaultNote} from '../utils/markdownHelper'
const empty:VaultNote[]=[]
export const duration=(text:string)=>Math.max(1,Math.ceil(text.replace(/!\[.*?\]\(.*?\)/g,'').trim().split(/\s+/).length/220))
export function dateLabel(value:string){
 const day=value.match(/\d{4}-\d\d-\d\d/)?.[0]
 return day?new Date(day).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}):value
}
export function ResearchNotes(){
 return <section className="further">
 <h2>From Nexus</h2>
 {[
 ['Steering Vectors','mechanistic-interpretability/steering-vectors'],
 ['My Paltering Mech Interp Work','my-experiments/paltering-mech-interp/my-paltering-mech-interp-work'],
 ['Mechanistic Interpretability','mechanistic-interpretability/mechanistic-interpretability'],
 ['AI Alignment','ai-alignment/ai-alignment']
 ].map(([title,id])=><Link key={id} to={'/nexus/notes/horizon/ai/'+id}>{title} <span>→</span></Link>)}
 </section>
}
export default function Entry({post,kind}:{post:FilterablePost,kind:'blog'|'research'|'projects'}){
 const {title,date,tags}=post.frontmatter
 const back=kind==='blog'?'Blog':kind==='projects'?'Projects':'Research'
 const artRef=useRef<HTMLElement>(null)
 const topBackRef=useRef<HTMLAnchorElement>(null)
 const [showBottomBack,setShowBottomBack]=useState(false)

 useEffect(()=>{
  const reader=document.getElementById('main')
  const art=artRef.current
  const topBack=topBackRef.current
  if(!reader||!art||!topBack)return
  const update=()=>{
   // Hide bottom return link when the article fits in one screen with the top link still visible.
   const contentSpan=art.offsetTop+art.scrollHeight-(topBack.offsetTop+topBack.offsetHeight)
   setShowBottomBack(contentSpan>reader.clientHeight)
  }
  const ro=new ResizeObserver(update)
  ro.observe(art)
  ro.observe(reader)
  update()
  return ()=>ro.disconnect()
 },[post.slug])

 useEffect(()=>{
  document.title=`${title} — Nika Koghuashvili`
  const meta=document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if(meta&&post.preview){
   meta.content=post.preview.replace(/\s+/g,' ').trim().slice(0,160)
  }
 },[title,post.preview])

 return <article ref={artRef} className={kind+'-post-page entry'}>
  <Link ref={topBackRef} className="return" to={'/'+kind}>← {back}</Link>
  <h1>{title}</h1>
  <div className="byline">{date&&<time>{dateLabel(date)}</time>}<span>{duration(post.content)} min read</span>{tags?.map(tag=><span key={tag}>{tag}</span>)}</div>
  <MarkdownRenderer markdown={post.content} allVaultNotes={empty} vaultId={kind}/>
  {kind==='research'&&<ResearchNotes/>}
  {showBottomBack&&<><hr/><Link className="return" to={'/'+kind}>← {back}</Link></>}
 </article>
}
