import {Link} from 'react-router-dom'
import {getAllBlogPosts} from '../utils/blogHelper'
import {neuroTitle} from '../data/chapters'

const posts=getAllBlogPosts().filter(({frontmatter})=>
 /^(Braitenberg Vehicles|Dreamscape Grove|Turing Test Game)/.test(frontmatter.title)
)

export default function ExperimentLinks(){
 return <>
  <Link to="/about/neurotech">{neuroTitle} <span>→</span></Link>
  {posts.map(({slug,frontmatter})=><Link key={slug} to={'/blog/'+slug}>{frontmatter.title} <span>→</span></Link>)}
  <Link to="/about/transhumanism">Story of My (Failed) Magnet Implants <span>→</span></Link>
 </>
}
