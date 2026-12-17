import "./globals.css"
import "./studio.css"
import {Provider} from "@/components/Menu"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footersection"
import BackToTop from "@/components/BackToTop"
import {shop} from "@/data/shop"
export const metadata={title:{default:shop.name+" | Cakes & artisan bakes",template:"%s | "+shop.name},description:"Explore small-batch cakes, breads and custom celebration bakes.",robots:{index:false,follow:false}}
export default function Layout({children}:{children:React.ReactNode}){
return <html lang="en"><body style={shop.colors as React.CSSProperties}><Provider><Navbar/><main>{children}</main><Footer/><BackToTop/></Provider><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Bakery",name:shop.name,address:shop.address,email:shop.email,telephone:shop.phone,openingHours:shop.schemaHours}).replace(/</g,"\\u003c")}}/></body></html>}

