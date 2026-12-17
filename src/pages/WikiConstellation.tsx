import {type CSSProperties,type ReactNode} from 'react'
import {Link} from 'react-router-dom'
import {FiArrowRight} from 'react-icons/fi'

type SubjectTile = {
 title:string
 path:string
 color:string
 art:ReactNode
}

const coreTiles:SubjectTile[] = [
 {
  title:'Maths',
  path:'maths/maths',
  color:'#e8edf2',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Golden spiral + wireframe polyhedron */}
   <g className="sketch-faint">
    <line x1="16" y1="86" x2="164" y2="86"/>
    <line x1="34" y1="14" x2="34" y2="94"/>
    <rect x="34" y="24" width="62" height="62"/>
    <rect x="96" y="24" width="38" height="38"/>
    <rect x="110" y="62" width="24" height="24"/>
   </g>
   <path className="sketch-main" d="M34 86 A62 62 0 0 1 96 24 A38 38 0 0 1 134 62 A24 24 0 0 1 110 86 A14 14 0 0 1 96 72 A9 9 0 0 1 105 63"/>
   <g className="sketch-bright">
    <polygon points="138,16 160,30 156,56 132,62 118,38"/>
    <line x1="138" y1="16" x2="140" y2="41"/>
    <line x1="160" y1="30" x2="140" y2="41"/>
    <line x1="156" y1="56" x2="140" y2="41"/>
    <line x1="132" y1="62" x2="140" y2="41"/>
    <line x1="118" y1="38" x2="140" y2="41"/>
   </g>
   <circle className="sketch-dot" cx="140" cy="41" r="2.6"/>
   <circle className="sketch-dot" cx="96" cy="24" r="2.2"/>
  </svg>
 },
 {
  title:'Physics',
  path:'physics/physics',
  color:'#ff3838',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Spacetime gravity well + orbital wave */}
   <g className="sketch-faint">
    <path d="M14 34 Q90 36 166 34"/>
    <path d="M18 48 Q72 52 90 88 Q108 52 162 48"/>
    <path d="M26 62 Q78 66 90 94 Q102 66 154 62"/>
    <path d="M44 26 Q78 52 90 94"/>
    <path d="M136 26 Q102 52 90 94"/>
    <path d="M68 24 Q84 56 90 94"/>
    <path d="M112 24 Q96 56 90 94"/>
   </g>
   <ellipse className="sketch-main" cx="90" cy="40" rx="54" ry="15" transform="rotate(-11 90 40)"/>
   <ellipse className="sketch-faint" cx="90" cy="40" rx="36" ry="10" transform="rotate(14 90 40)"/>
   <circle className="sketch-bright" cx="90" cy="40" r="11"/>
   <circle className="sketch-dot" cx="90" cy="40" r="4"/>
   <circle className="sketch-dot" cx="140" cy="30" r="2.6"/>
   <circle className="sketch-dot" cx="46" cy="49" r="2"/>
  </svg>
 },
 {
  title:'Chemistry',
  path:'chemistry/chemistry',
  color:'#56d9d4',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Molecular lattice + alchemical flask */}
   <g className="sketch-main">
    <polygon points="48,26 68,38 68,62 48,74 28,62 28,38"/>
    <polygon points="88,26 108,38 108,62 88,74 68,62 68,38"/>
    <line x1="68" y1="38" x2="88" y2="26"/>
    <line x1="48" y1="26" x2="48" y2="14"/>
    <line x1="28" y1="62" x2="16" y2="70"/>
   </g>
   <g className="sketch-faint">
    <circle cx="48" cy="50" r="11"/>
    <circle cx="88" cy="50" r="11"/>
   </g>
   <g className="sketch-bright">
    <path d="M132 18 L148 18 M136 18 L136 42 L119 76 Q116 84 124 84 L156 84 Q164 84 161 76 L144 42 L144 18"/>
    <path d="M124 68 Q140 62 156 68"/>
   </g>
   <circle className="sketch-dot" cx="137" cy="75" r="2.2"/>
   <circle className="sketch-dot" cx="145" cy="72" r="1.8"/>
   <circle className="sketch-dot" cx="140" cy="54" r="1.6"/>
   <circle className="sketch-dot" cx="48" cy="14" r="2.5"/>
  </svg>
 },
 {
  title:'Biology',
  path:'biology/biology',
  color:'#20f318',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Eukaryotic cell cross-section + branching leaf */}
   <ellipse className="sketch-main" cx="68" cy="54" rx="44" ry="34"/>
   <ellipse className="sketch-faint" cx="68" cy="54" rx="39" ry="29"/>
   <circle className="sketch-bright" cx="60" cy="50" r="13"/>
   <circle className="sketch-dot" cx="60" cy="50" r="4"/>
   <path className="sketch-faint" d="M84 40 C94 36 99 44 92 50 C85 56 80 46 84 40 Z"/>
   <path className="sketch-faint" d="M40 66 C48 62 54 70 46 74 C38 78 34 70 40 66 Z"/>
   <path className="sketch-main" d="M122 84 C122 50 138 24 162 18 C160 44 146 68 122 84 Z"/>
   <path className="sketch-bright" d="M122 84 C134 62 146 42 162 18"/>
   <path className="sketch-faint" d="M135 60 L150 54 M142 48 L134 38 M148 37 L157 34"/>
  </svg>
 },
 {
  title:'Neuroscience',
  path:'neuroscience/neuroscience',
  color:'#dc4eaa',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Cortical silhouette + pyramidal neuron */}
   <path className="sketch-main" d="M40 72 C24 70 20 52 28 38 C28 24 44 16 60 20 C72 14 90 18 96 30 C106 34 108 52 98 62 C92 70 80 70 72 68 L68 84"/>
   <path className="sketch-faint" d="M38 40 C48 34 56 42 64 36 C72 30 82 36 86 46 M44 56 C56 50 68 58 80 54 M58 24 C60 34 54 44 62 52"/>
   <g className="sketch-bright">
    <polygon points="136,42 146,58 126,58"/>
    <path d="M136 42 L136 18 M136 26 L124 16 M136 28 L149 18 M126 58 L114 68 M146 58 L159 66"/>
    <path d="M136 58 C136 74 148 76 156 86 M148 80 L162 80 M146 84 L138 92"/>
   </g>
   <circle className="sketch-dot" cx="136" cy="52" r="2.6"/>
   <circle className="sketch-dot" cx="62" cy="40" r="2.4"/>
  </svg>
 },
 {
  title:'Engineering',
  path:'engineering/engineering',
  color:'#9aa3ad',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Interlocking gears + truss bridge */}
   <g className="sketch-bright">
    <circle cx="54" cy="48" r="19" strokeDasharray="6 4"/>
    <circle cx="54" cy="48" r="13"/>
    <circle cx="54" cy="48" r="4"/>
   </g>
   <g className="sketch-main">
    <circle cx="88" cy="68" r="13" strokeDasharray="5 3.5"/>
    <circle cx="88" cy="68" r="8"/>
    <circle cx="88" cy="68" r="2.5"/>
   </g>
   <g className="sketch-main">
    <line x1="106" y1="74" x2="168" y2="74"/>
    <path d="M110 74 L124 36 L140 74 L154 36 L166 74"/>
    <line x1="124" y1="36" x2="154" y2="36"/>
   </g>
   <g className="sketch-faint">
    <line x1="20" y1="18" x2="164" y2="18" strokeDasharray="3 4"/>
    <line x1="20" y1="14" x2="20" y2="22"/>
    <line x1="164" y1="14" x2="164" y2="22"/>
   </g>
  </svg>
 }
]

const horizonTiles:SubjectTile[] = [
 {
  title:'AI',
  path:'ai/ai',
  color:'#4c6bff',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Attention lattice converging into geometric mind */}
   <g className="sketch-faint">
    <line x1="26" y1="26" x2="72" y2="22"/><line x1="26" y1="26" x2="72" y2="52"/><line x1="26" y1="26" x2="72" y2="82"/>
    <line x1="26" y1="52" x2="72" y2="22"/><line x1="26" y1="52" x2="72" y2="52"/><line x1="26" y1="52" x2="72" y2="82"/>
    <line x1="26" y1="78" x2="72" y2="22"/><line x1="26" y1="78" x2="72" y2="52"/><line x1="26" y1="78" x2="72" y2="82"/>
    <line x1="72" y1="22" x2="128" y2="52"/><line x1="72" y1="52" x2="128" y2="52"/><line x1="72" y1="82" x2="128" y2="52"/>
   </g>
   <g className="sketch-bright">
    <polygon points="128,20 158,52 128,84 98,52"/>
    <polygon points="128,33 145,52 128,71 111,52"/>
   </g>
   <circle className="sketch-dot" cx="128" cy="52" r="4"/>
   {[26,52,78].map(y=><circle key={'a'+y} className="sketch-dot" cx="26" cy={y} r="2.6"/>)}
   {[22,52,82].map(y=><circle key={'b'+y} className="sketch-dot" cx="72" cy={y} r="2.6"/>)}
  </svg>
 },
 {
  title:'Bioengineering',
  path:'bioengineering/bioengineering',
  color:'#7eb83b',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Double helix + bioprinted hex scaffold */}
   <path className="sketch-bright" d="M22 26 C44 26 48 78 70 78 C92 78 96 26 118 26"/>
   <path className="sketch-main" d="M22 78 C44 78 48 26 70 26 C92 26 96 78 118 78"/>
   <g className="sketch-faint">
    <line x1="32" y1="33" x2="32" y2="71"/>
    <line x1="46" y1="48" x2="46" y2="56"/>
    <line x1="60" y1="72" x2="60" y2="32"/>
    <line x1="78" y1="73" x2="78" y2="31"/>
    <line x1="94" y1="56" x2="94" y2="48"/>
    <line x1="108" y1="33" x2="108" y2="71"/>
   </g>
   <g className="sketch-main">
    <polygon points="142,26 156,34 156,50 142,58 128,50 128,34"/>
    <polygon points="142,58 156,66 156,82 142,90 128,82 128,66"/>
   </g>
   <circle className="sketch-dot" cx="142" cy="42" r="2.5"/>
   <circle className="sketch-dot" cx="142" cy="74" r="2.5"/>
  </svg>
 },
 {
  title:'Nanotechnology',
  path:'nanotech/nanotechnology',
  color:'#ffd60a',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Fullerene cage + atomic manipulator tip */}
   <g className="sketch-main">
    <polygon points="64,18 90,32 90,62 64,76 38,62 38,32"/>
    <polygon points="64,31 79,40 79,56 64,65 49,56 49,40"/>
   </g>
   <g className="sketch-faint">
    <line x1="64" y1="18" x2="64" y2="31"/><line x1="90" y1="32" x2="79" y2="40"/>
    <line x1="90" y1="62" x2="79" y2="56"/><line x1="64" y1="76" x2="64" y2="65"/>
    <line x1="38" y1="62" x2="49" y2="56"/><line x1="38" y1="32" x2="49" y2="40"/>
   </g>
   <g className="sketch-bright">
    <path d="M158 16 L132 48 L122 52 L134 58 L162 24"/>
    <line x1="122" y1="52" x2="108" y2="66"/>
   </g>
   <circle className="sketch-dot" cx="105" cy="70" r="3.4"/>
   <circle className="sketch-dot" cx="64" cy="48" r="2.6"/>
   <circle className="sketch-dot" cx="90" cy="32" r="2"/>
   <circle className="sketch-dot" cx="38" cy="62" r="2"/>
  </svg>
 },
 {
  title:'Neurotech',
  path:'neurotech/neurotech',
  color:'#b85ce0',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* BCI electrode chip + EEG signal waveform */}
   <g className="sketch-main">
    <rect x="26" y="30" width="38" height="38" rx="5"/>
    <rect x="35" y="39" width="20" height="20" rx="2"/>
    <path d="M34 30 V20 M45 30 V20 M56 30 V20 M34 68 V78 M45 68 V78 M56 68 V78 M26 39 H16 M26 49 H16 M26 59 H16"/>
   </g>
   <path className="sketch-bright" d="M64 49 L82 49 L90 26 L100 72 L110 34 L120 60 L128 49 L164 49"/>
   <path className="sketch-faint" d="M64 74 Q94 64 114 74 T164 74"/>
   <path className="sketch-faint" d="M64 26 Q94 18 116 26 T164 26"/>
   <circle className="sketch-dot" cx="45" cy="49" r="3"/>
   <circle className="sketch-dot" cx="90" cy="26" r="2.2"/>
   <circle className="sketch-dot" cx="100" cy="72" r="2.2"/>
  </svg>
 },
 {
  title:'Space Tech',
  path:'space-tech/space-tech',
  color:'#e95858',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Rocket trajectory + ringed world / Dyson arcs */}
   <circle className="sketch-main" cx="122" cy="56" r="20"/>
   <ellipse className="sketch-bright" cx="122" cy="56" rx="42" ry="11" transform="rotate(-18 122 56)"/>
   <path className="sketch-faint" d="M18 86 Q60 66 86 22" strokeDasharray="4 4"/>
   <g className="sketch-bright" transform="translate(86,22) rotate(32)">
    <path d="M0 -11 C5 -4 5 5 3 10 L-3 10 C-5 5 -5 -4 0 -11 Z"/>
    <path d="M-3 7 L-7 12 M3 7 L7 12"/>
   </g>
   <circle className="sketch-dot" cx="30" cy="24" r="1.8"/>
   <circle className="sketch-dot" cx="56" cy="18" r="1.4"/>
   <circle className="sketch-dot" cx="156" cy="22" r="1.8"/>
   <circle className="sketch-dot" cx="160" cy="82" r="1.4"/>
  </svg>
 },
 {
  title:'Environmental Engineering',
  path:'future/environmental-engineering/environmental-engineering',
  color:'#7ea89a',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Geodesic biosphere dome + clean water/wind cycle */}
   <path className="sketch-main" d="M36 78 A54 54 0 0 1 144 78 Z"/>
   <g className="sketch-faint">
    <path d="M56 78 Q90 34 124 78"/>
    <path d="M46 56 Q90 48 134 56"/>
    <line x1="90" y1="24" x2="90" y2="78"/>
   </g>
   <g className="sketch-bright">
    <path d="M26 86 Q58 78 90 86 T154 86"/>
    <path d="M74 78 C74 62 82 54 90 48 C98 54 106 62 106 78"/>
   </g>
   <circle className="sketch-dot" cx="90" cy="24" r="2.4"/>
   <circle className="sketch-dot" cx="56" cy="40" r="1.8"/>
   <circle className="sketch-dot" cx="124" cy="40" r="1.8"/>
  </svg>
 },
 {
  title:'Robotics',
  path:'robots/robotics',
  color:'#f58a0b',
  art:<svg viewBox="0 0 180 104" aria-hidden="true">
   {/* Articulated robotic hand & actuator arm reaching toward spark */}
   <g className="sketch-main">
    <path d="M24 88 L56 64 L82 64 L96 48"/>
    <rect x="74" y="48" width="28" height="24" rx="4"/>
    <path d="M102 52 L124 42 L138 36"/>
    <path d="M102 59 L128 54 L144 52"/>
    <path d="M102 66 L124 66 L136 68"/>
    <path d="M88 48 L96 34 L112 28"/>
   </g>
   <g className="sketch-faint">
    <circle cx="56" cy="64" r="7"/>
    <circle cx="88" cy="60" r="6"/>
    <circle cx="152" cy="30" r="12" strokeDasharray="3 4"/>
   </g>
   <circle className="sketch-dot" cx="56" cy="64" r="2.6"/>
   <circle className="sketch-dot" cx="124" cy="42" r="2.1"/>
   <circle className="sketch-dot" cx="128" cy="54" r="2.1"/>
   <circle className="sketch-dot" cx="152" cy="30" r="3.4"/>
  </svg>
 }
]

function AtlasGroup({section,tiles}:{section:'Core'|'Horizon',tiles:SubjectTile[]}){
 const slug=section.toLowerCase()
 return <div className="atlas-group">
  <div className="atlas-group-head">
   <Link className="atlas-hub-link" to={'/nexus/notes/-nexus#'+slug}>
    <span>{section}</span>
    <FiArrowRight aria-hidden="true"/>
   </Link>
   <span className="atlas-count">{tiles.length} domains</span>
  </div>
  <div className={'atlas-grid atlas-'+slug}>
   {tiles.map(tile=>
    <Link key={tile.path} className="atlas-tile" style={{'--c':tile.color} as CSSProperties}
     to={'/nexus/notes/'+slug+'/'+tile.path}>
     <div className="atlas-canvas">{tile.art}</div>
     <div className="atlas-footer">
      <span>{tile.title}</span>
      <FiArrowRight aria-hidden="true"/>
     </div>
    </Link>
   )}
  </div>
 </div>
}

export default function WikiConstellation(){
 return <div className="nexus-atlas" aria-label="Illustrated Nexus subject atlas">
  <AtlasGroup section="Core" tiles={coreTiles}/>
  <AtlasGroup section="Horizon" tiles={horizonTiles}/>
 </div>
}
