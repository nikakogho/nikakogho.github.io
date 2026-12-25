import {useRef} from 'react'

const sequence=(n:number)=>Array.from({length:n},(_,i)=>i)
const tau=2*Math.PI
const frac=(i:number)=>Math.abs(Math.sin(i*274.83)*8234)%1
const round=(x:number)=>+x.toFixed(2)

export function Sphere(){
 return <svg viewBox="0 0 420 470" aria-hidden="true" fill="none" stroke="currentColor">
  <g transform="translate(210,235) rotate(-25)">
   <circle r="164" fill="var(--bg)"/>
   {sequence(54).map(i=><ellipse key={i} rx={round(164*Math.sin(i/54*Math.PI/2))} ry={164} strokeWidth=".8"/>)}
   {sequence(47).map(i=>{
    const t=(i-23)/47*Math.PI
    return <ellipse key={i} rx={round(164*Math.cos(t))} ry={round(20*Math.cos(t))} cy={round(163*Math.sin(t))} strokeWidth=".65"/>
   })}
   <circle r="195" strokeDasharray="1 4"/>
   <circle r="183" strokeWidth=".5"/>
   <path d="M-205 0H205M0-226V226" strokeDasharray="5 4"/>
   <g stroke="var(--accent)" strokeWidth="2">
    <ellipse rx="222" ry="43"/>
    <circle r="12" cx="-190" cy="-22" fill="var(--accent)"/>
   </g>
  </g>
 </svg>
}

export function Sky(){
 return <svg viewBox="0 0 1400 830" preserveAspectRatio="none" aria-hidden="true">
  <g className="stardust">{sequence(860).map(i=><circle key={i} cx={round(1400*frac(i))} cy={round(830*frac(i+983))} r={i%22===0?1.4:.6} opacity={.2+frac(i+500)*.7} fill="#ffefd8"/>)}</g>
  <g transform="translate(700 388)" fill="none" stroke="#c8ad80" strokeWidth=".65">
   {sequence(7).map(i=><ellipse key={i} rx={410+i*33} ry={208+i*32} opacity={i===3?.7:.28} strokeDasharray={i%2?'':'3 6'}/>)}
   <ellipse rx="630" ry="242" transform="rotate(21)" opacity=".32"/>
   <ellipse rx="630" ry="242" transform="rotate(-21)" opacity=".32"/>
   {sequence(120).map(i=><path key={i} d="M0-330v14" transform={'scale(1.61 1) rotate('+i*3+')'} opacity={i%5?.25:.75}/>)}
   {[1,3,6].map((ring,i)=><g key={ring} className="satellite" stroke={['#ffdca1','#a6e9ff','#ffbaa0'][i]} strokeLinecap="round">
    {[0,1,2,3].map(k=><ellipse key={k} rx={410+ring*33} ry={208+ring*32} pathLength={100}
     strokeDasharray={k===0?'.02 99.98':(1.4*k)+' '+(100-1.4*k)}
     strokeWidth={k===0?5:2} opacity={k===0?1:.5/k}
     style={{animationDuration:28+i*9+'s',animationDelay:-[9,18,40][i]+'s'}}/>)}
   </g>)}
  </g>
 </svg>
}

// Rotate a trefoil tube into the drawing plane and draw cross sections.
export function Knot(){
 const point=(t:number)=>[Math.sin(t)+2*Math.sin(2*t),Math.cos(t)-2*Math.cos(2*t),-Math.sin(3*t)]
 const rings=sequence(136).map(i=>{
  const t=tau*i/136,[x,y,z]=point(t)
  const [dx,dy,dz]=point(t+.001).map((v,k)=>v-[x,y,z][k])
  const angle=180*Math.atan2(dy,dx)/Math.PI
  return {x,y,z,angle,scale:Math.abs(dz)/Math.hypot(dx,dy,dz)}
 }).sort((a,b)=>a.z-b.z)
 return <svg viewBox="-345 -330 690 650" className="knot" fill="none" stroke="currentColor" aria-hidden="true">
  <g opacity=".47" strokeDasharray="7 6"><circle r="298"/><circle r="160"/><path d="M0-330V320M-345 0H345"/></g>
  <g transform="translate(0 -28) rotate(-14)">
   {rings.map(({x,y,angle,scale},i)=><ellipse key={i} transform={'translate('+round(94*x)+' '+round(-94*y)+') rotate('+round(-angle)+')'} rx={round(54*scale)} ry="54" fill="var(--bg)" strokeWidth="1.3"/>)}
  </g>
  {[-1,1].flatMap(x=>[-1,1].map(y=><path key={x+':'+y} d={'M'+(x*315-12)+' '+y*290+'h24m-12 -12v24'} strokeWidth="2"/>))}
 </svg>
}

export function Wave(){
 const ref=useRef<SVGGElement>(null)
 return <svg viewBox="0 0 650 650" className="wave" aria-hidden="true"
  onPointerMove={e=>{
   const bounds=e.currentTarget.getBoundingClientRect()
   ref.current!.style.transform='rotate('+((e.clientX-bounds.left)/bounds.width-.5)*42+'deg)'
  }} onPointerLeave={()=>ref.current!.style.transform=''}>
  <defs><linearGradient id="silk" x1="10%" y1="0%" x2="70%" y2="100%">
    <stop stopColor="#2410a8"/><stop offset=".3" stopColor="#527bf0"/>
    <stop offset=".48" stopColor="#13958e"/><stop offset=".66" stopColor="#f99f65"/>
    <stop offset=".87" stopColor="#db2360"/><stop offset="1" stopColor="#311296"/>
  </linearGradient></defs>
  <g ref={ref} fill="none" stroke="url(#silk)" strokeWidth="1.2">
   {sequence(175).map(i=>{
    const t=i/174
    return <path key={i} d={'M'+(65+250*t)+' '+(360-250*t)+' C'+(-35+300*t)+' '+(20+540*t)+' '+(400+250*t)+' '+(-55+370*t)+' '+(550-50*t)+' '+(205+250*t)+' S'+(160+70*t)+' '+(840-330*t)+' '+(65+250*t)+' '+(360-250*t)+'Z'} />
   })}
  </g>
 </svg>
}

export function Sunset(){
 return <svg className="sunset" viewBox="0 0 480 280" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
  <defs><linearGradient id="dusk" x2="0" y2="1">
   <stop stopColor="#161446"/><stop offset=".48" stopColor="#9553aa"/><stop offset=".7" stopColor="#fc877a"/><stop offset="1" stopColor="#ffdf85"/>
  </linearGradient></defs>
  <rect width="480" height="280" fill="url(#dusk)"/>
  {sequence(95).map(i=><rect key={i} fill="#ffdabe" x={480*frac(i)} y={121*frac(i+400)} width="1" height="1"/>)}
  {sequence(76).map(i=>{
    const w=Math.round(Math.sqrt(38*38-(i-38)**2))
    return <rect key={i} x={246-w} y={116+i} width={2*w} height={i>39&&i%5===0?0:1} fill={i<28?'#fff2b0':'#ffca89'}/>
  })}
  {['#b45888','#783d81','#442971','#22194a','#100e31'].map((fill,k)=>
   <path key={fill} fill={fill} d={'M0 280 '+sequence(241).map(i=>'H'+i*2+'V'+Math.round(202+k*17-Math.abs(120-i)*.58+Math.sin(i/15+k)*16+Math.sin(i/6)*6-frac(i+k)*5)).join('')+'V280Z'}/>)}
  {sequence(82).map(i=>{
   const x=Math.floor(frac(i)*480),h=12+frac(i+500)*40
   return <g key={i} transform={'translate('+x+' '+(295-Math.abs(x-240)*.28-h)+')'} fill="#0b0b27">
    <rect width="2" height={h+30}/>
    {sequence(6).map(j=><path key={j} d={'M1 '+j*h/9+'l'+(3+j)+' '+h*.33+'h-'+(6+2*j)+'Z'}/>)}
   </g>
  })}
 </svg>
}
