
'use client';

import React from "react";
import { useCart } from "@/app/context/CartContext";
import Button from "@/components/Button";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center space-x-4">
                <img src={product.image} alt={product.title} className="w-20 h-20 object-cover rounded" />
                <div>
                  <h2 className="font-semibold">{product.title}</h2>
                  <p>${product.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => updateQuantity(product.id, parseInt(e.target.value) || 1)}
                  className="w-16 border rounded p-1 text-center"
                />
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="text-right font-bold text-xl mt-6">
            Total: ${total.toFixed(2)}
          </div>

          <div className="flex justify-between mt-6">
            <button onClick={clearCart} className="text-gray-500 hover:underline">
              Clear Cart
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
}


