import {useEffect,useRef} from 'react'
import {createPortal} from 'react-dom'
import {FiArrowUpRight,FiChevronLeft,FiChevronRight,FiX} from 'react-icons/fi'
import {driveVideoPreviewUrl,driveVideoViewUrl,type CosplayMedia} from '../data/cosplays'

export interface LightboxState {
 title:string
 items:CosplayMedia[]
 index:number
}

interface MediaLightboxProps {
 state:LightboxState|null
 onClose:()=>void
 onChange:(nextIndex:number)=>void
}

export default function MediaLightbox({state,onClose,onChange}:MediaLightboxProps){
 const touchStart=useRef<{x:number,y:number}|null>(null)

 useEffect(()=>{
  if(!state)return
  const total=state.items.length
  const onKey=(e:KeyboardEvent)=>{
   if(e.key==='Escape')onClose()
   else if(e.key==='ArrowRight'&&total>1)onChange((state.index+1)%total)
   else if(e.key==='ArrowLeft'&&total>1)onChange((state.index-1+total)%total)
  }
  const prevOverflow=document.body.style.overflow
  document.body.style.overflow='hidden'
  document.addEventListener('keydown',onKey)
  return ()=>{
   document.body.style.overflow=prevOverflow
   document.removeEventListener('keydown',onKey)
  }
 },[state,onClose,onChange])

 if(!state||!state.items.length)return null
 const total=state.items.length
 const item=state.items[state.index]
 const prev=()=>onChange((state.index-1+total)%total)
 const next=()=>onChange((state.index+1)%total)

 return createPortal(
  <div
   className="media-lightbox"
   role="dialog"
   aria-modal="true"
   aria-label={state.title+' viewer'}
   onClick={e=>{if(e.target===e.currentTarget)onClose()}}
   onTouchStart={e=>{
    const t=e.touches[0]
    touchStart.current={x:t.clientX,y:t.clientY}
   }}
   onTouchEnd={e=>{
    if(!touchStart.current||total<=1)return
    const t=e.changedTouches[0]
    const dx=t.clientX-touchStart.current.x
    const dy=t.clientY-touchStart.current.y
    touchStart.current=null
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3){
     if(dx<0)next()
     else prev()
    }
   }}
  >
   <div className="lightbox-topbar">
    <div className="lightbox-meta">
     <strong>{state.title}</strong>
     <span>{state.index+1} / {total}</span>
     {item.kind==='drive-video'&&<a className="lightbox-drive-btn" href={driveVideoViewUrl(item.fileId)} target="_blank" rel="noreferrer">Open in Drive <FiArrowUpRight aria-hidden="true"/></a>}
    </div>
    <button type="button" className="lightbox-close" aria-label="Close viewer" onClick={onClose}>
     <FiX aria-hidden="true"/>
    </button>
   </div>

   {total>1&&<button type="button" className="lightbox-nav lightbox-prev" aria-label="Previous item" onClick={prev}>
    <FiChevronLeft aria-hidden="true"/>
   </button>}

   <div className="lightbox-stage" onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    {item.kind==='photo'?(
     <img key={item.src} className="lightbox-img" src={item.src} alt={item.alt}/>
    ):(
     <div key={item.fileId} className="lightbox-video-frame">
      <iframe
       src={driveVideoPreviewUrl(item.fileId)}
       title={item.title}
       allow="autoplay; fullscreen"
       allowFullScreen
      />
     </div>
    )}
   </div>

   {total>1&&<button type="button" className="lightbox-nav lightbox-next" aria-label="Next item" onClick={next}>
    <FiChevronRight aria-hidden="true"/>
   </button>}
  </div>,
  document.body
 )
}
