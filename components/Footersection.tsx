"use client"
import Link from "next/link"
import {links,categories,shop} from "@/data/shop"
import {useShop} from "./Menu"
export default function Footer(){
 const {show}=useShop()
 return <footer><div><strong>{shop.logo}</strong><p>{shop.address}<br/>{shop.hours}<br/>{shop.phone}<br/>{shop.email}</p>
 {["Instagram","Facebook","Pinterest"].map((s,i)=><button className="circle" key={s} aria-label={s} onClick={()=>show(s)}>{["◎","f","ℙ"][i]}</button>)}</div>
 <div><small>Visit</small>{Object.entries(links).map(([n,u])=><Link key={u} href={u}>{n}</Link>)}</div>
 <div><small>Bakery</small>{categories.map((c,i)=><Link key={c} href={"/menu/"+i}>{c}</Link>)}</div>
 <div><Link href="/contact" className="map">⌖　Map placeholder</Link><small>Sample website</small></div></footer>}
