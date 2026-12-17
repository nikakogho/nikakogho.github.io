import {Link} from 'react-router-dom'
import {FiFileText} from 'react-icons/fi'
import {readingList} from '../data/readingList'
import {bookCovers} from '../data/bookCovers'
import {upNext} from '../data/upNext'

const androids = 'Do Androids Dream of Electric Sheep?'
const post = '/blog/my-thoughts-on-do-androids-dream-of-electric-sheep'

type Book = {title:string, author:string, cover?:string}

function Covers({books,ordered=false}:{books:Book[],ordered?:boolean}){
 const List=ordered?'ol':'ul'
 return <List className="cover-row" aria-label={ordered?'Reading priority, highest first':undefined}>
  {books.map(({title,author,cover})=>{
   const art=<img src={cover??bookCovers[title]} alt={[title,author].filter(Boolean).join(' — ')} loading="lazy" decoding="async"/>
   return <li key={title}>
    {title===androids?
     <Link className="cover-face" to={post} aria-label={'Read my notes on '+title} title="Read my notes">
      {art}<span className="note-ribbon" aria-hidden="true"><FiFileText/></span>
     </Link>:
     title==='Fun Theory'?
     <div className="cover-face sequence-art">
      <span aria-hidden="true">{title}</span>{art}<small aria-hidden="true">{author}</small>
     </div>:
     <div className="cover-face">{art}</div>}
   </li>
  })}
 </List>
}

export default function CoverGrid(){
 const [current,...past]=readingList
 return <div className="cover-library">
  <p className="shelf-invite"><em>Always happy to talk about any of these and open to suggestions on what to take next.</em></p>
  <section><h3>Present</h3><Covers books={current.titles}/></section>
  <section><h3>Up next</h3><Covers books={upNext} ordered/></section>
  <section><h3>Past</h3>
   {past.map(({titles},i)=>{
    const year=['2026','2025','Before 2025'][i]
    return <div className="past-year" key={year}>
     <h4>{year}</h4><Covers books={titles}/>
    </div>
   })}
  </section>
 </div>
}

