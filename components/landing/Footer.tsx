'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-medium mb-4">Capa Fosca AG</h3>
            <p className="text-sm font-light leading-relaxed">
              Proteção premium para seu iPhone com acabamento fosco elegante.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Produtos</h4>
            <ul className="space-y-2 text-sm font-light">
              <li><Link href="/" className="hover:text-white transition-colors">Capa Fosca AG</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Mais Vendidos</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Novidades</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm font-light">
              <li><Link href="/" className="hover:text-white transition-colors">Central de Ajuda</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Política de Troca</Link></li>
              <li><Link href="/" className="hover:text-white transition-colors">Garantia</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-4">Contato</h4>
            <ul className="space-y-2 text-sm font-light">
              <li>contato@capafoscaag.com</li>
              <li>(11) 9999-9999</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm font-light">
          <p>&copy; 2025 Capa Fosca AG. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}




