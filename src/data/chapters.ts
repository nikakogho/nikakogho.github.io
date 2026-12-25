export type TocItem = {id:string,label:string,sub?:boolean}
export const podcastTitle='Podcasts & channels I follow'
export const tocItems:TocItem[] = [
 {id:'bio',label:'Bio'},
 {id:'interests',label:'Interests'},
 {id:'transhumanism',label:'Transhumanism',sub:true},
 {id:'utopias',label:'Post-scarcity utopias',sub:true},
 {id:'lucid-dreaming',label:'Lucid dreaming',sub:true},
 {id:'warhammer',label:'Warhammer 40K',sub:true},
 {id:'wiki',label:'Second brain',sub:true},
 {id:'podcasts',label:podcastTitle,sub:true},
 {id:'reading',label:'Reading',sub:true},
 {id:'content',label:'Content',sub:true},
 {id:'urbex',label:'Urbex',sub:true},
 {id:'nonsense',label:'Nonsense projects',sub:true},
 {id:'books',label:'My bookshelf'},
 {id:'work',label:'Work'},
 {id:'teaching',label:'Teaching'}
]

export const videoTitle='Videos I have made'
export const neuroTitle='My (brief) journey in neurotech so far'
export const projectChapters=[
 {id:'experiments',label:'Science-y experiments',sub:true},
 {id:'constructions',label:'Random constructions',sub:true},
 {id:'cosplay',label:'Cosplay',sub:true}
]
export const desktopChapters:TocItem[]=tocItems.flatMap(item=>{
 switch(item.id){
  case 'books': return []
  case 'interests': return [item,{id:'neurotech',label:'Neurotech',sub:true}]
  case 'content': return [{...item,id:'videos',label:videoTitle}]
  case 'nonsense': return projectChapters
  default: return [item]
 }
})
export function desktopSection(section:string){
 if(section.startsWith('cosplay-'))return 'cosplay'
 if(section==='books')return 'reading'
 if(section==='content')return 'videos'
 return section
}
const destinations=[
 ...desktopChapters.map(item=>({...item,to:'/about?section='+item.id})),
 {id:'research',label:'Research',to:'/research'},
 {id:'blog',label:'Blog',to:'/blog'}
]
export const interestGroups=[
 {heading:'Interests',ids:['neurotech','lucid-dreaming','transhumanism','urbex','utopias','warhammer']},
 {heading:'Writing',ids:['research','blog']},
 {heading:'Projects',ids:['videos',...projectChapters.map(item=>item.id),'wiki']},
 {heading:'',ids:['reading','podcasts']}
].map(({heading,ids})=>({heading,items:ids.map(id=>destinations.find(item=>item.id===id)!)}))
