"use client"
import {useState} from "react"
import {Photo,Modal} from "@/components/Menu"
import {available} from "@/data/shop"
export default function Gallery(){
 const [i,set]=useState(-1)
 const items=["rainbow","macarons","chocolate","strawberry","tiramisu","caramel"]
 const image=(j:number)=><Photo id={available("gallery-"+j)?"gallery-"+j:items[j]} alt={items[j]+" bakery study"}/>
 return <section><small>Behind the counter</small><h1>Gallery</h1><div className="tiles">{items.map((id,j)=><button key={id} className="photo" onClick={()=>set(j)}>{image(j)}</button>)}</div>{i>=0&&<Modal title={items[i]} close={()=>set(-1)}><div className="zoom">{image(i)}</div><div className="row"><button className="outline" onClick={()=>set((i+5)%6)}>← Previous</button><button className="outline" onClick={()=>set((i+1)%6)}>Next →</button></div></Modal>}</section>
}
