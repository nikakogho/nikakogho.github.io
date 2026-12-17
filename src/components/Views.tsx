import {Link,useLocation} from 'react-router-dom'
import {FiBookOpen,FiShare2} from 'react-icons/fi'
export default function Views(){
 const {pathname,state,hash} = useLocation()
 const map=pathname==='/nexus/graph'
 const back=map && typeof state?.from==='string' && state.from.startsWith('/nexus/notes/')?state.from:'/nexus'
 return <nav className="views" aria-label="Nexus views">
  {map&&<Link to={back}><FiBookOpen/>Notes</Link>}
  <Link className={map?'chosen':''} aria-current={map?'page':undefined} to="/nexus/graph" state={map?state:{from:pathname+hash}}><FiShare2/>Map</Link>
 </nav>
}
