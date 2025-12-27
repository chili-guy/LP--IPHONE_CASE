'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Sun } from 'lucide-react';

export default function ProductDescription() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-light text-gray-900">
              Proteção premium com <span className="font-normal">acabamento fosco AG</span>
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Nossa capa com acabamento AG (Anti-Glare) oferece uma textura fosca premium que elimina reflexos 
              e proporciona um toque suave e agradável. Proteja seu iPhone com estilo e sofisticação.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Acabamento Premium AG</h4>
                  <p className="text-gray-600 font-light">Textura fosca sofisticada que não acumula digitais</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Proteção Total 360°</h4>
                  <p className="text-gray-600 font-light">Bordas elevadas protegem câmera e tela contra impactos</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sun className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-1">Material Anti-Amarelamento</h4>
                  <p className="text-gray-600 font-light">Resistente a UV, mantém a aparência original por mais tempo</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/3] bg-gray-100 rounded-3xl overflow-hidden">
              <img 
                src="/5640-2.png"
                alt="Detalhe da capa"
                className="w-full h-full object-contain p-8"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}




