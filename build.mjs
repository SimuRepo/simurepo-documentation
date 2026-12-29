import fs from 'node:fs'
import path from 'node:path'
import {marked} from 'marked'
process.chdir(import.meta.dirname)
let count=0

const files=['README.md',...['access','azure-devops','github','record','review','publish','learn','manage','help'].map(k=>'guides/'+k+'.md')]
const refs=[]
function check(source){
  if(/docs[\\/]internal|simurepo-(back-end|infrastructure|runner|front-end)|localhost|127\.0\.0\.1|[A-Z]:\\|client[_-]?secret|private key|bearer\s+\S+|\.tfstate|mermaid|SIM-\d+|[a-f0-9]{40}/i.test(source))
    throw Error('Review potentially private content')
}
function diagram(){throw Error('Unexpected block')}

const key=file=>path.basename(file,'.md')
const slug=text=>text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const ids=new Set(), links=[], sections=[], nav=[]
for(const file of files){
  if(fs.realpathSync(file)!==path.resolve(file)) throw Error('Unexpected source path '+file)
  const source=fs.readFileSync(file,'utf8')
  check(source)
  const id=key(file), title=source.match(/^# (.+)/m)?.[1]
  if(!title || ids.has(id)) throw Error(file)
  ids.add(id)
  const headings=[]
  let html=marked.parse(source,{walkTokens(token){
    if(['html','image'].includes(token.type)) throw Error('Unexpected markup in '+file)
    if(token.type!=='link') return
    const [url,anchor]=token.href.split('#')
    const target=url?path.posix.join(path.posix.dirname(file),url):file
    if(refs.includes(target)&&fs.existsSync(target)&&!anchor){token.href='../'+target;return}
    if(!files.includes(target)) throw Error('Unknown link '+target)
    const dest=key(target)+(anchor?'-'+anchor:'')
    links.push(dest)
    token.href='#'+dest
  }}).replace(/<h2>(.*?)<\/h2>/g,(_,text)=>{
    const dest=id+'-'+slug(text)
    if(ids.has(dest))throw Error(dest)
    ids.add(dest)
    headings.push('<a href="#'+dest+'">'+text+'</a>')
    return '<h2 id="'+dest+'">'+text+'</h2>'
  })
  for(const [block,encoded] of html.matchAll(/<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g)){
    const text=encoded.replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&')
    const figure=await diagram(text)
    html=html.replace(block,()=>figure)
  }
  if(html.includes('language-mermaid'))throw Error(file)
  nav.push('<div><a href="#'+id+'">'+(id==='README'?'Overview':title)+'</a><details><summary>Sections</summary>'+headings.join('')+'</details></div>')
  sections.push('<article id="'+id+'">'+html+'</article>')
}

for(const dest of links)if(!ids.has(dest))throw Error(dest)
const output=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>SimuRepo · PILOT · HELP CENTRE</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#1a3042;font:17px/1.65 "Segoe UI",sans-serif;background:#fcfdfd}
nav{position:fixed;inset:0 auto 0 0;width:300px;background:#102d38;color:white;padding:30px 24px;overflow:auto}
header{font-weight:700;font-size:26px}header:before{content:"";display:inline-block;border:7px solid #4bdfc2;border-radius:50%;width:12px;height:12px;margin-right:10px;vertical-align:-2px}
small{display:block;letter-spacing:2px;color:#81e2ce;font-size:11px;font-weight:700}
input{font:inherit;font-size:15px;width:100%;padding:10px 14px;border:0;border-radius:7px;margin:22px 0 12px}
nav div{padding:10px 0;border-bottom:1px solid #31505b}nav a,summary{display:block;color:#e8f5fa;font-size:15px;text-decoration:none;line-height:1.45}
summary{display:list-item;cursor:pointer;color:#acd0d2;font-size:12px}details a{padding:4px 10px;font-size:14px}
nav a:hover,nav a.active{color:#67f2d5;text-decoration:underline}
main{margin-left:300px;padding:0 6vw}article{max-width:920px;margin:auto;padding:50px 0 70px;border-bottom:2px solid #b0d9d1;overflow-wrap:anywhere}
h1,h2{line-height:1.15;letter-spacing:-.035em}h1{font-size:clamp(32px,4vw,52px);margin:0 0 28px}h2{margin-top:42px;scroll-margin-top:25px}
a{color:#00695f;font-weight:600;text-underline-offset:3px}code{background:#e7f2f1;padding:2px 4px;font-size:.9em}
table{border-collapse:collapse;width:100%;font-size:16px}th,td{padding:13px;text-align:left;border-bottom:1px solid #d4e2e7}th{background:#e4f3f0}
figure{margin:22px 0;overflow:auto;border:1px solid #cedfe1;border-radius:12px;background:white;padding:14px}figure svg{display:block;margin:auto}
figure.large svg{max-width:none!important;width:1300px}button{cursor:pointer;color:#00695f;border:0;border-radius:5px;background:#e4f3f0;padding:8px}
@media(max-width:800px){nav{position:static;width:auto;max-height:32vh;padding:14px 20px}main{margin:0;padding:0 5vw}article{padding:30px 0}table{display:block;overflow:auto}td,th{min-width:125px}}
@media print{nav,button{display:none}main{margin:0}article{break-before:page}figure{break-inside:avoid}}
@media(max-width:800px){nav{max-height:60vh}nav:not(.open) div{display:none}input{margin:12px 0 4px}}
</style><body><nav><header>SimuRepo</header><small>PILOT · HELP CENTRE</small>
<input type="search" aria-label="Search chapters" placeholder="Find a topic…"><output aria-live="polite"></output>${nav.join('')}</nav>
<main>${sections.join('')}</main>
<script>
const all=s=>Array.from(document.querySelectorAll(s))
const entries=all('nav div'), articles=all('article')
const index=articles.map(a=>a.textContent.toLowerCase())
const menu=document.querySelector('nav')
document.querySelector('input').onfocus=()=>menu.classList.add('open')
document.querySelector('input').oninput=e=>{
 menu.classList.add('open')
 const q=e.target.value.toLowerCase().trim()
 entries.forEach((item,i)=>item.hidden=!index[i].includes(q))
 document.querySelector('output').textContent=q?entries.filter(i=>!i.hidden).length+' matching chapters':''
}
function highlight(){
 const article=document.getElementById(location.hash.slice(1))?.closest('article')||articles[0]
 entries.forEach((el,i)=>el.firstChild.classList.toggle('active',articles[i]===article))
}
onhashchange=highlight
highlight()
all('figure button').forEach(b=>b.onclick=()=>{
 const big=b.parentElement.classList.toggle('large')
 b.setAttribute('aria-pressed',big)
 b.textContent=big?'Fit diagram':'Enlarge diagram'
})
</script></body></html>`
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',output)
if(process.argv.includes('--release')){
const site=fs.mkdtempSync('dist/public-')
fs.writeFileSync(site+'/index.html',output)
fs.writeFileSync(site+'/staticwebapp.config.json',JSON.stringify({globalHeaders:{
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
  'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'"
}}))
console.log(site)
}
console.log(files.length+' chapters, '+links.length+' internal links, '+count+' diagrams')
