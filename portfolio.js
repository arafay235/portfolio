const projects = catalog.projects.filter(project=>project.show !== false)
const timelines = catalog.timelines.filter(timeline=>timeline.show !== false)
const detail = $("detail")
const overlay = $("overlay")
const params = new URLSearchParams(location.search)
const projectURL = item => "index.html?project="+encodeURIComponent(item.id)
$("adminLink").hidden = !catalog.server
$("close").onclick = ()=>overlay.close()
overlay.onclick = event=>{
  if(event.target===overlay){
    const box=overlay.getBoundingClientRect()
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) overlay.close()
  }
}
function popup(label,mode){
  $("dialogTitle").textContent=label
  $("dialogBody").replaceChildren()
  overlay.className=mode
  overlay.showModal()
  overlay.scrollTop=0
  return $("dialogBody")
}
function enlarge(image){
  const photo=add(popup(image.alt||"Project image","lightbox"),"img","")
  photo.src=image.src
  photo.alt=image.alt||""
}

function track(project,event,detail=""){
  if(!catalog.telemetry || navigator.doNotTrack==="1" || navigator.globalPrivacyControl) return
  try{
    const session=sessionStorage.visitor || (sessionStorage.visitor=crypto.randomUUID())
    fetch("/api/telemetry",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},
      body:JSON.stringify({project:project.id,event,detail,session})}).catch(()=>{})
  }catch{}
}

function projectActions(parent,item){
  const buttons=add(parent,"div","","actions project-actions")
  function direct(container,name,url,kind,cls="button"){
    const a=add(container,"a",name+" ↗",cls,url)
    a.addEventListener("click",()=>track(item,kind,name))
    return a
  }
  if(item.url) direct(buttons,item.game?"Play now":item.action||"Live site",item.url,"Visit","button primary")
  function choices(links,label,title){
    if(!links?.length) return
    if(links.length===1 && label==="GitHub"){
      direct(buttons,links[0].label||label,links[0].url,label)
      return
    }
    add(buttons,"button",label+" ↓","button").onclick=()=>{
      const area=popup(title,"choose")
      for(const entry of links) direct(area,entry.label,entry.url,label)
    }
  }
  choices(item.repos,"GitHub","Select a repository")
  choices(item.downloads,"Download","Choose a download")
}

function displayCard(item,index){
  const card=add($("cards"),"a","","work-card",projectURL(item))
  const art=add(card,"div","","preview")
  if(item.image){
    const img=add(art,"img","")
    img.src=item.image
    img.alt=""
  }else add(art,"span",item.title.slice(0,2))
  const text=add(card,"div","","details")
  add(text,"small",[index===0?"Featured":"",item.semester].filter(Boolean).join("  /  "),"semester")
  add(text,"h3",item.title)
  add(text,"p",item.description)
  add(text,"span","View project  →","read")
}
function archive(){
  const box=popup("Project archive","archive")
  const field=add(box,"input","")
  field.type="search"
  field.placeholder="Search projects, semesters or keywords"
  field.setAttribute("aria-label","Search projects")
  const results=add(box,"div","")
  field.oninput=()=>{
    results.replaceChildren()
    const groups=new Map()
    for(const item of projects){
      const name=item.semester?.split(" · ")[0]||"Other"
      if(![item.title,item.semester,item.description,...item.blocks.map(b=>b.text)].join(" ").toLowerCase().includes(field.value.toLowerCase().trim()))continue
      if(!groups.has(name))groups.set(name,add(results,"div","","group"))
      const group=groups.get(name)
      if(!group.childElementCount)add(group,"small",name)
      add(group,"a",item.title+" →","",projectURL(item))
    }
    if(!groups.size)add(results,"p","No matching projects.")
  }
  field.oninput()
  field.focus()
}

function renderHome(){
  projects.slice(0,7).forEach(displayCard)
  $("archive").textContent="Project archive ("+projects.length+")"
  $("archive").onclick=archive
  $("archive").hidden=!projects.length
  if(!projects.length)add($("cards"),"p","No published projects yet.")
  for(const item of timelines)add($("logs"),"a",item.title+" · Progress log →","","index.html?timeline="+encodeURIComponent(item.id))
}
function openDetail(item,isTimeline){
  $("home").hidden=true
  detail.hidden=false
  $("backTop").href="#detail"
  document.querySelectorAll("header a[href^='#']").forEach(link=>{link.href="index.html"+link.hash})
  activeLink?.removeAttribute("aria-current")
  document.querySelector('nav a[href$="#projects"]').setAttribute("aria-current","location")
  const top=add(detail,"div","","row crumbs")
  add(top,"a","← All projects","","index.html#projects")
  if(!item){
    add(detail,"h1","Page unavailable")
    return
  }
  document.title=item.title+" | "+p.name
  const copy=add(top,"button","Copy link ↗")
  copy.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(location.href)
      copy.textContent="Copied ✓"
      setTimeout(()=>copy.textContent="Copy link ↗",2000)
    }catch{window.prompt("Copy this link",location.href)}
  }
  add(detail,"div",isTimeline?"Progress log · "+item.entries.length+" entries":item.semester||"Project","label")
  add(detail,"h1",item.title)
  if(isTimeline){
    const log=add(detail,"div","","timeline")
    for(const entry of item.entries){
      const row=add(log,"div","")
      add(row,"small",entry.date)
      add(row,"p",entry.note)
    }
    return
  }
  add(detail,"p",item.description,"lede")
  projectActions(detail,item)
  const grid=add(detail,"div","","reading")
  const outline=add(grid,"aside","")
  const content=add(grid,"article","","blocks")
  renderBlocks(content,item.blocks,enlarge)
  const headings=[...content.querySelectorAll("h2")]
  if(headings.length>1){
    add(outline,"small","On this page")
    const anchors=headings.map((h,i)=>{
      h.id="part-"+(i+1)
      return add(outline,"a",h.textContent,"","#"+h.id)
    })
    const mark=()=>{
      const selected=Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-1?headings.length-1:Math.max(0,headings.findLastIndex(h=>h.getBoundingClientRect().top<innerHeight*.4))
      anchors.forEach((a,i)=>a.classList.toggle("selected",i===selected))
    }
    window.addEventListener("scroll",mark,{passive:true})
    mark()
  }else outline.hidden=true
  const index=projects.indexOf(item)
  const previous=projects[index-1], next=projects[index+1]
  const pager=add(detail,"div","","row related")
  if(previous)add(pager,"a","← "+previous.title,"",projectURL(previous))
  if(next)add(pager,"a",next.title+" →","",projectURL(next))
  document.addEventListener("keydown",e=>{
    if(overlay.open || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat)return
    const to=e.key==="ArrowLeft"?previous:e.key==="ArrowRight"?next:null
    if(to)location.assign(projectURL(to))
  })
  track(item,"View")
}
if(params.has("project"))openDetail(projects.find(x=>x.id===params.get("project")),false)
else if(params.has("timeline"))openDetail(timelines.find(x=>x.id===params.get("timeline")),true)
else renderHome()

