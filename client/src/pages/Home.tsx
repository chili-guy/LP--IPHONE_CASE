import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Shield, Smartphone, Zap, Check, ChevronRight, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Assets
import heroImage from "@assets/generated_images/premium_matte_titanium_iphone_case_floating.png";
import textureImage from "@assets/generated_images/close_up_matte_glass_texture_detail.png";
import lifestyleImage from "@assets/generated_images/lifestyle_shot_holding_the_phone_case.png";

export default function Home() {
  const [selectedColor, setSelectedColor] = useState("titanium");
  const [selectedModel, setSelectedModel] = useState("15promax");

  const scrollToBuy = () => {
    document.getElementById("buy-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border/40">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="font-heading font-bold text-xl tracking-tighter">AG GLASS</div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Design</a>
            <a href="#protection" className="hover:text-foreground transition-colors">Proteção</a>
            <a href="#reviews" className="hover:text-foreground transition-colors">Avaliações</a>
          </div>
          <Button onClick={scrollToBuy} size="sm" className="rounded-full px-6 font-medium">
            Comprar Agora
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium bg-secondary/50 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
                Novo Lançamento
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tighter leading-[1.1]">
                O Futuro em <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/60">
                  Suas Mãos.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-[500px] leading-relaxed">
                Transforme seu iPhone com a elegância do vidro fosco AG. 
                Design ultra-fino, proteção de nível militar e acabamento premium que redefine a exclusividade.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button onClick={scrollToBuy} size="lg" className="rounded-full text-base px-8 h-12">
                  Garantir o Meu
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="lg" className="rounded-full text-base px-8 h-12 bg-transparent hover:bg-secondary/50">
                      Ver Detalhes
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-heading">Especificações Técnicas</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Material</h4>
                          <p className="font-medium">Vidro Temperado Fosco (AG Glass)</p>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Estrutura</h4>
                          <p className="font-medium">TPU Soft Edge + Policarbonato</p>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Acabamento</h4>
                          <p className="font-medium">Anti-impressão digital (Oleofóbico)</p>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Proteção</h4>
                          <p className="font-medium">Lentes Integradas + Anti-impacto</p>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" className="w-full h-full" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p><span className="font-semibold text-foreground">4.9/5</span> de 2.800+ avaliações</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-full blur-3xl opacity-50 transform -translate-y-10"></div>
              <img 
                src={heroImage} 
                alt="iPhone Case Premium" 
                className="w-full h-auto object-contain drop-shadow-2xl relative z-10 transform hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logos/Trust */}
      <section className="py-10 border-y border-border/40 bg-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-widest">Tecnologia Certificada</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
            {["Ultra Resistant", "Anti-Fingerprint", "9H Glass", "Lens Protection"].map((brand) => (
              <div key={brand} className="text-lg font-bold font-heading">{brand}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-heading font-bold">Design Elevado</h2>
            <p className="text-muted-foreground text-lg">
              Não é apenas uma capa. É uma atualização completa para o visual e a sensação do seu dispositivo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group rounded-3xl bg-secondary/30 p-8 hover:bg-secondary/50 transition-colors duration-300 border border-border/50">
              <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">Proteção de Elite</h3>
              <p className="text-muted-foreground leading-relaxed">
                Vidro temperado 9H na traseira e bordas em TPU macio que absorvem impactos. Proteção total sem adicionar volume desnecessário.
              </p>
            </div>

            <div className="group rounded-3xl bg-secondary/30 p-8 hover:bg-secondary/50 transition-colors duration-300 border border-border/50">
              <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Smartphone className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">Toque Premium</h3>
              <p className="text-muted-foreground leading-relaxed">
                A tecnologia AG Frost proporciona uma textura suave, sedosa e que não marca digitais. A sensação de segurar o iPhone original, mas melhor.
              </p>
            </div>

            <div className="group rounded-3xl bg-secondary/30 p-8 hover:bg-secondary/50 transition-colors duration-300 border border-border/50">
              <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-heading">MagSafe Ready</h3>
              <p className="text-muted-foreground leading-relaxed">
                Totalmente compatível com carregamento sem fio. Ímãs alinhados com precisão para uma conexão rápida e segura.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlight - Split Panel */}
      <section className="py-20 bg-foreground text-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative rounded-3xl overflow-hidden aspect-square md:aspect-auto md:h-[600px]">
              <img 
                src={textureImage} 
                alt="Texture Detail" 
                className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
                Proteção de Lentes <br />
                <span className="text-white/50">Integrada.</span>
              </h2>
              <p className="text-lg text-white/70 leading-relaxed max-w-md">
                Esqueça as películas de câmera que estragam a qualidade das fotos. 
                Nossa capa possui proteção individual para cada lente, feita do mesmo vidro de alta transparência.
                Segurança máxima, clareza absoluta.
              </p>
              
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Check className="h-4 w-4" />
                  </div>
                  <span>Vidro 9H Anti-Risco</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Check className="h-4 w-4" />
                  </div>
                  <span>Transparência de Cristal</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Check className="h-4 w-4" />
                  </div>
                  <span>Design Flat (Sem ressaltos)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle / Emotional */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative rounded-[2rem] overflow-hidden min-h-[500px] flex items-center">
            <img 
              src={lifestyleImage} 
              alt="Lifestyle" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div className="relative z-10 p-8 md:p-16 max-w-2xl mt-auto">
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                Mais que proteção. <br />
                Um statement.
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-lg">
                Projetada para quem não aceita o básico. O acabamento fosco e as cores sofisticadas transformam seu dispositivo em uma peça de design.
              </p>
              <Button onClick={scrollToBuy} size="lg" className="rounded-full bg-white text-black hover:bg-white/90 border-none">
                Ver Coleção
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Buy Section */}
      <section id="buy-section" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-background rounded-[2rem] shadow-xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12 bg-secondary/20 flex flex-col justify-center items-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent opacity-50"></div>
                <motion.img 
                  key={selectedColor}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  src={heroImage} // In a real app, this would change based on color
                  alt="Product Selection"
                  className="w-full max-w-sm drop-shadow-2xl z-10"
                />
              </div>
              
              <div className="p-8 md:p-12 space-y-8">
                <div>
                  <h2 className="text-3xl font-heading font-bold mb-2">Capa AG Glass Premium</h2>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-blue-600">R$ 79,90</span>
                    <span className="text-lg text-muted-foreground line-through">R$ 139,90</span>
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">42% OFF</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-semibold">Modelo do iPhone</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["15 Pro Max", "15 Pro", "15", "14 Pro Max", "14 Pro", "13 Pro Max"].map((model) => (
                      <button
                        key={model}
                        onClick={() => setSelectedModel(model.toLowerCase().replace(/\s/g, ''))}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          selectedModel === model.toLowerCase().replace(/\s/g, '')
                            ? "border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500"
                            : "border-border hover:border-foreground/30 bg-background"
                        }`}
                      >
                        {model}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-semibold">Cor</Label>
                  <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="titanium" id="c-titanium" className="peer sr-only" />
                      <Label
                        htmlFor="c-titanium"
                        className={`w-10 h-10 rounded-full bg-slate-700 cursor-pointer border-2 ${
                          selectedColor === "titanium" ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2" : "border-transparent"
                        }`}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="silver" id="c-silver" className="peer sr-only" />
                      <Label
                        htmlFor="c-silver"
                        className={`w-10 h-10 rounded-full bg-gray-200 cursor-pointer border-2 ${
                          selectedColor === "silver" ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2" : "border-transparent"
                        }`}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="blue" id="c-blue" className="peer sr-only" />
                      <Label
                        htmlFor="c-blue"
                        className={`w-10 h-10 rounded-full bg-blue-900 cursor-pointer border-2 ${
                          selectedColor === "blue" ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2" : "border-transparent"
                        }`}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="gold" id="c-gold" className="peer sr-only" />
                      <Label
                        htmlFor="c-gold"
                        className={`w-10 h-10 rounded-full bg-amber-200 cursor-pointer border-2 ${
                          selectedColor === "gold" ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2" : "border-transparent"
                        }`}
                      />
                    </div>
                  </RadioGroup>
                  <p className="text-sm text-muted-foreground capitalize">Cor selecionada: {selectedColor}</p>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                  <Zap className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <span className="font-bold text-blue-800">Oferta Especial:</span>
                    <p className="text-blue-700 leading-tight mt-1">
                      Leve a segunda unidade com <span className="font-bold">50% de desconto</span>. Desconto aplicado automaticamente no checkout.
                    </p>
                  </div>
                </div>

                <Button size="lg" className="w-full rounded-full h-14 text-lg font-bold shadow-lg shadow-blue-500/20">
                  Comprar Agora
                </Button>
                
                <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
                  <Shield className="h-3 w-3" />
                  Garantia de 30 dias • Frete Grátis • Compra Segura
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Perguntas Frequentes</h2>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-medium">A capa protege mesmo contra quedas?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Sim! Nossa capa utiliza tecnologia de absorção de impacto nas bordas e vidro temperado 9H na traseira, oferecendo proteção superior contra quedas acidentais do dia a dia.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-medium">Funciona com carregamento sem fio (MagSafe)?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Absolutamente. A capa é ultrafina e possui materiais que não bloqueiam o sinal, permitindo o carregamento sem fio e uso de acessórios MagSafe sem problemas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-medium">O vidro traseiro quebra fácil?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Utilizamos vidro temperado de alta resistência (9H), o mesmo nível de dureza de películas premium. É muito resistente a riscos e quebras sob uso normal.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-medium">Qual o prazo de entrega?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                O envio é imediato após a confirmação do pagamento. O prazo médio de entrega é de 5 a 10 dias úteis para todo o Brasil.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="font-heading font-bold text-2xl tracking-tighter mb-6">AG GLASS</div>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
            Elevando o padrão de proteção e design para o seu iPhone. 
            © 2025 AG Glass. Todos os direitos reservados.
          </p>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Termos de Uso</a>
            <a href="#" className="hover:text-foreground">Política de Privacidade</a>
            <a href="#" className="hover:text-foreground">Trocas e Devoluções</a>
          </div>
        </div>
      </footer>
    </div>
  );
}