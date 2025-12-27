'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Maria Silva',
    model: 'iPhone 14 Pro',
    text: 'Capa perfeita! O acabamento fosco é exatamente como nas fotos. Não escorrega e protege muito bem.',
    rating: 5
  },
  {
    name: 'João Santos',
    model: 'iPhone 15',
    text: 'Melhor custo-benefício! Aparência premium e proteção real. Já derrubei várias vezes e o celular está intacto.',
    rating: 5
  },
  {
    name: 'Ana Costa',
    model: 'iPhone 13 Pro Max',
    text: 'Adorei o toque suave e o visual série 17. Todo mundo pergunta onde comprei. Super recomendo!',
    rating: 5
  },
  {
    name: 'Pedro Oliveira',
    model: 'iPhone 12 Pro',
    text: 'Qualidade excelente! A capa encaixa perfeitamente e o acabamento fosco realmente elimina os reflexos.',
    rating: 5
  },
  {
    name: 'Carla Mendes',
    model: 'iPhone 15 Pro Max',
    text: 'Entrega rápida e produto de alta qualidade. Vale muito a pena pelo preço oferecido.',
    rating: 5
  },
  {
    name: 'Roberto Lima',
    model: 'iPhone 14',
    text: 'Material resistente e visual elegante. A proteção é completa e não interfere no uso do celular.',
    rating: 5
  }
];

export default function ProductReviews() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-light text-gray-900 mb-4">O que nossos clientes dizem</h2>
          <div className="flex items-center justify-center gap-2 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
            <span className="text-gray-900 font-medium ml-2">4.9/5.0</span>
            <span className="text-gray-500 font-light">(2.847 avaliações)</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-1 text-amber-500 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed font-light">{review.text}</p>
              <div>
                <p className="font-medium text-gray-900">{review.name}</p>
                <p className="text-sm text-gray-500 font-light">{review.model}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}




