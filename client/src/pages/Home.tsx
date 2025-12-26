import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Shield, Smartphone, Zap, Check, ArrowRight } from "lucide-react";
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
import imgTitanium from "@assets/generated_images/natural_titanium_iphone_case_back_view_isolated.png";
import imgSilver from "@assets/generated_images/silver_white_iphone_case_side_angle_isolated.png";
import imgBlue from "@assets/generated_images/deep_blue_iphone_case_floating_isolated.png";
import imgGold from "@assets/generated_images/soft_gold_iphone_case_back_view_isolated.png";
import textureImage from "@assets/generated_images/close_up_matte_glass_texture_detail.png";

export default function Home() {
  const [selectedColor, setSelectedColor] = useState("titanium");
  const [selectedModel, setSelectedModel] = useState("15promax");

  const colorImages: Record<string, string> = {
    titanium: imgTitanium,
    silver: imgSilver,
    blue: imgBlue,
    gold: imgGold
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="font-heading font-bold text-xl tracking-tighter">AG GLASS</div>
          <Button size="sm" className="rounded-full px-6 font-medium">
            Comprar Agora
          </Button>
        </div>
      </nav>

      {/* Hero + Buy Section (Combined at top) */}
      <section id="buy-section" className="relative pt-24 pb-12 md:pt-32 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left: Product Visuals */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square bg-secondary/10 rounded-[2.5rem] overflow-hidden flex items-center justify-center p-4 md:p-8 border border-border/30"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent opacity-30"></div>
              <AnimatePresence mode="wait">
                <motion.img 
                  key={selectedColor}
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  src={colorImages[selectedColor]}
                  alt={`iPhone Case ${selectedColor}`}
                  className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-10 mix-blend-multiply"
                />
              </AnimatePresence>
              <div className="absolute bottom-6 left-6 flex gap-2">
                <div className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm">Pronta Entrega</div>
                <div className="bg-white/80 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-foreground shadow-sm">Premium Edition</div>
              </div>
            </motion.div>

            {/* Right: Copy + Selection */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-yellow-500">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">(2.847 avaliações)</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tighter leading-tight">
                  Capa AG Glass Premium <br />
                  <span className="text-muted-foreground uppercase text-2xl md:text-3xl tracking-normal">Efeito Titanium 16</span>
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Transforme seu iPhone com a exclusividade do vidro fosco AG. Design ultra-fino, proteção de nível militar e o toque sedoso que você merece.
                </p>

                <div className="flex items-center gap-4 py-2">
                  <span className="text-3xl font-bold text-blue-600">R$ 79,90</span>
                  <span className="text-xl text-muted-foreground line-through">R$ 139,90</span>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">42% OFF</span>
                </div>
              </motion.div>

              {/* Selection Logic */}
              <div className="space-y-6 pt-4 border-t border-border">
                <div className="space-y-3">
                  <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Modelo do iPhone</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["15 Pro Max", "15 Pro", "15", "14 Pro Max", "14 Pro", "13 Pro Max"].map((model) => (
                      <button
                        key={model}
                        onClick={() => setSelectedModel(model.toLowerCase().replace(/\s/g, ''))}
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
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Cor do Acabamento</Label>
                  <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex gap-4">
                    {["titanium", "silver", "blue", "gold"].map((color) => {
                      const bgColors: Record<string, string> = {
                        titanium: "bg-slate-700",
                        silver: "bg-gray-200",
                        blue: "bg-blue-900",
                        gold: "bg-amber-200"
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

                <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl flex items-start gap-3">
                  <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-sm text-blue-800 leading-tight">
                    <span className="font-bold">OFERTA:</span> Leve a 2ª unidade com <span className="font-bold">50% DE DESCONTO</span>. 
                  </p>
                </div>

                <Button size="lg" className="w-full rounded-2xl h-14 text-lg font-bold shadow-xl shadow-blue-500/20">
                  Comprar Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                
                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-muted-foreground px-2">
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
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold">Por que escolher a AG Glass?</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Smartphone className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Textura de Vidro Fosco</h3>
                    <p className="text-muted-foreground">A mesma sensação tátil do iPhone original. Suave ao toque e totalmente resistente a marcas de dedos.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <Shield className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Proteção de Câmeras 3.0</h3>
                    <p className="text-muted-foreground">Lentes de safira sintética integradas que protegem sem perder 1% da qualidade das suas fotos.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img src={textureImage} alt="Detalle Textura" className="object-cover w-full h-full" />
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

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Maria Silva", model: "iPhone 14 Pro", text: "Capa perfeita! O acabamento fosco é exatamente como nas fotos. Não escorrega e protege muito bem." },
              { name: "João Santos", model: "iPhone 15", text: "Melhor custo-benefício! Aparência premium e proteção real. Já derrubei várias vezes e o celular está intacto." },
              { name: "Ana Costa", model: "iPhone 13 Pro Max", text: "Adorei o toque suave e o visual luxuoso. Todo mundo pergunta onde comprei. Super recomendo!" }
            ].map((review, i) => (
              <div key={i} className="bg-secondary/20 p-8 rounded-3xl border border-border/50 space-y-4">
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
          <div className="font-heading font-bold text-xl mb-4">AG GLASS</div>
          <p className="text-sm text-muted-foreground">© 2025 AG Glass. A melhor proteção premium para seu iPhone.</p>
        </div>
      </footer>
    </div>
  );
}