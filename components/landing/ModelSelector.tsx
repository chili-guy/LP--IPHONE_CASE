'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Check } from 'lucide-react';

const iphoneModels = {
  'iPhone X / XR / XS': ['iPhone X', 'iPhone XR', 'iPhone XS', 'iPhone XS Max'],
  'iPhone 11': ['iPhone 11', 'iPhone 11 Pro', 'iPhone 11 Pro Max'],
  'iPhone 12': ['iPhone 12 Mini', 'iPhone 12', 'iPhone 12 Pro', 'iPhone 12 Pro Max'],
  'iPhone 13': ['iPhone 13 Mini', 'iPhone 13', 'iPhone 13 Pro', 'iPhone 13 Pro Max'],
  'iPhone 14': ['iPhone 14', 'iPhone 14 Plus', 'iPhone 14 Pro', 'iPhone 14 Pro Max'],
  'iPhone 15': ['iPhone 15', 'iPhone 15 Plus', 'iPhone 15 Pro', 'iPhone 15 Pro Max'],
  'iPhone 16': ['iPhone 16', 'iPhone 16 Plus', 'iPhone 16 Pro', 'iPhone 16 Pro Max'],
};

interface ModelSelectorProps {
  selectorRef?: React.RefObject<HTMLElement>;
  onModelSelected?: (model: string) => void;
}

export default function ModelSelector({ selectorRef, onModelSelected }: ModelSelectorProps) {
  const [selectedFamily, setSelectedFamily] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);

  const handleModelClick = (model: string) => {
    setSelectedModel(model);
    if (onModelSelected) {
      onModelSelected(model);
    }
  };

  return (
    <div ref={selectorRef as React.RefObject<HTMLDivElement>} className="max-w-5xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-light text-gray-900 mb-4">Escolha o modelo do seu iPhone</h2>
        <p className="text-gray-600 text-lg font-light">Selecione a família e depois o modelo específico</p>
      </motion.div>

      <div className="space-y-12">
        {/* Family Selection */}
        <div className="space-y-6">
          <h3 className="text-2xl font-light text-gray-900">1. Família do iPhone</h3>
          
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
                <span className="text-xs font-medium block">{family}</span>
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
                    onClick={() => handleModelClick(model)}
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
      </div>
    </div>
  );
}




