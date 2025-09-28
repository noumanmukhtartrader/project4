import Link from 'next/link'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'


export default function Home() {
const featured = products.slice(0, 3)
return (
<div>
<section className="bg-gradient-to-r from-indigo-600 to-indigo-400 text-white rounded-lg p-8 mb-8">
<div className="max-w-3xl">
<h1 className="text-3xl font-bold">Discover your new favorites</h1>
<p className="mt-2">Quality products, fair prices — designed to last.</p>
<div className="mt-4"><Link href="/products" className="inline-block bg-white text-indigo-600 px-4 py-2 rounded-md font-semibold">Shop Now</Link></div>
</div>
</section>


<section>
<p className="text-green-600 font-bold">Best Branded Products</p>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
</section>
</div>
)
}