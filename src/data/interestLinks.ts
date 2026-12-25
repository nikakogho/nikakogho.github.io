import {TbAtom2,TbBrain,TbFlask,TbMathFunction,TbLeaf,TbSettings,TbCpu,TbDna,TbHexagons,TbCircuitCell,TbRobot,TbRocket,TbWorld} from 'react-icons/tb'
type Card={title:string,by:string,url:string,image:string}
type CollageArt={src:string,alt:string}
const video='https://www.youtube.com/watch?v=UWJwksQClcM'
const treesVideo='https://www.youtube.com/watch?v=EU_obsIUCwc'
const channel='https://www.youtube.com/@Playground_Of_Tomorrow/'
const cloudCover='https://drive.google.com/thumbnail?id=1az1BzbF2v3JRJIDW7bCgHGEONEuzxOJN&sz=w2000'
const better={title:'Better Futures',by:'Forethought',url:'https://www.forethought.org/research/introducing-better-futures',image:'/ink-study.webp'}
const culture={title:'The Culture',by:'Iain M. Banks',url:'https://www.hachettebookgroup.com/series/culture/',image:'/covers/culture-series-consider-phleba.jpeg'}
const alignment={title:'AI alignment',by:'Nexus',url:'/nexus/notes/horizon/ai/ai-alignment/ai-alignment',image:'/lattice.webp'}
const battleArt:CollageArt[]=Array.from({length:6},(_,i)=>({
 src:'/wh40k/wh40k-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Warhammer 40K photograph '+(i+1)
}))
const urbexArt:CollageArt[]=Array.from({length:17},(_,i)=>({
 src:'/urbex/urbex-'+String(i+1).padStart(2,'0')+'.jpg',
 alt:'Urban exploration photograph '+(i+1)
}))

const nonsenseMain:Card[]=[
 {title:'Playground of Tomorrow',by:'YouTube',url:channel,image:'/aperture.webp'},
 {title:'Projects',by:'Builds & experiments',url:'/projects',image:cloudCover}
]

const paths:Record<string,Card[]>={
 trans:[
  {title:'Story of My (Failed) Magnet Implants',by:'YouTube',url:video,image:'/hand.webp'},
  {title:'Using focus to grow trees',by:'YouTube',url:treesVideo,image:'https://i.ytimg.com/vi/EU_obsIUCwc/mqdefault.jpg'}
 ],
 worlds:[culture,
 {title:'Fun Theory',by:'Eliezer Yudkowsky',url:'https://www.lesswrong.com/posts/K4aGvLnHvYgX9pZHS/the-fun-theory-sequence',image:'/covers/fun-theory.png'},
 {title:'Deep Utopia',by:'Nick Bostrom',url:'https://nickbostrom.com/deep-utopia/',image:'/covers/deep-utopia.jpeg'},better],
 means:[alignment,better]
}

const subjects={
 Core:[
  ['Maths',TbMathFunction,'maths/maths','#f4f4f4',53,10],
  ['Physics',TbAtom2,'physics/physics','#ff1717',70,8],
  ['Chemistry',TbFlask,'chemistry/chemistry','#56d9d4',87,12],
  ['Biology',TbLeaf,'biology/biology','#20f318',89,28],
  ['Neuroscience',TbBrain,'neuroscience/neuroscience','#dc4eaa',74,40],
  ['Engineering',TbSettings,'engineering/engineering','#9aa3ad',54,37]
 ],
 Horizon:[
  ['AI',TbCpu,'ai/ai','#2b4bff',51,57],
  ['Bioengineering',TbDna,'bioengineering/bioengineering','#6c9c33',68,54],
  ['Nanotechnology',TbHexagons,'nanotech/nanotechnology','#ffd60a',87,56],
  ['Neurotech',TbCircuitCell,'neurotech/neurotech','#ad48d8',89,72],
  ['Space Tech',TbRocket,'space-tech/space-tech','#e95858',87,88],
  ['Environmental Engineering',TbWorld,'future/environmental-engineering/environmental-engineering','#7ea89a',65,90],
  ['Robotics',TbRobot,'robots/robotics','#f58a0b',52,75]
 ]
} as const

export {paths,subjects,battleArt,urbexArt,nonsenseMain,alignment,video,culture}
