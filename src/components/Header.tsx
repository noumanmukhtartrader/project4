'use client'
import Link from 'next/link'
import Navbar from './Navbar'
export default function Header() { return (
<header className="bg-white shadow-sm">
<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
<Link href="/" className="text-green-600 font-bold">Zaibfatima and Arooj fatima store</Link>
<Navbar />
</div>
</header>
)}