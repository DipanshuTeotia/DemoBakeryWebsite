export const shop={name:"Crumb & Co.",logo:"Crumb & Co.",address:"7 Buttercup Walk, Sugarbell, India",email:"crumb@example.com",phone:"+91 00000 00000",schemaHours:"Mo-Su 08:00-21:00",hours:"Daily · 8 am – 9 pm",colors:{"--dark":"#321715","--bone":"#fdf4dc","--paper":"var(--bone)","--gold":"#efb676","--wine":"#812f32","--cherry":"#431b1b","--oat":"#f1dcc0"}}
import inventory from "./products.json"
export const products=inventory
export type Product=typeof products[number]
export const categories=[...new Set(products.map(p=>p.category))]
export const links={Home:"/",Menu:"/menu","Build a cake":"/custom",Wedding:"/wedding",Corporate:"/corporate",About:"/about",Gallery:"/gallery",Offers:"/offers",FAQ:"/faq",Contact:"/contact"}
export const available=(id:string)=>process.env.NEXT_PUBLIC_PHOTOS?.split(",").includes(id+".webp")
