import './globals.css'
import type { ReactNode } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { CartProvider } from '@/app/context/CartContext'


export const metadata = { title: 'NoumanStore', description: 'Minimal e-commerce with Next.js 15' }


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en">
<body>
<CartProvider>
<div className="min-h-screen flex flex-col">
<Header />
<main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8">{children}</main>
<Footer />
</div>
</CartProvider>
</body>
</html>
)
}