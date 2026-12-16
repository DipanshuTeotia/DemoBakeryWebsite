import Link from "next/link"
import {Card} from "@/components/Menu"
import {products} from "@/data/shop"
export default function Offers(){return <section><small>Sample offers</small><h1>Little extras</h1><p>Complimentary handwritten gift notes with these picks. Add your note in the basket enquiry.</p><div className="tiles">{[0,6,36].map(i=><Card key={i} p={products[i]}/>)}</div><Link className="outline more" href="/corporate">Corporate gifting ↗</Link></section>}
