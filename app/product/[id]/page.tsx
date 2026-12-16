import {Suspense} from "react"
import {products} from "@/data/shop"
import {Details,Card} from "@/components/Menu"
import {notFound} from "next/navigation"
import Link from "next/link"
export function generateStaticParams(){return products.map(({id})=>({id}))}
type Props = { params: Promise<{id:string}> }
export default function Page({params}: Props) {
 return <Suspense fallback={<section className="loading" aria-busy="true"><small>Loading the bakery collection</small><div/><div/></section>}>
   <Content params={params}/>
 </Suspense>
}
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params,p=products.find(x=>x.id===id)
 if(!p)notFound()
 return <section><Link href="/menu">← Menu</Link><h1>{p.name}</h1><Details p={p}/><h2>From the same counter</h2><div className="tiles">{products.filter(x=>x.category===p.category&&x.id!==id).slice(0,3).map(x=><Card p={x} key={x.id}/>)}</div></section>
}
