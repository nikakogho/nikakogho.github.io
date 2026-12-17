import fm from 'front-matter'
import {useParams} from 'react-router-dom'
import {normalizeNoteName} from '../utils/markdownHelper'
import {generateMarkdownPreview,type FilterablePost} from '../utils/postCollectionHelper'
import Entry from '../components/Entry'
import PostCollectionPage from '../components/PostCollectionPage'
import NotFoundPage from './NotFoundPage'

// Read from /vaults/Projects (aliased to repo vaults/ in journey.local and native in root).
const notes=import.meta.glob<string>('/vaults/Projects/**/*.md',{query:'?raw',import:'default',eager:true})
const firstImage=(body:string)=>{
 const match=body.match(/!\[\[([^|\]\n]+\.(?:jpe?g|png|webp|gif|avif|svg))(?:\||\])|!\[[^\]]*\]\(\s*(?:<([^>\n]+)>|([^\s)\n]+))(?:\s+["'][^"']*["'])?\s*\)/i)
 return match?.[1]||match?.[2]||match?.[3]
}
const projects:FilterablePost[]=Object.entries(notes).map(([path,raw])=>{
 const name=path.split('/').pop()!.slice(0,-3)
 const {body,attributes}=fm<Partial<FilterablePost['frontmatter']>>(raw)
 const {title,date,tags}=attributes
 const cardImage=attributes.cardImage||firstImage(body)
 return {
  slug:normalizeNoteName(name),content:body.trim(),preview:generateMarkdownPreview(body),
  frontmatter:{cardImage,title:title||name,date:date?String(date):'',tags:Array.isArray(tags)?tags.map(String):[]}
 }
})

export default function ProjectsPage(){
 const {slug}=useParams()
 if(!slug)return <PostCollectionPage title="Projects" kind="projects" posts={projects} emptyLabel="No projects yet."/>
 const post=projects.find(item=>item.slug===slug)
 return post?<Entry kind="projects" post={post}/>:<NotFoundPage/>
}
