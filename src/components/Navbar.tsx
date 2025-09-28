'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
export default function Navbar() {
const path = usePathname()
const linkClass = (p: string) => `px-3 py-2 rounded ${path === p ? 'bg-gray-100' : ''}`
return (
<nav className="flex gap-2 items-center">
<Link href="/" className={linkClass('/')}>Home</Link>
<Link href="/products" className={linkClass('/products')}>Products</Link>
<Link href="/cart" className={linkClass('/cart')}>Cart</Link>
<Link href="/about" className={linkClass('/about')}>About</Link>
<Link href="/contact" className={linkClass('/contact')}>Contact</Link>
</nav>
)
}