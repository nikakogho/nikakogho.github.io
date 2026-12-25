import {useEffect,useState} from 'react'
import {filmTopics,useProjectPhotos} from './circleData'

let introduced=false

// Reserve the full strip from first paint. Only the five visible frames need images.
export function useFilm(active:number,enabled=true){
 const [phase,setPhase]=useState(()=>introduced?3:0)
 const ready=phase===3||active!==0||!enabled
 useEffect(()=>{
  if(!enabled)return
  if(ready){
   introduced=true
   setPhase(3)
   return
  }
  const reveal=()=>setPhase(3)
  const first=window.setTimeout(()=>setPhase(1),650)
  const second=window.setTimeout(()=>setPhase(2),1650)
  const show=window.setTimeout(reveal,4000)
  const reader=document.getElementById('main')
  reader?.addEventListener('scroll',reveal,{once:true})
  window.addEventListener('keydown',reveal,{once:true})
  return ()=>{
   clearTimeout(first)
   clearTimeout(second)
   clearTimeout(show)
   reader?.removeEventListener('scroll',reveal)
   window.removeEventListener('keydown',reveal)
  }
 },[ready,enabled])

 const radius=ready?2:phase
 const photos=useProjectPhotos(enabled&&ready)
 const frames=filmTopics.map((item,i)=>{
  const distance=Math.abs(i-active)
  const visible=Math.min(distance,filmTopics.length-distance)<=radius
  return {...item,image:photos[item.id]??item.image,visible}
 })
 return {frames,ready}
}
