'use client';

import { products } from '../../../data/products';
import { useParams } from 'next/navigation';
import Button from '../../../components/Button';
import { useCart } from '@/app/context/CartContext';

export default function ProductDetail() {
  const params = useParams();
  const id = params?.id as string;
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();

  if (!product) return <div>Product not found</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="flex items-center justify-center bg-white p-6 rounded">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-80 object-contain"
        />
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-xl font-semibold">${product.price.toFixed(2)}</p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => addToCart(product, 1)}>Add to Cart</Button>
          <Button onClick={() => alert('Buy now (demo)')}>Buy Now</Button>
        </div>
      </div>
    </div>
  );
}