import {useEffect,useState} from 'react'
import {cosplayEntries} from '../data/cosplays'
import {interestGroups} from '../data/chapters'
import {playgroundVideos} from '../data/media'

const previews=[
 {id:'neurotech',image:'/neurotech.svg',text:'I got interested in cognitive enhancement that should become possible with brain-computer interfaces.'},
 {id:'lucid-dreaming',image:'/dream-underwater.webp',text:'I used to have lucid dreams consistently. I now have them 1-3 times a month.'},
 {id:'transhumanism',image:'/hand.webp',text:'I like the notion of transcending the limitations imposed upon us by nature.'},
 {id:'urbex',image:'/urbex/urbex-17.jpg',text:'My friends and I like to explore places, sometimes underground.'},
 {id:'utopias',image:'/ink-study.webp',text:'Post-scarcity utopias and how to make them more likely'},
 {id:'warhammer',image:'/wh40k/wh40k-05.jpg',text:'I collect Blood Angels.'}
]
const subjects=interestGroups[0].items.map(item=>({...item,...previews.find(p=>p.id===item.id)!}))
const [,writing,projects,library]=interestGroups
const videos=projects.items.find(item=>item.id==='videos')!
const works=projects.items.filter(item=>item!==videos)
const projectPreviews=[
 {id:'cosplay',image:'/cosplay/group.png',text:cosplayEntries.map(entry=>entry.title).join(' · ')},
 {id:'experiments',image:'/aperture.webp',text:'Dreamscape Grove · Braitenberg Playground · The Reverse Turing Roundtable'},
 {id:'constructions',image:'/dec-temple.webp',text:'Cloud Ceiling · Wrist-Attached Flamethrower'},
 {id:'wiki',image:'/lattice.webp',text:'I take notes on things I study. Watching the mind map grow is satisfying.'}
]
const circles=[
 {id:'alignment',label:'AI alignment',to:'/research',image:'/man-and-machine.webp',text:'I do AI alignment research at LASR Labs.'},
 ...subjects,
 ...projectPreviews.map(preview=>({...works.find(item=>item.id===preview.id)!,...preview}))
]
export const filmTopics=circles
const projectPhotos=[
 {id:'experiments',src:playgroundVideos.find(video=>video.id==='EU_obsIUCwc')!.thumb.replace('hqdefault','maxresdefault')},
 {id:'constructions',src:'https://drive.google.com/thumbnail?id=1az1BzbF2v3JRJIDW7bCgHGEONEuzxOJN&sz=w1000'}
]
const [reading,podcasts]=library.items

const split=Math.ceil(circles.length/2)
const circleColumns=[circles.slice(0,split),circles.slice(split)]
const published=[...writing.items,videos]
export {circles,circleColumns,subjects,writing,projects,works,videos,reading,podcasts,published}

export function useProjectPhotos(enabled=true){
 const [photos,setPhotos]=useState<Record<string,string>>({})
 useEffect(()=>{
  if(!enabled)return
  // Keep the local artwork visible until each project thumbnail is available.
  const images=projectPhotos.map(({id,src})=>{
   const img=new Image()
   img.onload=()=>setPhotos(current=>({...current,[id]:src}))
   img.src=src
   return img
  })
  return ()=>images.forEach(img=>{img.onload=null})
 },[enabled])
 return photos
}
