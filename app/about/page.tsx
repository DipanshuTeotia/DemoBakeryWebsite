import {Photo} from "@/components/Menu"
import {available,shop} from "@/data/shop"
import Link from "next/link"
export default function About(){return <section><small>Our story</small><h1>{shop.name}</h1><div className="detail"><Photo id={available("about")?"about":"chocolate"} alt="From our bakery"/><div><h2>A family oven</h2><p>It started with a birthday cake and a kitchen full of cousins. Everyone wanted a corner, so our second cake was four little squares.</p><p>That tradition lives on in our counter bakes and the cakes we design around your favourite flavours.</p><Link href="/custom" className="btn">Build a cake</Link></div></div></section>}
