// Only local development can override the selected desktop design.
const query=new URLSearchParams(import.meta.env.DEV?location.search:'')
const shortlist=[0,2,3,7]
const value=Number(query.get('v')??3)
export const variant=Number.isInteger(value)&&value>0&&value<=10?value:0

const choice=Number(query.get('cut')??3)
export const cut=variant===3&&Number.isInteger(choice)&&choice>=1&&choice<=5?choice:0
const option=Number(query.get('index'))
export const indexDesign=option===2||option===3?option:1
export const stylesReady=variant?import('./variants.css').then(async()=>{if(cut)await import('./cuts.css');if(cut===3)await import('./indexes.css')}):undefined
if(cut)document.documentElement.dataset.cut=String(cut)
if(variant)document.documentElement.dataset.variant=String(variant)
if(import.meta.env.DEV){
 window.addEventListener('keydown',event=>{
  if(!event.altKey||event.ctrlKey||event.metaKey||!['ArrowUp','ArrowDown'].includes(event.key))return
  event.preventDefault()
  const url=new URL(location.href)
  const step=event.key==='ArrowDown'?1:-1
  const index=(Math.max(0,shortlist.indexOf(variant))+step+shortlist.length)%shortlist.length
  url.searchParams.set('v',String(shortlist[index]))
  location.assign(url)
 })
}
