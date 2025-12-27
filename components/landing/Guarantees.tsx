'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Shield, RotateCcw, CheckCircle } from 'lucide-react';

const guarantees = [
  {
    icon: Truck,
    title: 'Frete Grátis',
    description: 'Para todo o Brasil em compras acima de R$ 50',
    color: 'blue'
  },
  {
    icon: Shield,
    title: 'Garantia 90 dias',
    description: 'Troca ou devolução do seu dinheiro',
    color: 'green'
  },
  {
    icon: RotateCcw,
    title: 'Troca Fácil',
    description: 'Até 7 dias para trocar ou devolver',
    color: 'amber'
  },
  {
    icon: CheckCircle,
    title: 'Produto Original',
    description: '100% autêntico e de alta qualidade',
    color: 'purple'
  }
];

export default function Guarantees() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-light text-gray-900 mb-4">Garantias e Benefícios</h2>
          <p className="text-gray-600 text-lg font-light">Compra segura e garantida</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((guarantee, idx) => {
            const Icon = guarantee.icon;
            const colorClasses = {
              blue: 'bg-blue-100 text-blue-600',
              green: 'bg-green-100 text-green-600',
              amber: 'bg-amber-100 text-amber-600',
              purple: 'bg-purple-100 text-purple-600'
            };

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center border border-gray-100"
              >
                <div className={`w-16 h-16 ${colorClasses[guarantee.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{guarantee.title}</h3>
                <p className="text-sm text-gray-600 font-light">{guarantee.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}




