import {useEffect,useState} from 'react'
import {filmTopics,useProjectPhotos} from './circleData'

let introduced=false
const cache=new Map<string,HTMLImageElement>()

// Wait for both sides before revealing a pair. A failed image must not block the strip.
function decode(index:number){
 const src=filmTopics[index<0?filmTopics.length+index:index].image
 let image=cache.get(src)
 if(!image){
  image=new Image()
  image.fetchPriority=index===0?'high':'low'
  image.src=src
  cache.set(src,image)
 }
 return image.decode().catch(()=>{})
}

function delay(ms:number,onTimer:(id:number)=>void){
 return new Promise<void>(resolve=>{onTimer(window.setTimeout(resolve,ms))})
}

export function useFilm(active:number,enabled=true){
 const reduced=typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const [radius,setRadius]=useState(()=>introduced||reduced?2:0)
 const [heroReady,setHeroReady]=useState(()=>introduced||reduced||active!==0||!enabled)
 const ready=radius===2||active!==0||!enabled
 useEffect(()=>{
  if(!enabled)return
  if(ready){
   introduced=true
   setHeroReady(true)
   setRadius(2)
   return
  }
  let cancelled=false
  let timer=0
  async function introduce(){
   await decode(0)
   if(cancelled)return
   setHeroReady(true)
   // Decode both adjacent pairs in parallel once the center frame is ready so pair 2 never stalls.
   const inner=Promise.all([decode(-1),decode(1)])
   const outer=Promise.all([decode(-2),decode(2)])
   await Promise.all([inner,delay(260,id=>{timer=id})])
   if(cancelled)return
   setRadius(1)
   await Promise.all([outer,delay(380,id=>{timer=id})])
   if(!cancelled)setRadius(2)
  }
  void introduce()
  return ()=>{cancelled=true;clearTimeout(timer)}
 },[ready,enabled])

 const photos=useProjectPhotos(enabled&&heroReady)
 return filmTopics.map((item,i)=>{
  const distance=Math.abs(i-active)
  const visible=Math.min(distance,filmTopics.length-distance)<=(ready?2:radius)
  return {...item,image:photos[item.id]??item.image,visible}
 })
}
