'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProductImages() {
  const [selectedImage, setSelectedImage] = useState(0);

  const images = [
    '/5640-2.png',
    '/5640-2.png', // Você pode adicionar mais imagens aqui
  ];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden"
      >
        <Image
          src={images[selectedImage]}
          alt="Capa Fosca AG iPhone"
          fill
          className="object-contain p-8"
          priority
        />
      </motion.div>

      {/* Thumbnail Images */}
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`
                relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all
                ${selectedImage === index 
                  ? 'border-amber-500 ring-2 ring-amber-200' 
                  : 'border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <Image
                src={image}
                alt={`Vista ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}




