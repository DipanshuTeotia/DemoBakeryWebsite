"use client"
import Image from "next/image"
import Link from "next/link"
import {createContext,useContext,useState,useEffect,useRef,ReactNode} from "react"
import {products,Product,categories,available,shop} from "@/data/shop"

type Line={title:string,price:number}
type Store={saved:string[],save:(id:string)=>void,bag:Line[],add:(line:Line)=>void,remove:(i:number)=>void,show:(name:string)=>void,notify:(s:string)=>void}
export const StoreContext=createContext<Store>(null!)
export const useShop=()=>useContext(StoreContext)
export function Provider({children}:{children:ReactNode}){
 const [saved,S]=useState<string[]>([]),[bag,B]=useState<Line[]>([]),[panel,show]=useState(""),[toast,notify]=useState("")
 useEffect(()=>{
  const restore=()=>{try{
   const data=JSON.parse(localStorage.getItem("crumb-store")||"{}")
   if(Array.isArray(data.saved))S(data.saved)
   if(Array.isArray(data.bag))B(data.bag)
  }catch{}}
  queueMicrotask(restore)
  window.addEventListener("storage",restore)
  return ()=>window.removeEventListener("storage",restore)
 },[])
 function update(s:string[],b:Line[]){
  S(s);B(b)
  try{localStorage.setItem("crumb-store",JSON.stringify({saved:s,bag:b}))}catch{}
 }
 function save(id:string){
  const has=saved.includes(id)
  update(has?saved.filter(x=>x!==id):[...saved,id],bag)
  notify(has?"Removed from favourites":"Saved to favourites")
 }
 function add(l:Line){update(saved,[...bag,l]);show("Enquiry basket")}
 useEffect(()=>{const timer=setTimeout(()=>notify(""),2400);return ()=>clearTimeout(timer)},[toast])
 return <StoreContext.Provider value={{saved,save,bag,add,remove:i=>update(saved,bag.filter((_,j)=>i!==j)),show,notify}}>
 {children}
 {panel&&<Modal title={panel} close={()=>show("")} drawer>
 {panel==="Enquiry basket"?<Basket/>:panel==="Search"?<Search/>:panel==="Favourites"?<>{saved.length?<div className="tiles">{products.filter(p=>saved.includes(p.id)).map(p=><Card key={p.id} p={p}/>)}</div>:<p>Tap a heart to keep your picks here.</p>}<Link className="btn" href="/menu">Explore menu</Link></>:<p>{panel} is a sample social profile. No external page will open.</p>}
 </Modal>}
 {toast&&<div className="toast" role="status">{toast}</div>}
 </StoreContext.Provider>
}
export function Modal({title,children,close,drawer=false}:{title:string,children:ReactNode,close:()=>void,drawer?:boolean}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=ref.current!;d.showModal();return ()=>d.close()},[])
 return <dialog className={drawer?"drawer":"popup"} ref={ref} aria-label={title} onCancel={close} onClick={e=>{if((e.target as HTMLElement).closest("a")||e.target===ref.current)close()}}>
 <div className="inside"><div className="row"><h2>{title}</h2><button className="circle" aria-label="Close" onClick={close}>×</button></div>{children}</div></dialog>
}
function Basket(){
 const {bag,remove}=useShop()
 return <>{bag.map((l,i)=><div className="row line" key={i}><span>{l.title}<br/>₹{l.price}</span><button className="circle" aria-label={"Remove "+l.title} onClick={()=>remove(i)}>−</button></div>)}
 {bag.length?<><h3>Estimate · ₹{bag.reduce((n,l)=>n+l.price,0)}</h3><Link className="btn" href="/enquiry">Enquire about these items ↗</Link></>:<p>Your basket is empty.</p>} <Link className="outline" href="/menu">Browse menu</Link></>
}
function Search(){
 const [q,set]=useState("")
 return <><input aria-label="Search products" placeholder="Search cakes, breads, gifts…" value={q} onChange={e=>set(e.target.value)}/>
 {products.filter(p=>matches(p,q)).slice(0,12).map(p=><Link className="result" key={p.id} href={"/product/"+p.id}><Photo id={available("product-"+p.id)?"product-"+p.id:p.id} alt={p.name}/>{p.name} · ₹{p.price}</Link>)}
 {!products.some(p=>matches(p,q))&&<p>No matches. Try chocolate or coffee.</p>}</>
}
function matches(p:Product,q:string){return (p.name+" "+p.category).toLowerCase().includes(q.trim().toLowerCase())}
export function Photo({id,alt,hero=false}:{id:string,alt:string,hero?:boolean}){
 const [failed,set]=useState(false)
 if(failed||!available(id))return <span className={"paper tone"+(id.length%5)} aria-hidden="true"><i>✳</i>{alt}<small>{shop.name}</small></span>
 return <Image src={"/cake/"+id+".webp"} alt={alt} width={1200} height={1200} sizes={hero?"(max-width:740px) 100vw, 55vw":"(max-width:740px) 90vw, 33vw"} preload={hero} onError={()=>set(true)}/>
}
export function Heart({p}:{p:Product}){
 const {saved,save}=useShop()
 return <button className="circle heart" aria-label={"Favourite "+p.name} aria-pressed={saved.includes(p.id)} onClick={()=>save(p.id)}>{saved.includes(p.id)?"♥":"♡"}</button>
}
export function Details({p,quick=false,close}:{p:Product,quick?:boolean,close?:()=>void}){
 const [size,P]=useState(0),[taste,T]=useState(0),{add}=useShop()
 const sizes=p.category==="Cakes"?["500 g","1 kg","1.5 kg"]:[p.unit,"Double","Triple"]
 const extra=["Breads","Savouries"].includes(p.category)?"Garlic & herb":p.category==="Beverages"?"Vanilla syrup":"Dark chocolate"
 const price=(p.price+50*taste)*(size+1)
 return <div className="detail"><div className="photo"><Photo id={available("product-"+p.id)?"product-"+p.id:p.id} alt={p.name}/></div><div><small>{p.category} · {p.eggless?"Eggless":"Contains egg"}</small><p>{p.description}</p>
 <Options title="Size" values={sizes} value={size} set={P}/><Options title="Flavour" values={["Original",extra]} value={taste} set={T}/>
 <div className="actions"><button className="btn" onClick={()=>{close?.();add({title:p.name+" · "+sizes[size]+(taste?" · "+extra:""),price})}}>Add to basket · ₹{price}</button><Heart p={p}/></div>
 {quick&&<Link href={"/product/"+p.id}>Full details ↗</Link>}</div></div>
}
export function Options({title,values,value,set}:{title:string,values:string[],value:number,set:(n:number)=>void}){
 return <fieldset><legend>{title}</legend><div className="chips">{values.map((v,i)=><button key={v} type="button" aria-pressed={i===value} onClick={e=>{set(i);if(title==="Category")e.currentTarget.scrollIntoView({block:"nearest",inline:"center"})}}>{v}</button>)}</div></fieldset>
}
export function Order({item,label="Order now"}:{item:Product,label?:string}){
 const [open,set]=useState(false)
 return <><button className="btn" onClick={()=>set(true)}>{label}</button>{open&&<Modal title={item.name} close={()=>set(false)}><Details quick p={item} close={()=>set(false)}/></Modal>}</>
}
export function Card({p}:{p:Product}){
 return <article><Link href={"/product/"+p.id}><div className="photo" aria-hidden="true"><Photo id={available("product-"+p.id)?"product-"+p.id:p.id} alt={p.name}/></div><h3>{p.name}</h3></Link><Heart p={p}/><div className="row"><span>₹{p.price} · {p.unit}{p.eggless&&" · Eggless"}</span><Order label="Quick view" item={p}/></div></article>
}
export default function Menu({featured=false,initial="All"}:{featured?:boolean,initial?:string}){
 const [q,Q]=useState(""),[cat,C]=useState(initial),[egg,E]=useState(false),[sort,S]=useState(0),[limit,L]=useState(12),[fav,F]=useState(false),{saved}=useShop()
 const list=featured?products.slice(0,3):products.filter(p=>matches(p,q)&&(cat==="All"||cat===p.category)&&(!egg||p.eggless)&&(!fav||saved.includes(p.id))).sort((a,b)=>sort===1?a.price-b.price:sort===2?b.price-a.price:sort===3?a.name.localeCompare(b.name):0)
 return <>{!featured&&<div className="filters">
 <input type="search" placeholder="Find a favourite…" aria-label="Search menu" value={q} onChange={e=>Q(e.target.value)}/>
 <Options title="Category" values={["All",...categories]} value={["All",...categories].indexOf(cat)} set={i=>{C(["All",...categories][i]);L(12)}}/>
 <div className="row"><div className="chips"><button aria-pressed={egg} onClick={()=>E(!egg)}>Eggless</button><button aria-pressed={fav} onClick={()=>F(!fav)}>♡ Saved</button></div>
 <details className="sort"><summary>{["Featured","Price ↑","Price ↓","Name A–Z"][sort]} ⌄</summary><Options title="Sort by" values={["Featured","Price ↑","Price ↓","Name A–Z"]} value={sort} set={i=>{S(i);document.querySelector(".sort")?.removeAttribute("open")}}/></details></div>
 <p role="status">{list.length} results　<button onClick={()=>{C("All");E(false);F(false);Q("");S(0);L(12)}}>Reset filters</button></p></div>}
 <div className="tiles">{list.slice(0,limit).map(p=><Card p={p} key={p.id}/>)}</div>{list.length>limit&&<button className="outline more" onClick={()=>L(limit+12)}>Show more ↓</button>}</>
}
