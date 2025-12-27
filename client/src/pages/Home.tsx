import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Shield, Smartphone, Zap, Check, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Assets
import logoImg from "@assets/Logo_1766799512169.png";
import imgBlue from "@assets/sg-11134201-82301-mhzwah3ajzewd5_1766798957993.webp";
import imgTitanium from "@assets/sg-11134201-822xs-mhzwagedbqiq99_1766798957993.webp";
import imgSilver from "@assets/sg-11134201-822xc-mhzwaf64h53a6a_1766798957994.webp";
import imgGold from "@assets/sg-11134201-822xg-mhzwaefxa8sl4f_1766798957994.webp";
import imgOrangeSide from "@assets/sg-11134201-822xs-mhzwadueyosl9d_1766798957994.webp";
import imgOrangeBottom from "@assets/sg-11134201-822y9-mhzwad5jx3pge6_1766798957994.webp";
import imgOrangeLens from "@assets/sg-11134201-822x4-mhzwac6rte6e7e_1766798957994.webp";
import imgOrangeBack from "@assets/sg-11134201-822ym-mhzwabgum39c09_1766798957995.webp";
import imgMulti from "@assets/sg-11134201-821f3-mh785942r8y346_1766798957995.webp";
import textureImage from "@assets/sg-11134201-822x4-mhzwac6rte6e7e_1766798957994.webp";
import productVideo from "@assets/sg-11110105-6v9aw-mh787nqpdami87.16000081763442919_1766799285747.mp4";

export default function Home() {
  const [selectedColor, setSelectedColor] = useState("orange");
  const [selectedModel, setSelectedModel] = useState("15promax");
  const [activeImageIndex, setActiveImageIndex] = useState(5); // 6th image (index 5) is imgOrangeLens
  const [showModelSelector, setShowModelSelector] = useState(false);

  // Links de checkout por cor
  const checkoutLinks: Record<string, string> = {
    orange: "https://seguro.kingcases.shop/api/public/shopify?product=2492063566626&store=24920",
    titanium: "https://seguro.kingcases.shop/api/public/shopify?product=2492033225414&store=24920",
    gold: "https://seguro.kingcases.shop/api/public/shopify?product=2492072849979&store=24920",
    blue: "https://seguro.kingcases.shop/api/public/shopify?product=2492094435684&store=24920",
  };
  
  const checkoutTwoUnits = "https://seguro.kingcases.shop/checkout/Z-26YCZ12P4E25";

  const getCheckoutLink = () => {
    return checkoutLinks[selectedColor] || checkoutLinks.orange;
  };

  const productImages = [
    imgTitanium,
    imgSilver,
    imgBlue,
    imgGold,
    imgOrangeBack,
    imgOrangeLens,
    imgOrangeSide,
    imgOrangeBottom,
    imgMulti
  ];

  // Update main image when color is selected
  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    const colorMap: Record<string, number> = {
      orange: 5, // 6th image
      titanium: 0,
      gold: 3,
      blue: 2
    };
    setActiveImageIndex(colorMap[color] ?? 0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <img src={logoImg} alt="King Cases" className="h-28 w-auto object-contain" />
          <Button 
            size="sm" 
            className="rounded-full px-6 font-medium"
            onClick={() => window.open(getCheckoutLink(), '_blank')}
          >
            Comprar Agora
          </Button>
        </div>
      </nav>

      {/* Hero + Buy Section (Combined at top) */}
      <section id="buy-section" className="relative pt-32 pb-12 md:pt-40 md:pb-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: Product Visuals */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square bg-secondary/10 rounded-[2.5rem] overflow-hidden flex items-center justify-center p-0 border border-border/30 shadow-2xl"
              >
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    src={productImages[activeImageIndex]}
                    alt="iPhone Case Detail"
                    className="w-full h-full object-cover z-10"
                  />
                </AnimatePresence>
                <div className="absolute bottom-6 left-6 flex gap-2 z-20">
                  <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">Pronta Entrega</div>
                  <div className="bg-white text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg">9H Glass</div>
                </div>
                
                {/* Navigation Arrows */}
                <button 
                  onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : productImages.length - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full transition-all border border-white/30"
                >
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <button 
                  onClick={() => setActiveImageIndex((prev) => (prev < productImages.length - 1 ? prev + 1 : 0))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full transition-all border border-white/30"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide px-1">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative min-w-[80px] h-[80px] rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx ? "border-blue-500 ring-2 ring-blue-500/20 scale-95" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Copy + Selection */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-5"
              >
                <h1 className="text-2xl md:text-3xl font-heading font-bold leading-tight">
                  Transforme seu telefone em um IPHONE 17
                </h1>
                
                <p className="text-base text-muted-foreground leading-relaxed text-justify">
                  Capinha de Vidro Fosco com alta qualidade e ultra resistente.
                </p>

                <div className="flex items-center gap-2 text-yellow-500">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
                  </div>
                  <span className="text-base font-semibold text-foreground">4.9</span>
                  <span className="text-sm font-medium text-muted-foreground">(2.847 avaliações)</span>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <span className="text-3xl md:text-4xl font-bold text-blue-600">R$ 79,90</span>
                  <span className="text-xl text-muted-foreground line-through">R$ 139,90</span>
                  <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1.5 rounded-full">42% OFF</span>
                </div>
              </motion.div>

              {/* Promoção Box */}
              <div className="bg-yellow-50 border-2 border-yellow-400 p-5 rounded-xl">
                <p className="text-sm md:text-base font-semibold text-yellow-900 mb-4">
                  Leve mais uma capinha com mais 50% de desconto no segundo modelo.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="lg" 
                    className="flex-1 bg-blue-900 hover:bg-blue-800 text-white rounded-lg h-12 text-sm md:text-base font-bold"
                    onClick={() => window.open(getCheckoutLink(), '_blank')}
                  >
                    Comprar 1 Unidade
                  </Button>
                  <Button 
                    size="lg" 
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white rounded-lg h-12 text-sm md:text-base font-bold"
                    onClick={() => window.open(checkoutTwoUnits, '_blank')}
                  >
                    Comprar 2 Unidades
                  </Button>
                </div>
              </div>

              {/* Selection Logic */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="space-y-3">
                  <div 
                    onClick={() => setShowModelSelector(!showModelSelector)}
                    className="bg-white border-2 border-gray-300 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Selecione seu iPhone</p>
                      <p className="text-base font-semibold text-foreground">
                        {selectedModel ? ["15 Pro Max", "15 Pro", "15", "14 Pro Max", "14 Pro", "13 Pro Max"].find(m => m.toLowerCase().replace(/\s/g, '') === selectedModel) || "Toque para selecionar" : "Toque para selecionar"}
                      </p>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform ${showModelSelector ? 'rotate-90' : ''}`} />
                  </div>
                  
                  {/* Model Selection Dropdown */}
                  {showModelSelector && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3">
                      {["15 Pro Max", "15 Pro", "15", "14 Pro Max", "14 Pro", "13 Pro Max"].map((model) => (
                        <button
                          key={model}
                          onClick={() => {
                            setSelectedModel(model.toLowerCase().replace(/\s/g, ''));
                            setShowModelSelector(false);
                          }}
                          className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                            selectedModel === model.toLowerCase().replace(/\s/g, '')
                              ? "border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-500/20"
                              : "border-border hover:border-foreground/30 bg-background"
                          }`}
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Cor do Acabamento</Label>
                  <RadioGroup value={selectedColor} onValueChange={handleColorChange} className="flex gap-4">
                    {["orange", "titanium", "gold", "blue"].map((color) => {
                      const bgColors: Record<string, string> = {
                        orange: "bg-orange-500",
                        titanium: "bg-slate-700",
                        gold: "bg-yellow-400",
                        blue: "bg-blue-900"
                      };
                      return (
                        <div key={color} className="flex items-center space-x-2">
                          <RadioGroupItem value={color} id={`c-${color}`} className="peer sr-only" />
                          <Label
                            htmlFor={`c-${color}`}
                            className={`w-12 h-12 rounded-full ${bgColors[color]} cursor-pointer border-2 transition-all ${
                              selectedColor === color ? "border-blue-500 ring-4 ring-blue-500/10 scale-110" : "border-transparent"
                            }`}
                          />
                        </div>
                      );
                    })}
                  </RadioGroup>
                </div>
                
                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-muted-foreground px-2 pt-2">
                  <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Frete Grátis</span>
                  <span className="flex items-center gap-1"><Check className="w-3 h-3" /> 30 Dias Garantia</span>
                  <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Envio Imediato</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight">
                  Design King Pro <br />
                  <span className="text-blue-600">Série 17 Premium</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  A King Pro não é apenas uma capa, é uma evolução completa para o seu iPhone. Desenvolvida com engenharia de precisão, ela combina a estética futurista do novo design da Apple com uma proteção que redefine os padrões do mercado.
                </p>
              </div>

              <div className="grid gap-8">
                <div className="flex gap-5 group">
                  <div className="h-14 w-14 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <Shield className="h-7 w-7 text-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl font-heading">Protetor de Lentes de Safira 3.0</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      Diferente de capas comuns, a King Pro possui proteção individual para cada lente. Utilizamos vidro de safira sintética de alta transparência que protege contra riscos, poeira e impactos diretos, garantindo que suas fotos e vídeos mantenham 100% da nitidez original sem reflexos indesejados.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="h-14 w-14 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <Smartphone className="h-7 w-7 text-purple-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl font-heading">Acabamento em Vidro Fosco AG</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      Sinta a exclusividade em cada toque. Nossa tecnologia AG Glass (Anti-Glare) reproduz o acabamento acetinado do iPhone 17. O vidro temperado 9H na traseira é oleofóbico, o que significa que é totalmente resistente a marcas de dedos, oleosidade e riscos, mantendo o visual de novo por muito mais tempo.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="h-14 w-14 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <Zap className="h-7 w-7 text-amber-500" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl font-heading">Tecnologia MagSafe Blindada</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      Equipada com um anel de 38 ímãs de neodímio N52, a King Pro oferece uma conexão magnética 2x mais forte que as capas convencionais. Carregue seu iPhone sem fios com máxima velocidade e utilize qualquer acessório MagSafe com a segurança de que ele não irá se soltar, mesmo em movimento.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="h-14 w-14 shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                    <Shield className="h-7 w-7 text-green-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl font-heading">Bordas de Absorção de Impacto</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                      A moldura lateral é construída em polímero elástico de alta densidade que absorve até 98% da força de um impacto. O design ultra-fino esconde uma engenharia de proteção de nível militar, garantindo que seu iPhone sobreviva a quedas de até 2 metros de altura sem danos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden bg-black flex items-center justify-center">
              <video 
                src={productVideo} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">O que nossos clientes dizem</h2>
            <div className="flex justify-center items-center gap-2">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="font-bold">4.9/5.0</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Maria Silva", model: "iPhone 14 Pro", text: "Capa perfeita! O acabamento fosco é exatamente como nas fotos. Não escorrega e protege muito bem." },
              { name: "João Santos", model: "iPhone 15", text: "Melhor custo-benefício! Aparência premium e proteção real. Já derrubei várias vezes e o celular está intacto." },
              { name: "Ana Costa", model: "iPhone 13 Pro Max", text: "Adorei o toque suave e o visual luxuoso. Todo mundo pergunta onde comprei. Super recomendo!" },
              { name: "Pedro Oliveira", model: "iPhone 12 Pro", text: "Qualidade excelente! A capa encaixa perfeitamente e o acabamento fosco realmente elimina os reflexos." },
              { name: "Carla Mendes", model: "iPhone 15 Pro Max", text: "Entrega rápida e produto de alta qualidade. Vale muito a pena pelo preço oferecido." },
              { name: "Roberto Lima", model: "iPhone 14", text: "Material resistente e visual elegante. A proteção é completa e não interfere no uso do celular." },
              { name: "Fernanda Souza", model: "iPhone 13", text: "Transformou completamente o visual do meu iPhone! Parece realmente um iPhone 17. Recomendo!" },
              { name: "Lucas Almeida", model: "iPhone 15 Pro", text: "Excelente qualidade! O vidro fosco é perfeito e a proteção é top. Comprei duas unidades." },
              { name: "Juliana Ferreira", model: "iPhone 14 Plus", text: "Produto incrível! Visual premium e proteção real. Já indiquei para várias amigas." },
              { name: "Rafael Costa", model: "iPhone 16 Pro", text: "Melhor compra que fiz! A capa é linda, protege bem e o preço é justo. Super recomendo!" }
            ].map((review, i) => (
              <div key={i} className="bg-secondary/20 p-8 rounded-3xl border border-border/50 space-y-4 hover:bg-secondary/30 transition-colors">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="italic text-muted-foreground">"{review.text}"</p>
                <div>
                  <p className="font-bold">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.model}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl font-heading font-bold text-center mb-10">Dúvidas Frequentes</h2>
          <Accordion type="single" collapsible>
            <AccordionItem value="1">
              <AccordionTrigger>A capa é compatível com MagSafe?</AccordionTrigger>
              <AccordionContent>Sim, suporta carregamento por indução perfeitamente.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionTrigger>O vidro traseiro pode quebrar?</AccordionTrigger>
              <AccordionContent>É feito de vidro temperado 9H ultra resistente, projetado para suportar quedas e riscos do dia a dia.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <img src={logoImg} alt="King Cases" className="h-32 w-auto object-contain mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">© 2025 King Cases. A melhor proteção premium para seu iPhone.</p>
        </div>
      </footer>
    </div>
  );
}