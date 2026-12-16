import {Suspense} from "react"
import {categories} from "@/data/shop"
import Menu from "@/components/Menu"
import {notFound} from "next/navigation"
export function generateStaticParams(){return categories.map((_,i)=>({id:String(i)}))}
type Props = { params: Promise<{id:string}> }
export default function Page({params}: Props) {
 return <Suspense fallback={<section className="loading" aria-busy="true"><small>Loading the bakery collection</small><div/><div/></section>}>
   <Content params={params}/>
 </Suspense>
}
async function Content({params}:{params:Promise<{id:string}>}){
 const {id}=await params,c=categories[Number(id)]
 if(!c || String(Number(id))!==id)notFound()
 return <section><small>Bakery collection</small><h1>Our menu</h1><Menu key={id} initial={c}/></section>
}
