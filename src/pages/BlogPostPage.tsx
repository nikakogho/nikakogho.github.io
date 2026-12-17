import {useParams} from 'react-router-dom'
import {getBlogPostBySlug} from '../utils/blogHelper'
import Entry from '../components/Entry'
import NotFoundPage from './NotFoundPage'

export default function BlogPostPage(){
 const {slug}=useParams()
 const post=slug&&getBlogPostBySlug(slug)
 return post?<Entry post={post} kind="blog"/>:<NotFoundPage/>
}
