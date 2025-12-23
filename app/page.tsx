'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, ChevronRight, Check, Sparkles, Shield, Sun, Star, ShoppingBag } from 'lucide-react';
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

export default function Home() {
  const router = useRouter();
  const [selectedFamily, setSelectedFamily] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState('black');
  const selectorRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      let hasSetInitialTime = false;
      let lastTime = 0;
      
      const setVideoTime = () => {
        if (!hasSetInitialTime && video.readyState >= 2) {
          video.currentTime = 15;
          hasSetInitialTime = true;
        }
      };

      const handleLoadedData = () => {
        setVideoTime();
      };

      const handleCanPlay = () => {
        setVideoTime();
      };

      // Verifica quando o vídeo está próximo do fim (loop) e volta para 15s
      const handleTimeUpdate = () => {
        const currentTime = video.currentTime;
        const duration = video.duration;
        
        // Se o vídeo voltou para o início (loop), volta para 15s
        if (currentTime < 1 && lastTime > duration - 1 && hasSetInitialTime) {
          video.currentTime = 15;
        }
        
        lastTime = currentTime;
      };
      
      video.addEventListener('loadeddata', handleLoadedData);
      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('timeupdate', handleTimeUpdate);
      
      // Se o vídeo já estiver carregado, definir imediatamente
      if (video.readyState >= 2) {
        setVideoTime();
      }
      
      return () => {
        video.removeEventListener('loadeddata', handleLoadedData);
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('timeupdate', handleTimeUpdate);
      };
    }
  }, []);

  const scrollToSelector = () => {
    selectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCheckout = () => {
    if (selectedModel && selectedColor) {
      router.push(`/product?model=${encodeURIComponent(selectedModel)}&color=${selectedColor}`);
    } else {
      scrollToSelector();
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1: Hero + Copy de Venda */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
        {/* Video Background - Subtle and Elegant */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            style={{ objectPosition: 'center center', transform: 'scale(1.05)' }}
          >
            <source src="/Introducing iPhone 17 Pro ｜ Apple [_-AS5DtDeqs].mp4" type="video/mp4" />
          </video>
          
          {/* Minimal overlay - just enough for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>

        {/* Content - Centered and Elegant */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Copy - Clean and Minimalist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6 lg:space-y-8"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-medium px-4 py-1.5 rounded-full"
              >
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
                Proteção Premium 2025
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white leading-[1.1] mb-3 tracking-tight">
                  Capa Fosca AG
                </h1>
                <p className="text-2xl sm:text-3xl lg:text-4xl font-light text-white/90 leading-[1.1] tracking-tight">
                  Para seu iPhone
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg lg:text-xl text-white/80 leading-relaxed max-w-lg font-light"
              >
                Acabamento fosco premium que elimina reflexos, oferece proteção total e um toque suave incomparável. Design elegante inspirado na Série 17.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="pt-2"
              >
                <div className="flex items-baseline gap-4 mb-3">
                  <span className="text-sm text-white/50 line-through font-light">R$ 129,90</span>
                  <span className="text-4xl lg:text-5xl font-light text-white tracking-tight">R$ 79,90</span>
                </div>
                <p className="text-white/70 text-sm font-light">Economize R$ 50,00</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="pt-2"
              >
                <Button 
                  onClick={scrollToSelector} 
                  size="lg" 
                  className="bg-white text-black hover:bg-white/90 text-base font-medium px-8 py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Escolher Modelo
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex items-center gap-8 text-sm text-white/70 font-light pt-2"
              >
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-white" />
                  Frete Grátis
                </span>
                <span className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-white" />
                  Garantia 90 dias
                </span>
              </motion.div>
            </motion.div>

            {/* Right - Product Visual - Prominent and Elegant */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-md lg:max-w-lg">
                {/* Animated Glow Effect */}
                <motion.div
                  animate={{
                    opacity: [0.35, 0.55, 0.35],
                    scale: [1, 1.08, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-white/12 via-white/6 to-transparent rounded-3xl blur-3xl"
                />
                
                {/* Floating Animation */}
                <motion.div
                  animate={{
                    y: [0, -18, 0],
                    x: [0, 5, 0],
                    rotate: [0, 3, -1.5, 0],
                  }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative"
                >
                  {/* Scale Pulse */}
                  <motion.div
                    animate={{
                      scale: [1, 1.03, 1],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Image 
                      src="/5640-2.png"
                      alt="Capa Fosca AG iPhone"
                      width={600}
                      height={800}
                      className="relative w-full h-auto drop-shadow-2xl"
                      priority
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Seleção de Modelo + Cor */}
      <section ref={selectorRef} className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Personalize sua capa</h2>
            <p className="text-gray-600 text-lg">Escolha o modelo do seu iPhone e a cor preferida</p>
          </motion.div>

          <div className="space-y-12">
            {/* Model Selection */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">1. Modelo do iPhone</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.keys(iphoneModels).map((family) => (
                  <button
                    key={family}
                    onClick={() => { setSelectedFamily(family); setSelectedModel(null); }}
                    className={`
                      relative p-5 rounded-xl border-2 transition-all duration-300
                      ${selectedFamily === family 
                        ? 'border-gray-900 bg-gray-900 text-white shadow-lg' 
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }
                    `}
                  >
                    <Smartphone className={`w-6 h-6 mx-auto mb-2 ${selectedFamily === family ? 'text-white' : 'text-gray-400'}`} />
                    <span className="text-xs font-semibold block">{family}</span>
                    {selectedFamily === family && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence>
                {selectedFamily && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid sm:grid-cols-2 gap-2 pt-4"
                  >
                    {iphoneModels[selectedFamily as keyof typeof iphoneModels].map((model: string) => (
                      <button
                        key={model}
                        onClick={() => setSelectedModel(model)}
                        className={`
                          p-4 rounded-xl border-2 text-left transition-all duration-300 flex items-center justify-between
                          ${selectedModel === model 
                            ? 'border-amber-500 bg-amber-50' 
                            : 'border-gray-200 bg-white hover:border-gray-300'
                          }
                        `}
                      >
                        <span className={`font-medium ${selectedModel === model ? 'text-amber-700' : 'text-gray-700'}`}>
                          {model}
                        </span>
                        {selectedModel === model && (
                          <Check className="w-5 h-5 text-amber-500" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Color Selection */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-900">2. Cor da capa</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColor(color.value)}
                    className={`
                      relative p-6 rounded-xl border-2 transition-all duration-300
                      ${selectedColor === color.value 
                        ? 'border-amber-500 shadow-lg' 
                        : 'border-gray-200 hover:border-gray-300'
                      }
                    `}
                  >
                    <div 
                      className="w-12 h-12 rounded-full mx-auto mb-3"
                      style={{ 
                        backgroundColor: color.hex,
                        border: color.border ? '1px solid #e5e7eb' : 'none'
                      }}
                    />
                    <span className="text-sm font-medium text-gray-900">{color.name}</span>
                    {selectedColor === color.value && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <Button 
              onClick={handleCheckout}
              size="lg" 
              disabled={!selectedModel}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white text-lg py-6 rounded-full disabled:opacity-50"
            >
              {selectedModel ? 'Adicionar ao Carrinho - R$ 79,90' : 'Selecione um modelo'}
            </Button>
          </div>
        </div>
      </section>

      {/* Section 3: Descrição do Produto */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl font-bold text-gray-900">
                Proteção premium com <span className="text-amber-600">acabamento fosco AG</span>
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                Nossa capa com acabamento AG (Anti-Glare) oferece uma textura fosca premium que elimina reflexos 
                e proporciona um toque suave e agradável. Proteja seu iPhone com estilo.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Acabamento Premium AG</h4>
                    <p className="text-gray-600">Textura fosca sofisticada que não acumula digitais</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Proteção Total 360°</h4>
                    <p className="text-gray-600">Bordas elevadas protegem câmera e tela contra impactos</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sun className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Material Anti-Amarelamento</h4>
                    <p className="text-gray-600">Resistente a UV, mantém a aparência original por mais tempo</p>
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
              <img 
                src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&h=800&fit=crop"
                alt="Detalhe da capa"
                className="w-full rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: Prova Social */}
      <section className="py-20 bg-gray-50">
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

          <div className="grid md:grid-cols-3 gap-6">
            {[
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
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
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

