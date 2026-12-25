import {useEffect,useLayoutEffect,useRef} from 'react'

export function useOpeningClip(active:boolean,transitioning:boolean,reduced:boolean){
 const backdrop=useRef<HTMLDivElement>(null)
 const player=useRef<HTMLVideoElement|null>(null)
 const enabled=active&&!reduced
 useLayoutEffect(()=>{
  if(!enabled)return
  const video=player.current??document.createElement('video')
  if(!player.current){
   player.current=video
   video.preload='none'
   video.muted=true
   video.playsInline=true
   video.poster='/man-and-machine.webp'
   video.src='/man-and-machine.mp4'
  }
  backdrop.current?.append(video)
 },[enabled])

 useEffect(()=>{
  const video=player.current
  if(!video)return
  if(!enabled){
   // Glass has already captured the outgoing frame in its layout effect.
   video.pause()
   video.remove()
   video.currentTime=0
   return
  }
  if(transitioning)return
  let timer:number
  function sync(){
   clearTimeout(timer)
   if(!video||video.ended)return
   if(document.hidden)video.pause()
   else timer=window.setTimeout(()=>void video.play().catch(()=>{}),video.currentTime?0:3000)
  }
  sync()
  document.addEventListener('visibilitychange',sync)
  return ()=>{
   clearTimeout(timer)
   document.removeEventListener('visibilitychange',sync)
  }
 },[enabled,transitioning])
 useEffect(()=>()=>{player.current?.pause()},[])
 return backdrop
}
