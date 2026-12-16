"use client"
import Link from "next/link"
import {useState,useLayoutEffect,useRef} from "react"
import {Photo,useShop} from "./Menu"
import {shop,links,categories,products,available} from "@/data/shop"
let visited=false
export default function Navbar(){
const {show,bag,saved}=useShop()
const [open,set]=useState(false),[menu,setMenu]=useState<"hover"|"pinned"|null>(null),logo=useRef<HTMLAnchorElement>(null)

useLayoutEffect(()=>{
const scroll=()=>document.querySelector("header")?.classList.toggle("frost",scrollY>15)
scroll()
window.addEventListener("scroll",scroll)
return ()=>window.removeEventListener("scroll",scroll)
},[])
useLayoutEffect(()=>{
const mark=logo.current!
const header=mark.closest("header")!
header.dataset.ready="true"
if(visited)return
visited=true
if(location.pathname!=="/" || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches)return

// A sticky header creates a stacking context. Put both travelling elements above it.
const cover=document.createElement("button")
cover.className="welcome"
cover.setAttribute("aria-label","Skip introduction")
const copy=mark.cloneNode(true) as HTMLElement
copy.removeAttribute("href")
copy.setAttribute("aria-hidden","true")
cover.append(copy)
document.body.append(cover)
const rect=mark.getBoundingClientRect()
Object.assign(copy.style,{fontSize:getComputedStyle(mark).fontSize,position:"fixed",left:rect.left+"px",top:rect.top+"px",width:rect.width+"px",height:rect.height+"px"})
mark.style.visibility="hidden"
const start="translate("+(document.documentElement.clientWidth/2-rect.left-rect.width/2)+"px,"+(innerHeight/2-rect.top-rect.height/2)+"px) scale("+Math.min(3,document.documentElement.clientWidth*.76/rect.width)+")"
const flight=copy.animate([{transform:start,offset:0},{transform:start,offset:.26},{transform:"none"}],{duration:1500,easing:"cubic-bezier(.6,0,.25,1)"})
function finish(){
 mark.style.visibility=""
 cover.remove()
 window.removeEventListener("keydown",finish)
 window.removeEventListener("resize",finish)
 window.removeEventListener("scroll",finish)
}
cover.onclick=finish
flight.onfinish=finish
flight.oncancel=finish
window.addEventListener("keydown",finish)
window.addEventListener("resize",finish)
window.addEventListener("scroll",finish)
},[])
const mega=menu!==null
function close(){set(false);setMenu(null)}
function leaveMenu(){
 if(menu==="hover")setMenu(null)
}
return <>
<header onPointerLeave={leaveMenu} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close()}} onClick={e=>{if((e.target as HTMLElement).closest("a"))close()}} onKeyDown={e=>{if(e.key==="Escape")close()}}>
<Link className="logo" ref={logo} href="/">{shop.logo}</Link>
<nav onPointerOver={e=>{if((e.target as HTMLElement).closest("a"))leaveMenu()}}>
<button aria-expanded={mega} onPointerEnter={e=>{if(e.pointerType==="mouse"&&!mega)setMenu("hover")}} onClick={()=>setMenu(menu==="pinned"?null:"pinned")}>Menu ⌄</button><Link href="/custom">Build a cake</Link><Link href="/wedding">Weddings</Link><Link href="/about">Our story</Link></nav>
<div className="tools">{["Search","Favourites","Enquiry basket"].map((name,i)=><button key={name} aria-label={name} onClick={()=>{close();show(name)}}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={["M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0","M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z","M4 7h16l1 14H3ZM8 9V6a4 4 0 0 1 8 0v3"][i]}/></svg>{!!(i===1?saved.length:i===2?bag.length:0)&&<sup>{i===1?saved.length:bag.length}</sup>}</button>)}</div>
<Link className="btn order" href="/menu">Order ↗</Link><button className="toggle" aria-label="Navigation" aria-expanded={open} onClick={()=>{setMenu(null);set(!open)}}>{open?"×":"☰"}</button>
{(mega||open)&&<div className="mega">{open&&Object.entries(links).map(([n,url])=><Link key={n} href={url}>{n}</Link>)}<Link href="/menu">Full menu ↗</Link>{categories.map((c,i)=><Link key={c} href={"/menu/"+i}><Photo id={available("category-"+i)?"category-"+i:products.find(p=>p.category===c)!.id} alt={c}/>{c}</Link>)}</div>}
</header>{(mega||open)&&<button aria-label="Dismiss navigation" className="veil" onClick={close}/>}</>}
