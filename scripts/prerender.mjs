import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const vite = await createServer({
  appType: 'custom', ssr: {resolve:{externalConditions:['node','module-sync']}}, configFile: false, esbuild: { jsx: 'automatic' },
  optimizeDeps: { noDiscovery: true }, server: { watch:null, middlewareMode: true, hmr: false }
})
const load = name => vite.ssrLoadModule('/src/' + name)
const origin = 'https://nikakogho.github.io'
const template = readFileSync('dist/index.html', 'utf8')
const urls = new Set()
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function emit(path, {title, description, article}, element) {
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path) || urls.has(path)) throw Error('Invalid or duplicate route: '+path)
  urls.add(path)
  const url = origin + path + (path === '/' ? '' : '/')
  const markup = renderToStaticMarkup(h(StaticRouter, {location:path}, element))
  const text = escape((description || title).replace(/\s+/g,' ').trim().slice(0,200))
  const meta = {'og:title':escape(title),'twitter:title':escape(title),'og:url':url,
    'og:type':article?'article':'website',description:text,'og:description':text,'twitter:description':text}
  const html = template.replace(/<title>.*?<\/title>/,()=>'<title>'+escape(title)+'</title>')
    .replace(/<link rel="canonical" href="[^"]+"/, '<link rel="canonical" href="'+url+'"')
    .replace(/<meta\s+(?:property|name)="([^"]+)"\s+content="[^"]*"/g,(tag,key)=>
      Object.hasOwn(meta,key)?tag.slice(0,tag.indexOf('content='))+'content="'+meta[key]+'"':tag)
    .replace('<div id="root"></div>',()=>'<div id="root"><noscript><main>'+markup.replace(/<\/noscript/gi,'&lt;/noscript')+'</main></noscript></div>')
  const file = 'dist'+(path==='/'?'':path)+'/index.html'
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,html)
}
try {
  const {ROUTE_META,chapters,postMeta,noteMeta} = await load('data/routes.ts')
  const {getAllBlogPosts} = await load('utils/blogHelper.tsx')
  const {getAllResearchPosts} = await load('utils/researchHelper.tsx')
  const {default:Projects,projects} = await load('pages/ProjectsPage.tsx')
  const {default:Entry} = await load('components/Entry.tsx')
  const {default:About} = await load('pages/AboutStudies.tsx')
  const {default:Home} = await load('pages/HomePage.tsx')
  const {default:Blog} = await load('pages/BlogListPage.tsx')
  const {default:Research} = await load('pages/ResearchListPage.tsx')
  for (const [path,page] of Object.entries({'/':Home,'/about':About,'/projects':Projects,'/blog':Blog,'/research':Research})) {
    emit(path, ROUTE_META[path], h(page))
  }
  for (const {id} of chapters) {
    emit('/about/'+id,ROUTE_META['/about/'+id],h(About))
  }
  for (const [kind,posts] of Object.entries({blog:getAllBlogPosts(),research:getAllResearchPosts(),projects})) {
    for (const post of posts) {
      emit('/'+kind+'/'+post.slug,postMeta(post),h(Entry,{post,kind}))
    }
  }
  const {default:Markdown} = await load('components/MarkdownRenderer.tsx')
  const {allNexusNotes} = await load('data/nexusNotes.ts')
  const index = h('ul',null,allNexusNotes.map(n=>h('li',{key:n.fullPath},h('a',{href:'/nexus/notes/'+n.fullPath},n.displayName))))
  for (const path of ['/nexus','/nexus/graph']) emit(path,ROUTE_META[path],index)
  for (const {fullPath,displayName,moduleKey} of allNexusNotes) {
    const markdown = readFileSync('.'+moduleKey,'utf8')
    emit('/nexus/notes/'+fullPath,noteMeta(displayName),
      h('article',null,h('h1',null,displayName),h(Markdown,{markdown,currentNotePath:fullPath,allVaultNotes:allNexusNotes,vaultId:'Nexus'})))
  }
  writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
    [...urls].map(path=>'<url><loc>'+origin+path+(path==='/'?'':'/')+'</loc></url>').join('\n')+'</urlset>')
  console.log('Prerendered '+urls.size+' pages')
} finally {
  await vite.close()
}
