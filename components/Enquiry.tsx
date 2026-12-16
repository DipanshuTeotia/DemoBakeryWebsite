"use client"
import {useState} from "react"
import {Options,Photo,useShop} from "./Menu"
import {shop,available} from "@/data/shop"
import Link from "next/link"
const choices=[
 ["Shape","Round","Heart","Square"],["Size","500 g","1 kg","2 kg"],["Flavour","Vanilla","Chocolate","Strawberry"],["Frosting","Cream","Ganache","Berry"],["Toppings","Pearls","Cherries","Praline"]
]
const costs=[[0,120,80],[0,650,1800],[0,100,150],[0,140,120],[0,90,130]]
export default function Enquiry({title}:{title:string}){
 const custom=title==="Build a cake",contact=title==="Contact",basket=title==="Basket enquiry",corporate=title==="Corporate orders"
 const [step,S]=useState(0),[choice,C]=useState([0,0,0,0,0]),[msg,M]=useState(""),[info,I]=useState(""),[date,D]=useState(""),[name,N]=useState(""),[email,E]=useState(""),[qty,Q]=useState("")
 const {bag,notify}=useShop()
 const price=795+choice.reduce((a,x,i)=>a+costs[i][x],0)
 function setMin(input:HTMLInputElement|null){
 if(!input)return
 const today=new Date()
 input.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10)
 }
 const summary=custom?choice.map((x,i)=>choices[i][x+1]).join(" · ")+(msg?" · "+msg:"")+" · ₹"+price:basket?bag.map(l=>l.title+" ₹"+l.price).join(", "):info
 return <section className="request"><div className="request-head"><small>{step===2?"Demo complete":"Enquiries　/　0"+(step+1)+" of 02"}</small><h1>{title}</h1>
 <p>{step===2?"Your enquiry preview is ready.":step===1?"Review your choices and add your contact details.":custom?"Choose your layers and finish. Watch the estimate change as you go.":contact?"Ask about flavours, collection or a special request.":corporate?"Plan a gift for every desk, from the first ribbon to the last box.":basket?"Check your selection and choose a collection date.":"Tell us about your celebration, from guest count to the final flourish."}</p>
 </div>
 {step===2?<div role="status"><h2>Thank you, {name}.</h2><p>{summary} · {date}</p><p>This is a sample website. No message was sent or booking made.</p><Link href="/menu" className="btn">Back to menu</Link></div>:
 <div className="detail"><div>{custom?<div className="preview" aria-live="polite">
 <div className={"icing shape"+choice[0]} style={{background:["#fff4dc","#58281c","#f8a9ae"][choice[3]],color:choice[3]===1?"white":"#491e19",borderColor:["#d4a763","#682e21","#d47481"][choice[2]],transform:"scale("+(0.8+choice[1]*.1)+")"}}>
 {Array.from({length:12},(_,i)=><b key={i} style={{top:46+38*Math.sin(i*Math.PI/6)+"%",left:46+38*Math.cos(i*Math.PI/6)+"%",background:["#fff4de","#b31831","#bb7636"][choice[4]]}}/>)}<i>{msg||"Your cake"}</i></div>
 <h3>Estimate · ₹{price}</h3><p>{summary}</p></div>:contact?<><h3>{shop.address}</h3><p>{shop.hours}<br/>{shop.phone}<br/>{shop.email}</p><div className="actions">{["Call","WhatsApp"].map(c=><button className="btn" key={c} onClick={()=>notify(c+" demo · No contact made")}>{c}</button>)}</div><div className="map">⌖ Map placeholder</div></>:basket?<p>{summary||"Choose an item from the menu first."}</p>:<div className="photo"><Photo id={corporate?(available("corporate-box")?"corporate-box":"macarons"):(available("about")?"about":"rainbow")} alt={corporate?"Ribboned bakery gift box":"Piping buttercream onto a celebration cake"}/></div>}</div>
 <form onSubmit={e=>{e.preventDefault();S(step+1)}}><div className="request-step" aria-hidden="true"><span className={step===0?"current":""}>01 &nbsp; Details</span><span className={step===1?"current":""}>02 &nbsp; Review</span></div>
 {step===0?<>{custom?<>{choices.map(([label,...values],i)=><Options key={label} title={label} values={values} value={choice[i]} set={n=>C(choice.map((x,j)=>j===i?n:x))}/>)}<label>Cake message<input maxLength={26} value={msg} onChange={e=>M(e.target.value)}/></label></>:<>
 {!contact&&!basket&&<label>{corporate?"Number of boxes":"Guest count"}<input type="number" required min={1} value={qty} onChange={e=>Q(e.target.value)}/></label>}
 <label>{contact?"Your question":corporate?"Gifts, branding and delivery":basket?"Pickup notes (optional)":"Venue and cake style"}<textarea required={!basket} minLength={basket?0:3} value={info} onChange={e=>I(e.target.value)}/></label></>}
 <label>{contact?"Preferred reply date":"Required date"}<input type="date" required ref={setMin} value={date} onChange={e=>D(e.target.value)}/></label>
 {basket&&!bag.length?<Link href="/menu">Choose products ↗</Link>:<button className="btn">Continue →</button>}</>:<>
 <h3>Review your enquiry</h3><p>{summary} {qty&&" · "+qty} · {date} {basket&&info}</p>
 <label>Your name<input required pattern=".*\S.*" value={name} onChange={e=>N(e.target.value)}/></label>
 <label>Email<input required type="email" value={email} onChange={e=>E(e.target.value)}/></label>
 <div className="actions"><button type="button" className="outline" onClick={()=>S(0)}>Back</button><button className="btn">Finish demo</button></div></>}
 </form></div>}</section>
}
