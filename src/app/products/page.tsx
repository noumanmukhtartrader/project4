import React from "react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

// Sample products (you can replace with API or database later)
const products: Product[] = [
  {
    id: "1",
    title: "Smartphone",
    description: "Latest model with high-end features.",
    price: 799,
    image: "/iphone.jpg",
  },
  {
    id: "2",
    title: "Headphones",
    description: "Noise-cancelling wireless headphones.",
    price: 199,
    image: "/headphone.jpg",
  },
  {
    id: "3",
    title: "Smartwatch",
    description: "Track your fitness and stay connected.",
    price: 299,
    image: "/smartwatch.jpg",
  },
  {
    id: "4",
    title: "Laptop",
    description: "High-performance laptop for work and gaming.",
    price: 1299,
    image: "/labtop.jpg",
  },
];

const ProductsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 hover:text-green-500">my lifeline products</h1>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;