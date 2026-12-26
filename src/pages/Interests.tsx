import {paths,subjects,nonsenseMain} from '../data/interestLinks'
import {useLayoutEffect,useRef,useState,type CSSProperties,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowUpRight,FiArrowRight,FiPlay} from 'react-icons/fi'
import {cosplayEntries} from '../data/cosplays'
import './interests.css'

const cosplayArmCoords:Record<string,[number,number,string]>={
 hidan:[81,58,'#ffb7a3'],
 scorpion:[83,74,'#ffd166'],
 'skeleton-ninja':[80,89,'#c9d6e8']
}

// Colors match graphHelper.tsx / nexus-graph.json; coords are [x%, y%] around each hub.
const hubCoords:Record<string,[number,number]>={
 Core:[68,24],
 Horizon:[69,72]
}
// Overlapping lobes around a dark core. Only the mist is distorted, never the text.
export function Cloud({seed,compact=false}:{seed:number,compact?:boolean}){
 const noise=(i:number)=>Math.sin(seed*43+i*19.43)*.5+.5
 const count=compact?19:27
 const lobes=Array.from({length:count},(_,i)=>{
  const t=i*Math.PI*2/count
  const round=(v:number)=>Math.sign(v)*Math.pow(Math.abs(v),.68)
  return <ellipse key={i} cx={200+round(Math.cos(t))*174} cy={80+round(Math.sin(t))*51}
   rx={22+noise(i)*31} ry={15+noise(i+12)*18}/>
 })
 return <svg className="nebula" aria-hidden="true" viewBox="0 0 400 160" preserveAspectRatio="none">
  <g className="vapour"><ellipse cx="200" cy="80" rx="194" ry="65"/>{lobes}</g>
  <g className="billows"><rect x="20" y="17" width="360" height="126" rx="46"/>{lobes}</g>
  {!compact&&Array.from({length:18},(_,i)=><circle className="spark" key={i} cx={noise(i+5)*420-10}
   cy={i%2?155+noise(i)*19:5-noise(i)*18} r={.6+noise(i+4)*1.5} style={{animationDelay:-i*.33+'s'}}/>)}
 </svg>
}

type SubLine={main:string,fibre:string,color:string,index:number}

export function Branches({origin,topic,cosplayThumbs,inline=false,children}:{inline?:boolean,origin:HTMLElement,topic:string,cosplayThumbs?:Record<string,string>,children?:ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 const [lines,setLines]=useState<string[][]>([])
 const [lead,setLead]=useState('')
 const [subLines,setSubLines]=useState<SubLine[]>([])
 const [seed]=useState(()=>Math.floor(Math.random()*500))
 useLayoutEffect(()=>{
  const box=root.current!
  function measure(){
   const rect=box.getBoundingClientRect()
   const bounds=origin.getClientRects()
   const start=inline?Array.from(bounds).reduce((a,b)=>a.right>b.right?a:b):bounds[bounds.length-1]
   const x=start.right-rect.left,y=start.bottom-rect.top-(inline?0:1)
   const margin=inline?origin.parentElement!.getBoundingClientRect().right-rect.left+12:0
   if(inline)setLead('M'+(x-3)+' '+y+' H'+margin)
   const neighbours=Array.from(origin.closest('ul')?.querySelectorAll('.thread')??[])
   const selector=topic==='wiki'?'.wiki-hub':topic==='nonsense'?'.nonsense-main-node':'.portal'
   const ends=Array.from(box.querySelectorAll(selector))
   // Route the two farther covers through the open space between rows.
   const lane=topic==='books'?box.querySelector('.destinations')?.getBoundingClientRect():null
   setLines(ends.map((card,i)=>{
    const b=card.getBoundingClientRect()
    const end=b.left-rect.left+(topic==='wiki'||topic==='nonsense'?14:24)
    const cy=b.top-rect.top+b.height/2
    if(lane){
     const center=lane.top-rect.top+lane.height/2
     const side=i<2?-1:1
     const left=b.left-rect.left
     return [0,-1,1].map(f=>{
      const start='M'+margin+' '+y
      if(i%2===0){
       const bend=margin+(left-margin)*(side<0 ? .38 : .07)+f*5
       return start+' C'+bend+' '+(y+(side<0?-42:82))+' '+(bend+f*5)+' '+(cy+f*10)+' '+end+' '+cy
      }
      const track=center+side*lane.height*.045+f*4
      const turn=left-lane.width*.13
      const entry=margin+lane.width*(side<0 ? .20 : .17)
      return start+' C'+(margin+(side<0?48:32))+' '+(y+(side<0?2:24))+' '+(entry-(side<0?16:26))+' '+track+' '+entry+' '+track+
       ' C'+(entry+55)+' '+(track+side*12)+' '+(turn-45)+' '+(track-side*8)+' '+turn+' '+track+
       ' C'+(turn+34)+' '+track+' '+(left-38)+' '+(cy+f*10)+' '+end+' '+cy
     })
    }
    const edges=neighbours.flatMap(a=>Array.from(a.getClientRects()))
     .filter(r=>r.bottom-rect.top>=Math.min(y,cy)-28&&r.top-rect.top<=Math.max(y,cy)+28)
    const edge=Math.max(...edges.map(r=>r.right-rect.left))
    const trunk=inline?margin:Math.min(end-42,Math.max(x+14,edge+12))
    const gap=end-trunk,dy=cy-y
    const wave=Math.sin(seed+i*3)*9+(dy>0?18:-18)
    // A bundle of fine fibres diverges and rejoins the luminous spine.
    const stem=(f:number)=>inline?'M'+trunk+' '+y:
     'M'+(x-6)+' '+y+
     ' C'+(x+12)+' '+(y+5+f*3)+' '+(trunk-23)+' '+(y-6-f*3)+' '+trunk+' '+y
    return [0,-1,1].map(f=>{
     const midX=trunk+gap*.46+f*8,midY=y+dy*.51+wave
     const pull=Math.min(56,gap*.44)+f*7
     return stem(f)+
      ' C'+(trunk+pull)+' '+(y+10+f*10)+' '+(midX-pull*.75)+' '+(midY-dy*.23)+' '+midX+' '+midY+
      ' S'+(end-pull)+' '+(cy-wave*1.3+f*18)+' '+end+' '+cy
    })
   }))
   if(topic==='wiki'){
    const secondary:SubLine[]=[]
    let idx=0
    box.querySelectorAll('.wiki-group').forEach((group,gi)=>{
     const hub=group.querySelector('.wiki-hub')?.getBoundingClientRect()
     if(!hub)return
     const sx=hub.left-rect.left+hub.width/2,sy=hub.top-rect.top+hub.height/2
     group.querySelectorAll<HTMLElement>('.wiki-leaf').forEach((leaf,li)=>{
      const lb=leaf.getBoundingClientRect()
      const ex=lb.left-rect.left+lb.width/2,ey=lb.top-rect.top+lb.height/2
      const dx=ex-sx,dy=ey-sy,dist=Math.hypot(dx,dy)||1
      const nx=-dy/dist,ny=dx/dist
      const bow=(li%2?1:-1)*Math.min(24,dist*.14)+Math.sin(seed+gi*11+li*5)*6
      const c1x=sx+dx*.36+nx*bow,c1y=sy+dy*.36+ny*bow
      const c2x=sx+dx*.68-nx*bow*.65,c2y=sy+dy*.68-ny*bow*.65
      const main='M'+sx+' '+sy+' C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+ex+' '+ey
      const fibre='M'+sx+' '+sy+' C'+(c1x+nx*7)+' '+(c1y+ny*7)+' '+(c2x-nx*7)+' '+(c2y-ny*7)+' '+ex+' '+ey
      secondary.push({main,fibre,color:leaf.dataset.color||'#8bf5df',index:idx++})
     })
    })
    setSubLines(secondary)
   }else if(topic==='nonsense'){
    const secondary:SubLine[]=[]
    const hub=box.querySelector('.cosplay-hub')?.getBoundingClientRect()
    if(hub){
     const sx=hub.right-rect.left-12,sy=hub.top-rect.top+hub.height/2
     box.querySelectorAll<HTMLElement>('.cosplay-leaf').forEach((leaf,li)=>{
      const lb=leaf.getBoundingClientRect()
      const ex=lb.left-rect.left+12,ey=lb.top-rect.top+lb.height/2
      const dx=ex-sx,dy=ey-sy
      const bow=(li-1)*18+Math.sin(seed+li*7)*5
      const c1x=sx+dx*.42,c1y=sy+dy*.18+bow
      const c2x=sx+dx*.66,c2y=ey-dy*.14-bow*.5
      const main='M'+sx+' '+sy+' C'+c1x+' '+c1y+' '+c2x+' '+c2y+' '+ex+' '+ey
      const fibre='M'+sx+' '+sy+' C'+c1x+' '+(c1y+7)+' '+c2x+' '+(c2y-7)+' '+ex+' '+ey
      secondary.push({main,fibre,color:leaf.dataset.color||'#ffb7a3',index:li})
     })
    }
    setSubLines(secondary)
   }else{
    setSubLines([])
   }
  }
  const observer=new ResizeObserver(measure)
  observer.observe(box);observer.observe(origin.parentElement!)
  box.querySelectorAll('.portal,.wiki-hub,.wiki-leaf,.nonsense-main-node,.cosplay-leaf').forEach(card=>observer.observe(card))
  measure()
  if(inline)window.addEventListener('scroll',measure,true)
  return ()=>{
   observer.disconnect()
   window.removeEventListener('scroll',measure,true)
  }
 },[origin,seed,topic,inline])
 return <div className={'branches '+topic} ref={root}>
  <svg className="filaments" aria-hidden="true">
   <defs><filter id="cloud-fringe" x="-30%" width="160%" y="-60%" height="220%">
    <feTurbulence type="fractalNoise" baseFrequency=".023" numOctaves="3" seed={seed} result="noise"/>
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="48" xChannelSelector="R" yChannelSelector="G"/>
    <feGaussianBlur stdDeviation="5"/>
   </filter></defs>
   {lead&&<path className="lead" d={lead} pathLength="1"/>}
   {lines.map(([line,left,right],i)=><g className="main-tendril" key={'m'+i}>
    <path className="aura" d={line} pathLength="1"/>
    <path d={line} pathLength="1"/>
    <path className="fibre" d={left} pathLength="1"/><path className="fibre" d={right} pathLength="1"/>
    <path className="pulse" d={line} pathLength="1" style={{animationDelay:i*.22+'s'}}/>
   </g>)}
   {subLines.map(({main,fibre,color,index})=><g className="sub-tendril" key={'s'+index} style={{'--c':color,'--d':(.26+index*.035)+'s'} as CSSProperties}>
    <path className="aura" d={main} pathLength="1"/>
    <path className="spine" d={main} pathLength="1"/>
    <path className="fibre" d={fibre} pathLength="1"/>
    <path className="pulse" d={main} pathLength="1" style={{animationDelay:(.55+index*.18)+'s'}}/>
   </g>)}
  </svg>
  <div className="destinations">
   {children}
   {topic==='wiki'&&<div className="wiki-tree">
    {Object.entries(subjects).map(([section,links],gi)=>{
     const [hx,hy]=hubCoords[section]
     return <div className="wiki-group" key={section}>
      <Link className="portal wiki-hub" style={{left:hx+'%',top:hy+'%','--i':gi} as CSSProperties} to={'/nexus/notes/-nexus#'+section.toLowerCase()}>
       <Cloud seed={seed+gi*13} compact/>
       <strong>{section}</strong>
       <FiArrowRight/>
      </Link>
      {links.map(([title,Icon,path,color,lx,ly],li)=>
       <Link className="portal wiki-leaf" key={path} data-color={color}
        style={{left:lx+'%',top:ly+'%','--c':color,'--i':gi*6+li+2} as CSSProperties}
        to={'/nexus/notes/'+section.toLowerCase()+'/'+path}>
        <Cloud seed={seed+gi*31+li*7+3} compact/>
        <Icon aria-hidden="true"/>
        <span>{title}</span>
       </Link>
      )}
     </div>
    })}
   </div>}
   {topic==='nonsense'&&<div className="nonsense-tree">
    {nonsenseMain.map(({title,url,image,by},i)=>{
     const external=url.startsWith('https')
     const content=<><Cloud seed={seed+i}/><img src={image} alt=""/><span><strong>{title}</strong><small>{by}</small></span>{external?<FiArrowUpRight/>:<FiArrowRight/>}</>
     const style={left:(i===0?62:64)+'%',top:(i===0?18:40)+'%','--i':i} as CSSProperties
     return external
      ?<a className="portal nonsense-main-node nonsense-card" style={style} key={url} href={url} target="_blank" rel="noreferrer">{content}</a>
      :<Link className="portal nonsense-main-node nonsense-card" style={style} key={url} to={url}>{content}</Link>
    })}
    <Link className="portal nonsense-main-node cosplay-hub" style={{left:'55%',top:'73%','--i':2} as CSSProperties} to="/about/cosplay">
     <Cloud seed={seed+17} compact/>
     <strong>Cosplay</strong>
     <FiArrowRight/>
    </Link>
    {cosplayEntries.map((entry,li)=>{
     const [lx,ly,color]=cosplayArmCoords[entry.id]||[80,74,'#ffb7a3']
     const thumb=cosplayThumbs?.[entry.id]||entry.thumb
     const style={left:lx+'%',top:ly+'%','--c':color,'--i':li+3} as CSSProperties
     const inner=<><Cloud seed={seed+31+li*9} compact/><img src={thumb} alt={entry.title}/><span><strong>{entry.title}</strong><small>{entry.subtitle}</small></span>{entry.href?<FiArrowUpRight/>:<FiArrowRight/>}</>
     return entry.href
      ?<a key={entry.id} className="portal cosplay-leaf" data-color={color} style={style} href={entry.href} target="_blank" rel="noreferrer">{inner}</a>
      :<Link key={entry.id} className="portal cosplay-leaf" data-color={color} style={style} to={'/about/cosplay-'+entry.id}>{inner}</Link>
    })}
   </div>}
   {paths[topic]?.map(({title,url,image,by},i)=>{
    const external=url.startsWith('https')
    const content=<><Cloud seed={seed+i}/><img src={image} alt="" decoding="async"/><span><strong>{title}</strong><small>{by}</small></span>{topic==='trans'?<FiPlay/>:external?<FiArrowUpRight/>:<FiArrowRight/>}</>
    const style={'--i':i} as CSSProperties
    return external?<a className="portal" style={style} key={url} href={url} target="_blank" rel="noreferrer">{content}</a>:
     <Link className="portal" style={style} key={url} to={url}>{content}</Link>
   })}
  </div>
 </div>
}
