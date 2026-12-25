import {Link} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight} from 'react-icons/fi'
import {paths,subjects,battleArt,urbexArt,nonsenseMain,alignment} from '../data/interestLinks'
import {cosplayEntries} from '../data/cosplays'
import type {LightboxState} from '../components/MediaLightbox'
import type {circles} from './circleData'

type Entry={title:string,url:string,image?:string,by?:string}
const links:Record<string,Entry[]>={
 alignment:[
  {title:'How I got into it',url:'/about#ai-alignment'},
  {title:'My research',url:'/research'},
  {title:'My notes on AI alignment',url:alignment.url}
 ],
 neurotech:[
  paths.trans[1],
  {title:'SynapseCode',url:'https://www.youtube.com/@synapsecodesociety'},
  {title:'NextBCI',url:'https://nextbci.netlify.app/'}
 ],
 'lucid-dreaming':[
  {title:'PLANIT group',url:'https://www.facebook.com/groups/luciddreamingPLANIT/'},
  {title:'Lucid dreaming community',url:'https://www.facebook.com/groups/1061578314048618/'}
 ],
 transhumanism:paths.trans,
 utopias:[...paths.worlds,alignment],
 cosplay:cosplayEntries.map(entry=>({title:entry.title,by:entry.subtitle,image:entry.thumb,
  url:entry.href??'/about?section=cosplay-'+entry.id})),
 experiments:[
  {title:'Dreamscape Grove',url:'/blog/dreamscape-grove---grow-a-forest-with-focus'},
  {title:'Braitenberg Vehicles & the Illusion of Aliveness',url:'/blog/braitenbergs-vehicles--the-illusion-of-aliveness---intro'},
  {title:'Turing Test Game Between LLMs',url:'/blog/turing-test-game-between-llms'},
  nonsenseMain[0]
 ],
 constructions:[
  {title:'Cloud Ceiling',url:'/projects/cloud-ceiling'},
  {title:'Wrist-Attached Flamethrower',url:'/projects/wrist-attached-flamethrower'},
  nonsenseMain[1]
 ]
}

export default function FrameDetails({item,open}:{item:typeof circles[number],open:(state:LightboxState)=>void}){
 const {id,label,to,text}=item
 const photos=id==='urbex'?urbexArt:id==='warhammer'?battleArt:null
 return <div className="frame-content">
  <Link className="frame-title" to={to}>{label} <FiArrowRight/></Link>
  {(photos||id==='lucid-dreaming')&&<p>{text}</p>}
  {photos&&<div className="frame-photos">
   {photos.slice(0,6).map(({src,alt},index)=>
    <button key={src} onClick={()=>open({title:label,index,items:photos.map(photo=>({...photo,kind:'photo'}))})}>
     <img src={src} alt={alt}/>
    </button>)}
  </div>}
  {links[id]?.map(({url,title,image,by})=>{
   const external=url.startsWith('https:')
   const content=<>{image&&<img src={image} alt="" onError={e=>{e.currentTarget.hidden=true}}/>}
    <span>{title}{by&&<small>{by}</small>}</span>{external?<FiArrowUpRight/>:<FiArrowRight/>}</>
   return external?<a className="frame-row" key={url} href={url} target="_blank" rel="noreferrer">{content}</a>
    :<Link className="frame-row" key={url} to={url}>{content}</Link>
  })}
  {id==='wiki'&&<div className="frame-wiki">
   {Object.entries(subjects).map(([section,items])=><div key={section}>
    <Link to={'/nexus/notes/-nexus#'+section.toLowerCase()}>{section} <FiArrowRight/></Link>
    {items.map(([name,Icon,path])=><Link key={path} to={'/nexus/notes/'+section.toLowerCase()+'/'+path}>
     <Icon/>{name}
    </Link>)}
   </div>)}
  </div>}
 </div>
}
