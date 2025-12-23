'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, ChevronRight, Check, Star, ShoppingBag, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const iphoneModels = {
  'iPhone X / XR / XS': ['iPhone X', 'iPhone XR', 'iPhone XS', 'iPhone XS Max'],
  'iPhone 11': ['iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max'],
  'iPhone 12': ['iPhone 12 Mini', 'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max'],
  'iPhone 13': ['iPhone 13 Mini', 'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max'],
  'iPhone 14': ['iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max'],
  'iPhone 15': ['iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max'],
  'iPhone 16': ['iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max'],
};

const colors = [
  { name: 'Preto', value: 'black', hex: '#1a1a1a' },
  { name: 'Branco', value: 'white', hex: '#f5f5f5', border: true },
  { name: 'Azul', value: 'blue', hex: '#1e3a8a' },
  { name: 'Rosa', value: 'pink', hex: '#ec4899' },
];

const testimonials = [
  { name: 'Maria Silva', model: 'iPhone 14 Pro', text: 'Capa perfeita! O acabamento fosco é exatamente como nas fotos. Não escorrega e protege muito bem.', rating: 5 },
  { name: 'João Santos', model: 'iPhone 15', text: 'Melhor custo-benefício! Aparência premium e proteção real. Já derrubei várias vezes e o celular está intacto.', rating: 5 },
  { name: 'Ana Costa', model: 'iPhone 13 Pro Max', text: 'Adorei o toque suave e o visual série 17. Todo mundo pergunta onde comprei. Super recomendo!', rating: 5 },
  { name: 'Pedro Oliveira', model: 'iPhone 12 Pro', text: 'Qualidade excelente! A capa encaixa perfeitamente e o acabamento fosco realmente elimina os reflexos.', rating: 5 },
  { name: 'Carla Mendes', model: 'iPhone 15 Pro Max', text: 'Entrega rápida e produto de alta qualidade. Vale muito a pena pelo preço oferecido.', rating: 5 },
  { name: 'Roberto Lima', model: 'iPhone 14', text: 'Material resistente e visual elegante. A proteção é completa e não interfere no uso do celular.', rating: 5 },
  { name: 'Fernanda Souza', model: 'iPhone 13', text: 'Transformou completamente o visual do meu iPhone! Parece realmente um iPhone 17. Recomendo!', rating: 5 },
  { name: 'Lucas Almeida', model: 'iPhone 15 Pro', text: 'Excelente qualidade! O vidro fosco é perfeito e a proteção é top. Comprei duas unidades.', rating: 5 },
  { name: 'Juliana Ferreira', model: 'iPhone 14 Plus', text: 'Produto incrível! Visual premium e proteção real. Já indiquei para várias amigas.', rating: 5 },
  { name: 'Rafael Costa', model: 'iPhone 16 Pro', text: 'Melhor compra que fiz! A capa é linda, protege bem e o preço é justo. Super recomendo!', rating: 5 },
  { name: 'Patricia Santos', model: 'iPhone 13 Pro', text: 'Adorei! O acabamento fosco é perfeito e não marca digitais. Qualidade premium.', rating: 5 },
  { name: 'Marcos Oliveira', model: 'iPhone 12', text: 'Produto de excelente qualidade! Visual elegante e proteção completa. Vale cada centavo.', rating: 5 },
];

export default function Home() {
  const router = useRouter();
  const [selectedFamily, setSelectedFamily] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState('black');
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const selectorRef = useRef<HTMLElement>(null);
  const descriptionRef = useRef<HTMLElement>(null);

  const productImages = ['/5640-2.png', '/5640-2.png', '/5640-2.png'];

  const scrollToSelector = () => {
    selectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToDescription = () => {
    descriptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCheckout = (cartType: 'single' | 'double') => {
    if (selectedModel && selectedColor) {
      const checkoutUrl = cartType === 'single' 
        ? `https://checkout1.com?model=${encodeURIComponent(selectedModel)}&color=${selectedColor}`
        : `https://checkout2.com?model=${encodeURIComponent(selectedModel)}&color=${selectedColor}`;
      window.location.href = checkoutUrl;
    } else {
      setShowModelSelector(true);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Message */}
      <div className="bg-amber-500 text-white text-center py-2 text-sm font-medium">
        3x sem juros a partir de R$ 199,90
      </div>

      {/* Logo */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="text-2xl font-bold text-gray-900">Capa Fosca AG</div>
      </div>

      {/* Section 1: Product Exposition - GoCase Style */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden">
                <Image
                  src={productImages[selectedImage]}
                  alt="Capa Fosca AG iPhone"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
              
              {/* Thumbnails */}
              <div className="flex gap-3">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx 
                        ? 'border-amber-500 ring-2 ring-amber-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Vista ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right - Product Info */}
            <div className="space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                  Transforme seu telefone em um IPHONE 17
                </h1>
                <p className="text-lg text-gray-600">
                  Capinha de Vidro Fosco com alta qualidade e ultra resistente.
                </p>
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-gray-700 font-medium">4.9</span>
                <span className="text-gray-500">(2.847 avaliações)</span>
              </div>

              {/* Price */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-lg text-gray-400 line-through">R$ 139,90</span>
                  <span className="text-5xl font-bold text-gray-900">R$ 79,90</span>
                  <span className="bg-green-500 text-white text-sm font-bold px-3 py-1 rounded">
                    42% OFF
                  </span>
                </div>
              </div>

              {/* 50% OFF Offer */}
              <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6">
                <p className="font-semibold text-gray-900 mb-4 text-lg">
                  Leve mais uma capinha com mais 50% de desconto no segundo modelo.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={() => handleCheckout('single')}
                    className="bg-gray-900 hover:bg-gray-800 text-white py-3"
                  >
                    Comprar 1 Unidade
                  </Button>
                  <Button
                    onClick={() => handleCheckout('double')}
                    className="bg-amber-500 hover:bg-amber-600 text-white py-3"
                  >
                    Comprar 2 Unidades
                  </Button>
                </div>
              </div>

              {/* Model Selection Button */}
              <div>
                <button
                  onClick={() => setShowModelSelector(true)}
                  className="w-full border-2 border-gray-300 rounded-lg p-4 text-left hover:border-gray-400 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Selecione seu iPhone</p>
                      <p className="font-medium text-gray-900">
                        {selectedModel || 'Toque para selecionar'}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </button>
              </div>

              {/* Color Selection */}
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Cor</h3>
                <div className="grid grid-cols-4 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`relative p-4 rounded-lg border-2 transition-all ${
                        selectedColor === color.value 
                          ? 'border-amber-500 ring-2 ring-amber-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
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
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <Button
                onClick={() => handleCheckout('single')}
                disabled={!selectedModel}
                size="lg"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white text-lg py-6 disabled:opacity-50"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                {selectedModel ? 'Adicionar ao Carrinho - R$ 79,90' : 'Selecione um modelo'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Model Selector Modal */}
      <AnimatePresence>
        {showModelSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModelSelector(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Selecione seu iPhone</h2>
                <button
                  onClick={() => setShowModelSelector(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {Object.keys(iphoneModels).map((family) => (
                  <div key={family}>
                    <h3 className="font-semibold text-gray-900 mb-3">{family}</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {iphoneModels[family as keyof typeof iphoneModels].map((model: string) => (
                        <button
                          key={model}
                          onClick={() => {
                            setSelectedModel(model);
                            setShowModelSelector(false);
                          }}
                          className={`p-3 rounded-lg border-2 text-left transition-all ${
                            selectedModel === model 
                              ? 'border-amber-500 bg-amber-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className={`font-medium ${selectedModel === model ? 'text-amber-700' : 'text-gray-700'}`}>
                            {model}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section 2: Product Description */}
      <section ref={descriptionRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Descrição do Produto</h2>
          
          <div className="prose prose-lg max-w-none">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <Image
                  src="/5640-2.png"
                  alt="Capa Fosca AG"
                  width={600}
                  height={800}
                  className="w-full rounded-2xl"
                />
              </div>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p className="text-xl">
                  Você já imaginou <strong>seguir um iPhone 17 nas mãos</strong> e sentir os olhares curiosos por onde passa?
                </p>
                <p>
                  Com esta capinha premium, isso é possível.
                </p>
                <p>
                  Feita em <strong>vidro fosco de alta qualidade</strong>, ela reproduz com perfeição o design do novo iPhone 17, dando a quem a usa a mesma presença marcante, aquele ar de exclusividade que chama atenção na balada, no bar ou em qualquer lugar.
                </p>
              </div>
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed mb-12">
              <p>
                <strong>Mais do que uma capinha, é um símbolo de estilo e status.</strong>
              </p>
              <p>
                Quem vê, acredita. Quem usa, se destaca.
              </p>
              <p>
                Além do visual impecável, ela é <strong>ultra resistente a quedas</strong>, e ainda vem com proteção de lente removível, mantendo suas câmeras seguras e sem riscos.
              </p>
              <p>
                Cada unidade passa por uma <strong>rigorosa inspeção de qualidade</strong>, garantindo que você receba apenas o melhor.
              </p>
            </div>

            {/* Video Section */}
            <div className="mb-12">
              <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/VIDEO_ID_SHOPEE?autoplay=0&mute=1&controls=1"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="Vídeo do Produto"
                />
              </div>
            </div>

            <div className="space-y-6 text-gray-700 leading-relaxed text-center">
              <p className="text-2xl font-bold">
                Chegou a hora de viver o hype.
              </p>
              <p className="text-xl">
                Mostre atitude. Impressione.
              </p>
              <p className="text-2xl font-bold text-amber-600">
                Transforme seu iPhone em um 17 e o seu estilo, em um evento.
              </p>
            </div>

            <div className="text-center mt-12">
              <Button
                onClick={scrollToSelector}
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-6"
              >
                COMPRAR AGORA
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Testimonials */}
      <section ref={selectorRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">O que nossos clientes dizem</h2>
            <div className="flex items-center justify-center gap-2 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-current" />
              ))}
              <span className="text-gray-900 font-semibold ml-2">4.9/5.0</span>
              <span className="text-gray-500">(2.847 avaliações)</span>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
              >
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{testimonial.text}</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.model}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
