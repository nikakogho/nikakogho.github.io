export function openInterests(){
 const toggle=document.getElementById('interests-toggle')
 toggle?.focus({preventScroll:true})
 if(toggle?.getAttribute('aria-expanded')==='false')toggle.click()
}
