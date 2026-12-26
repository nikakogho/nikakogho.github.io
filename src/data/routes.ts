import {desktopChapters} from './chapters'
import {cosplayEntries} from './cosplays'
import type {FilterablePost} from '../utils/postCollectionHelper'

export const ROUTE_META:Record<string,{title:string,description:string}>={
 '/': {
  title:'Nika Koghuashvili',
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

export const chapters = [
 ...desktopChapters.filter(c=>c.id!=='bio'&&c.id!=='interests'),
 ...cosplayEntries.map(c=>({id:'cosplay-'+c.id,label:c.title}))
]
for(const {id,label} of chapters){
 ROUTE_META['/about/'+id]={title:label+' — Nika Koghuashvili',description:label}
}

export function postMeta({frontmatter:{title,abstract},preview}:FilterablePost){
 const description=(abstract||preview||title)
  .replace(/^>\s*/gm,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/[*`]/g,'')
  .replace(/\s+/g,' ').trim().slice(0,200)
 return {title:title+' — Nika Koghuashvili',description,article:true}
}

export function noteMeta(name:string){
 return {title:name+' · Nexus — Nika Koghuashvili',description:name,article:true}
}

export function applyMeta({title,description,article=false}:{title:string,description:string,article?:boolean}){
 document.title=title
 const url='https://nikakogho.github.io'+location.pathname.replace(/\/?$/,'/')
 document.querySelector('link[rel="canonical"]')?.setAttribute('href',url)
 const tags:Record<string,string>={
  'og:title':title,'twitter:title':title,'og:url':url,'og:type':article?'article':'website',
  description,'og:description':description,'twitter:description':description
 }
 for(const [key,value] of Object.entries(tags)){
  document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.setAttribute('content',value)
 }
}
