const $ = id => document.getElementById(id)
const themeButton = $("theme")
function showTheme(){
  const dark = themeChoice !== "light"
  document.documentElement.dataset.theme = dark ? "dark" : "light"
  themeButton.setAttribute("aria-pressed", String(dark))
  themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode"
}
themeButton.onclick = () => {
  themeChoice = document.documentElement.dataset.theme === "dark" ? "light" : "dark"
  showTheme()
  try { localStorage.setItem(themeKey, themeChoice) } catch {}
}
showTheme()

const p = profile
document.title = p.name + " | " + p.role
document.querySelector('meta[name="description"]').content=p.name+" · "+p.role+". "+p.intro
document.querySelectorAll("[data-name]").forEach(el => el.textContent = p.name)
$("role").textContent = p.role
$("intro").textContent = p.intro
$("bio").textContent = p.about
$("year").textContent = new Date().getFullYear()
function external(link){
  link.target = "_blank"
  link.rel = "noopener noreferrer"
}
const github = "https://github.com/" + p.github
$("github").hidden = $("repos").hidden = !p.github
$("github").href = github
external($("github"))
external($("repos"))
if (p.github) {
  $("repos").href = github + "?tab=repositories"
  $("repos").textContent = "All repositories ↗"
}
function add(parent, tag, text, cls = "", href) {
  const el = document.createElement(tag)
  el.textContent = text
  el.className = cls
  if (href) {
    el.href = href
    if (/^https?:/i.test(href)) external(el)
  }
  parent.append(el)
  return el
}
const icons = {
  LinkedIn: "M5 9v11M5 4v.5M10 9v11m0-6c0-6 9-7 9 0v6",
  Email: "M2 5h20v14H2z M2 6l10 7L22 6",
  Phone: "M3 3h5l2 5-3 2a17 17 0 0 0 7 7l2-3 5 2v5C11 22 2 13 3 3z",
  HTML: "M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18",
  CSS: "M3 4h18v16H3zM3 9h18M9 9v11",
  JavaScript: "M8 4H6Q5 4 5 7v2q0 3-3 3 3 0 3 3v2q0 3 1 3h2M16 4h2q1 0 1 3v2q0 3 3 3-3 0-3 3v2q0 3-1 3h-2",
  Git: "M6 3a2 2 0 1 0 .1 0M6 17a2 2 0 1 0 .1 0M18 5a2 2 0 1 0 .1 0M6 7v10M18 9q0 6-6 6t-6 3"
}
function icon(parent,name){
  if(name==="GitHub") return parent.append($("github").querySelector("svg").cloneNode(true))
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg")
  svg.setAttribute("viewBox","0 0 24 24")
  svg.setAttribute("aria-hidden","true")
  const path=document.createElementNS(svg.namespaceURI,"path")
  path.setAttribute("d",Object.hasOwn(icons,name)?icons[name]:icons.HTML)
  svg.append(path)
  parent.append(svg)
}
function contact(name,value,url){
  const link=add($("social"),"a","","channel",url)
  icon(add(link,"span","","symbol"),name)
  const text=add(link,"span","")
  add(text,"small",name)
  add(text,"strong",value)
  add(link,"span","↗").setAttribute("aria-hidden","true")
}
if(p.email) contact("Email",p.email,"mailto:"+p.email)
if(p.phone) contact("Phone",p.phone,"tel:"+p.phone.replace(/\s/g,""))
if(p.github) contact("GitHub","@"+p.github,github)
if(p.linkedin) contact("LinkedIn",p.name,p.linkedin)
if(p.github) add($("networks"),"a","GitHub ↗","",github)
if(p.linkedin) add($("networks"),"a","LinkedIn ↗","",p.linkedin)
$("copy").hidden=!p.email
if(!$("social").childElementCount)$("contact").querySelector("p").textContent="Contact information is currently unavailable."
let copyReset
$("copy").onclick=async()=>{
  try {
    await navigator.clipboard.writeText(p.email)
    $("copy").textContent="Email copied ✓"
    clearTimeout(copyReset)
    copyReset=setTimeout(()=>$("copy").textContent="Copy email address",2200)
  } catch {
    window.prompt("Copy email address",p.email)
  }
}
const uses={HTML:"Page structure",CSS:"Responsive layouts",JavaScript:"Interactivity",Git:"Version control"}
$("skills").parentElement.hidden=!p.skills.length
for(const skill of p.skills){
  const tile=add($("skills"),"div","","tool")
  icon(tile,skill)
  add(tile,"strong",skill)
  if(Object.hasOwn(uses,skill)) add(tile,"span",uses[skill])
}
for(const c of p.certificates.filter(c=>c.show!==false)){
  const card=add($("credentials"),c.url?"a":c.image?"button":"article","","credential",c.url)
  if(c.image&&!c.url)card.onclick=()=>enlarge({src:c.image,alt:c.title})
  if(c.image){
    const photo=add(card,"img","","certificate-image")
    photo.src=c.image
    photo.alt=c.title
    photo.loading="lazy"
  }else{
    const art=add(card,"div","","paper")
    art.setAttribute("aria-hidden","true")
    const sheet=add(art,"div","","sheet")
    add(sheet,"span",c.sample?"SAMPLE":"CERTIFICATE")
    add(sheet,"b",c.title)
    add(sheet,"i","")
    add(sheet,"div","✦","seal")
  }
  add(card,"h3",c.title+(c.url?" ↗":""))
  add(card,"small",[c.sample&&c.issuer!=="Sample certificate"?"Sample":null,c.issuer,c.date].filter(Boolean).join(" · "))
}
if(!$("credentials").childElementCount) add($("credentials"),"p","No certificates posted yet.")
function menu(open){
  $("links").classList.toggle("open",open)
  $("menu").setAttribute("aria-expanded",open)
}
$("menu").onclick = () => menu(!$("links").classList.contains("open"))
$("links").onclick = () => menu(false)
document.addEventListener("keydown", e => {if(e.key === "Escape") menu(false)})
// Track the section near the top third of the reading area, including short final sections.
const navigation = [...$("links").querySelectorAll("a")].map(link => ({
  link, section: $(link.hash.slice(1))
}))
const header = document.querySelector("header")
let activeLink, scheduled = false
function updateNavigation(){
  scheduled = false
  $("jump").hidden = scrollY < 480
  if($("home").hidden) return
  const marker = header.offsetHeight + (innerHeight - header.offsetHeight) * .31
  const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1
  let current = navigation[0].link
  for(const {link,section} of navigation){
    if(atBottom || section.getBoundingClientRect().top <= marker) current = link
  }
  if(activeLink === current) return
  activeLink?.removeAttribute("aria-current")
  current.setAttribute("aria-current","location")
  activeLink = current
}
function scheduleNavigation(){
  if(!scheduled) requestAnimationFrame(updateNavigation)
  scheduled = true
}
window.addEventListener("scroll",scheduleNavigation,{passive:true})
window.addEventListener("resize",scheduleNavigation)
window.addEventListener("pageshow",scheduleNavigation)
$("jump").onclick = ()=>window.scrollTo({top:0})
const resize = new ResizeObserver(scheduleNavigation)
document.querySelectorAll("main").forEach(main=>resize.observe(main))
updateNavigation()
