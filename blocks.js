// Plain text and explicitly typed blocks keep author content separate from page markup.
function renderBlocks(parent, blocks, enlarge) {
  const make = (container,tag,text,cls) => {
    const el = document.createElement(tag)
    el.textContent = text || ""
    if(cls) el.className = cls
    container.append(el)
    return el
  }
  const link = (container,label,url)=>{
    if(!/^https?:\/\//i.test(url)) return make(container,"span",label)
    const a = make(container,"a",label+" ↗")
    a.href = url
    a.target = "_blank"
    a.rel = "noopener noreferrer"
    return a
  }
  const paragraph = (container,text)=>{
    const p = make(container,"p")
    const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/gi
    let start=0
    for(const match of text.matchAll(pattern)){
      p.append(text.slice(start,match.index))
      link(p,match[1],match[2])
      start = match.index+match[0].length
    }
    p.append(text.slice(start))
  }
  for(const b of blocks){
    if(b.type==="heading") make(parent,"h2",b.text)
    if(b.type==="text") paragraph(parent,b.text)
    if(b.type==="link") link(parent,b.text,b.url)
    if(["image","left","right"].includes(b.type)){
      const row=make(parent,"div","","illustrated "+b.type)
      const frame=make(row,enlarge?"button":"div","","frame")
      if(enlarge){
        frame.setAttribute("aria-label","Enlarge "+(b.alt||"image"))
        frame.onclick=()=>enlarge(b)
      }
      if(b.src){
        const photo=make(frame,"img")
        photo.src=b.src
        photo.alt=b.alt||""
      }
      if(b.type!=="image") paragraph(row,b.text)
    }
  }
}
