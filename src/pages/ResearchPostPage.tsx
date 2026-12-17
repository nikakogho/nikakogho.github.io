import {useParams} from 'react-router-dom'
import {getResearchPostBySlug} from '../utils/researchHelper'
import Entry from '../components/Entry'
import NotFoundPage from './NotFoundPage'

export default function ResearchPostPage(){
 const {slug}=useParams()
 const post=slug&&getResearchPostBySlug(slug)
 return post?<Entry post={post} kind="research"/>:<NotFoundPage/>
}
