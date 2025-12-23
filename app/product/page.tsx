'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/landing/Header';
import ModelSelector from '@/components/landing/ModelSelector';
import ProductImages from '@/components/product/ProductImages';
import ProductInfo from '@/components/product/ProductInfo';
import ProductDescription from '@/components/product/ProductDescription';
import ProductReviews from '@/components/product/ProductReviews';
import Guarantees from '@/components/landing/Guarantees';
import Footer from '@/components/landing/Footer';

export default function Product() {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const productRef = useRef<HTMLElement>(null);
  const selectorRef = useRef<HTMLElement>(null);

  // Get model from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const modelParam = urlParams.get('model');
    if (modelParam) {
      setSelectedModel(decodeURIComponent(modelParam));
    }
  }, []);

  const scrollToSelector = () => {
    selectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToProduct = () => {
    productRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleModelSelected = (model: string) => {
    setSelectedModel(model);
    setTimeout(() => scrollToProduct(), 100);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBuyClick={scrollToSelector} />
      
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-20 pb-6 bg-gray-50 border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <a href="/" className="hover:text-gray-900 transition-colors">Início</a>
            <span>/</span>
            <a href="/" className="hover:text-gray-900 transition-colors">Mais vendidos</a>
            <span>/</span>
            <span className="text-gray-900 font-medium">Capa Fosca AG</span>
          </div>
        </div>
      </motion.div>

      {/* Model Selection Section */}
      {!selectedModel ? (
        <div className="bg-gradient-to-b from-gray-50 to-white py-16">
          <ModelSelector 
            selectorRef={selectorRef} 
            onModelSelected={handleModelSelected}
          />
        </div>
      ) : (
        <>
          {/* Product Section */}
          <section ref={productRef} className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Change Model Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => {
                  setSelectedModel(null);
                  setTimeout(() => scrollToSelector(), 100);
                }}
                className="mb-6 text-sm text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1 transition-colors"
              >
                ← Trocar modelo do iPhone
              </motion.button>

              <div className="grid lg:grid-cols-2 gap-12">
                <ProductImages />
                <ProductInfo selectedModel={selectedModel} />
              </div>
            </div>
          </section>

          {/* Description */}
          <ProductDescription />

          {/* Reviews */}
          <ProductReviews />

          {/* Guarantees */}
          <Guarantees />

          {/* Footer */}
          <Footer />
        </>
      )}
    </div>
  );
}

