import {useLayoutEffect,useRef,type ReactNode} from 'react'
import {createPortal} from 'react-dom'
import {Link} from 'react-router-dom'
import {FiArrowRight,FiArrowUpRight,FiX} from 'react-icons/fi'
import {bookCovers} from '../data/bookCovers'

export default function SourceSheet({label,items,close}:{label:string,items:string[][],close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useLayoutEffect(()=>{
  const el=ref.current!
  el.showModal()
  return ()=>el.close()
 },[])
 return createPortal(<dialog className="source-sheet" aria-label={label} ref={ref}
  onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}}>
  <div>
   <header><strong>{label}</strong><button aria-label="Close" onClick={close}><FiX/></button></header>
   {items.map(([title,url,photo])=>{
    const src=photo||bookCovers[title]
    const content:ReactNode=<>{src&&<img src={src} alt=""/>}<span>{title}</span></>
    return url.startsWith('https:')?<a key={url} href={url} target="_blank" rel="noreferrer">{content}<FiArrowUpRight/></a>:
     <Link key={url} to={url} onClick={close}>{content}<FiArrowRight/></Link>
   })}
  </div>
 </dialog>,document.body)
}
