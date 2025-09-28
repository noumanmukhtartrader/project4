"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="border rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      {/* Product Image */}
      <Link href={`/products/${product.id}`}>
        <div className="relative w-full h-48">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain rounded-lg"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-4">
        <h2 className="text-lg font-semibold truncate">{product.title}</h2>
        <p className="text-gray-600 text-sm mt-1 truncate">
          {product.description}
        </p>
        <p className="text-xl font-bold text-blue-600 mt-2">
          ${product.price}
        </p>

        {/* Add to Cart */}
        <button
          className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;