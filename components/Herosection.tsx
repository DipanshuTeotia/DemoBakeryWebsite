"use client"
import Link from "next/link"
import {useRef,useEffect,useState} from "react"
import {products,available} from "@/data/shop"
import {Photo,Order} from "./Menu"
export default function Hero(){
const [index,set]=useState(0),root=useRef<HTMLElement>(null)
const drag=useRef<{x:number,y:number}|null>(null)
const p=products[index],step=(n:number)=>set(i=>(i+n+3)%3)
useEffect(()=>{
const el=root.current!
const scroll=()=>el.style.setProperty("--y",Math.min(scrollY*.055,38)+"px")
window.addEventListener("scroll",scroll,{passive:true})
return ()=>window.removeEventListener("scroll",scroll)
},[])
return <section ref={root} className="hero" aria-label="Signature cakes" tabIndex={0} onKeyDown={e=>{if((e.target as HTMLElement).closest("dialog"))return;if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}} onPointerDown={e=>{
 if((e.target as HTMLElement).closest("button,a,dialog"))return
 drag.current={x:e.clientX,y:e.clientY}
 e.currentTarget.setPointerCapture(e.pointerId)
}} onPointerMove={e=>{
 const el=e.currentTarget,r=el.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
 el.style.setProperty("--x",x*20+"px")
 el.style.setProperty("--rx",-y*9+"deg")
 el.style.setProperty("--ry",x*13+"deg")
 el.style.setProperty("--spot",50+x*75+"% "+(50+y*75)+"%")
}} onPointerUp={e=>{
 if(drag.current!==null&&Math.abs(e.clientX-drag.current.x)>Math.max(55,Math.abs(e.clientY-drag.current.y)))step(e.clientX<drag.current.x?1:-1)
 drag.current=null
}} onPointerCancel={()=>drag.current=null}>
<div className="copy"><small>Signature cakes　 /　 0{index+1}</small><div key={index} aria-live="polite"><h1 className={index?"long-name":undefined}>{p.name.split(" ")[0]}<br/><i>{p.name.split(" ").slice(1).join(" ")}</i></h1><p>{p.description}</p></div><div className="cost">₹{p.price} <span> / {p.unit}</span></div><div className="actions"><Order item={p}/><Link href="/menu" className="menu-link">View menu</Link></div></div>
<div className={"showpiece scene"+index}>
<div className="seal" aria-hidden="true">Small<br/>batch</div><div className="arch"><div className="art"><div key={p.id}><Photo hero id={available("hero-"+p.id)?"hero-"+p.id:p.id} alt={p.name+" cake on a pedestal"}/></div></div></div>
</div><div className="controls"><button aria-label="Previous cake" onClick={()=>step(-1)}>←</button>{products.slice(0,3).map((x,i)=><button className="thumb" key={x.id} aria-label={"Show "+x.name} aria-pressed={index===i} onClick={()=>set(i)}><Photo id={x.id} alt=""/></button>)}<span className="progress"><b style={{transform:"translateX("+index*100+"%)"}}/></span><button aria-label="Next cake" onClick={()=>step(1)}>→</button></div></section>}
export function Frame(){
const el=useRef<HTMLDivElement>(null),[n,set]=useState(0),[paused,pause]=useState(false)
useEffect(()=>{
if(paused||matchMedia("(prefers-reduced-motion: reduce)").matches)return
let timer:ReturnType<typeof setInterval>
const obs=new IntersectionObserver(([entry])=>{clearInterval(timer);if(entry.intersectionRatio>=.35)timer=setInterval(()=>set(x=>(x+1)%12),750)},{threshold:.35})
obs.observe(el.current!)
return ()=>{obs.disconnect();clearInterval(timer)}
},[paused])
const bites=[[77,31],[52,25],[26,32],[22,52],[28,70],[49,63],[49,44],[73,51],[75,71]]
return <div><div className="frame" ref={el}><svg viewBox="0 0 100 100" role="img" aria-label="Red velvet cake disappearing bite by bite"><defs><clipPath id="frosting"><path d="M0 0H100V100H0Z"/></clipPath><mask id="bite"><rect width="100" height="100" fill="white"/><g clipPath="url(#frosting)">{bites.slice(0,n).map(([x,y],i)=><g key={i}>{[0,1,2,3,4,5].map(j=><circle key={j} cx={x+9*Math.cos(j*Math.PI/3)} cy={y+9*Math.sin(j*Math.PI/3)} r="11"/>)}</g>)}</g></mask></defs><image href="/cake/red-velvet-isolated.webp" width="100" height="100" style={{clipPath:"inset(0 0 9%)"}} mask="url(#bite)"/>{n>0&&n<=9&&<g key={n} className="crumb">{[-5,0,6].map(x=><circle key={x} cx={bites[n-1][0]+x} cy={bites[n-1][1]+x} r=".85" fill="#eab676"/>)}</g>}</svg>{n>=9&&<Link href="/menu">Too good to last.<br/>Order yours ↗</Link>}</div><button className="motion" onClick={()=>pause(!paused)}>{paused?"Resume animation":"Pause animation"}</button></div>}

