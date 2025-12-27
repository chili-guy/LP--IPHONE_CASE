'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShoppingBag, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const colors = [
  { name: 'Preto', value: 'black', hex: '#1a1a1a' },
  { name: 'Branco', value: 'white', hex: '#f5f5f5', border: true },
  { name: 'Azul', value: 'blue', hex: '#1e3a8a' },
  { name: 'Rosa', value: 'pink', hex: '#ec4899' },
];

interface ProductInfoProps {
  selectedModel: string | null;
}

export default function ProductInfo({ selectedModel }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = useState('black');

  const handleAddToCart = () => {
    // Implementar lógica de adicionar ao carrinho
    console.log('Adicionar ao carrinho:', { model: selectedModel, color: selectedColor });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-8"
    >
      {/* Title */}
      <div>
        <h1 className="text-4xl font-light text-gray-900 mb-2">Capa Fosca AG</h1>
        {selectedModel && (
          <p className="text-lg text-gray-600 font-light">Para {selectedModel}</p>
        )}
      </div>

      {/* Price */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-baseline gap-4 mb-2">
          <span className="text-sm text-gray-400 line-through font-light">R$ 129,90</span>
          <span className="text-4xl font-light text-gray-900 tracking-tight">R$ 79,90</span>
        </div>
        <p className="text-green-600 font-medium text-sm">Economize R$ 50,00</p>
      </div>

      {/* Color Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-light text-gray-900">Cor</h3>
        <div className="grid grid-cols-4 gap-3">
          {colors.map((color) => (
            <button
              key={color.value}
              onClick={() => setSelectedColor(color.value)}
              className={`
                relative p-4 rounded-xl border-2 transition-all duration-300
                ${selectedColor === color.value 
                  ? 'border-amber-500 shadow-lg ring-2 ring-amber-200' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <div 
                className="w-10 h-10 rounded-full mx-auto mb-2"
                style={{ 
                  backgroundColor: color.hex,
                  border: color.border ? '1px solid #e5e7eb' : 'none'
                }}
              />
              <span className="text-xs font-medium text-gray-900 block text-center">{color.name}</span>
              {selectedColor === color.value && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        size="lg"
        className="w-full bg-black hover:bg-gray-800 text-white text-base font-medium py-6 rounded-full transition-all duration-300"
      >
        <ShoppingBag className="w-5 h-5 mr-2" />
        Adicionar ao Carrinho - R$ 79,90
      </Button>

      {/* Features */}
      <div className="space-y-3 pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Truck className="w-5 h-5 text-gray-400" />
          <span>Frete Grátis para todo Brasil</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Shield className="w-5 h-5 text-gray-400" />
          <span>Garantia de 90 dias</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Check className="w-5 h-5 text-gray-400" />
          <span>Entrega em até 7 dias úteis</span>
        </div>
      </div>
    </motion.div>
  );
}




