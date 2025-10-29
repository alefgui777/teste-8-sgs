import React, { useState } from 'react';
import { Menu, X, Phone, Mail, Clock } from 'lucide-react';
import { menuData, contactData } from '../mock';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1410]">
      {/* Header/Navbar */}
      <header className="fixed top-0 w-full z-50 bg-[#1a1410]/95 backdrop-blur-sm border-b border-[#8b6f47]/20">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl md:text-3xl font-bold text-[#d4af37] tracking-wider">
              AGRO RANCHO <span className="text-[#c19a6b]">8 SEGUNDOS</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('cardapio')} className="text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Cardápio
              </button>
              <button onClick={() => scrollToSection('bebidas')} className="text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Bebidas
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Contato
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#d4af37]"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-[#8b6f47]/20 pt-4">
              <button onClick={() => scrollToSection('cardapio')} className="block text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Cardápio
              </button>
              <button onClick={() => scrollToSection('bebidas')} className="block text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Bebidas
              </button>
              <button onClick={() => scrollToSection('contato')} className="block text-[#e8d4b8] hover:text-[#d4af37] transition-colors duration-300">
                Contato
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 20, 16, 0.75), rgba(26, 20, 16, 0.85)), url('https://images.unsplash.com/photo-1649994158165-456d57adabea?w=1920')`
          }}
        />
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(26,20,16,0.8)_100%)]" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-[#d4af37] tracking-wider drop-shadow-2xl">
              AGRO RANCHO
            </h1>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#c19a6b] tracking-widest drop-shadow-2xl">
              8 SEGUNDOS
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
            <p className="text-xl md:text-2xl text-[#e8d4b8] max-w-2xl mx-auto leading-relaxed">
              O verdadeiro sabor do Velho Oeste com a sofisticação moderna
            </p>
            <Button 
              onClick={() => scrollToSection('cardapio')}
              className="mt-8 bg-[#8b6f47] hover:bg-[#d4af37] text-white px-12 py-6 text-lg font-semibold rounded-none border-2 border-[#d4af37] transition-all duration-300 hover:scale-105"
            >
              Ver Cardápio
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#d4af37] rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-[#d4af37] rounded-full" />
          </div>
        </div>
      </section>

      {/* Cardápio Section */}
      <section id="cardapio" className="py-20 bg-gradient-to-b from-[#1a1410] to-[#2a1f18]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-[#d4af37] mb-4 tracking-wider">Nosso Cardápio</h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-4" />
            <p className="text-[#c19a6b] text-xl">Sabores que conquistam como um verdadeiro cowboy</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuData.lanches.map((item) => (
              <Card 
                key={item.id} 
                className={`bg-[#2a1f18] border-2 border-[#8b6f47] overflow-hidden group hover:border-[#d4af37] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#d4af37]/20 ${
                  item.featured ? 'md:col-span-2 lg:col-span-1 lg:row-span-1' : ''
                }`}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {item.featured && (
                    <div className="absolute top-4 right-4 bg-[#d4af37] text-[#1a1410] px-4 py-2 font-bold text-sm tracking-wider">
                      ESPECIAL
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410] to-transparent opacity-60" />
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-2xl font-bold text-[#d4af37] tracking-wide">{item.name}</h3>
                  <p className="text-[#c19a6b] leading-relaxed">{item.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#8b6f47]/30">
                    <span className="text-3xl font-bold text-[#d4af37]">{item.price}</span>
                    <Button className="bg-[#8b6f47] hover:bg-[#d4af37] text-white px-6 py-2 rounded-none border border-[#d4af37] transition-colors duration-300">
                      Pedir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bebidas e Acompanhamentos */}
      <section id="bebidas" className="py-20 bg-[#1a1410]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Bebidas */}
            <div>
              <h2 className="text-4xl font-bold text-[#d4af37] mb-8 tracking-wider">Bebidas</h2>
              <div className="space-y-4">
                {menuData.bebidas.map((bebida) => (
                  <div 
                    key={bebida.id}
                    className="flex items-center justify-between bg-[#2a1f18] p-4 border border-[#8b6f47]/30 hover:border-[#d4af37] transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="text-[#e8d4b8] text-lg">{bebida.name}</span>
                    <span className="text-[#d4af37] font-bold text-xl">{bebida.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Acompanhamentos */}
            <div>
              <h2 className="text-4xl font-bold text-[#d4af37] mb-8 tracking-wider">Acompanhamentos</h2>
              <div className="space-y-4">
                {menuData.acompanhamentos.map((acomp) => (
                  <div 
                    key={acomp.id}
                    className="flex items-center justify-between bg-[#2a1f18] p-4 border border-[#8b6f47]/30 hover:border-[#d4af37] transition-all duration-300 hover:translate-x-2"
                  >
                    <span className="text-[#e8d4b8] text-lg">{acomp.name}</span>
                    <span className="text-[#d4af37] font-bold text-xl">{acomp.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer/Contato */}
      <footer id="contato" className="bg-gradient-to-b from-[#1a1410] to-[#0f0a08] py-16 border-t-2 border-[#8b6f47]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-[#d4af37] mb-4 tracking-wider">Contato</h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-[#2a1f18] border border-[#8b6f47]/30 hover:border-[#d4af37] transition-all duration-300">
              <Phone className="w-12 h-12 text-[#d4af37] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#d4af37] mb-2">WhatsApp</h3>
              <p className="text-[#c19a6b] text-lg">{contactData.whatsapp}</p>
            </div>

            <div className="text-center p-6 bg-[#2a1f18] border border-[#8b6f47]/30 hover:border-[#d4af37] transition-all duration-300">
              <Mail className="w-12 h-12 text-[#d4af37] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#d4af37] mb-2">E-mail</h3>
              <p className="text-[#c19a6b] break-all">{contactData.email}</p>
            </div>

            <div className="text-center p-6 bg-[#2a1f18] border border-[#8b6f47]/30 hover:border-[#d4af37] transition-all duration-300">
              <Clock className="w-12 h-12 text-[#d4af37] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#d4af37] mb-2">Horário</h3>
              <p className="text-[#c19a6b]">{contactData.horario}</p>
            </div>
          </div>

          <div className="text-center mt-12 pt-8 border-t border-[#8b6f47]/30">
            <p className="text-[#8b6f47] text-lg mb-4">AGRO RANCHO 8 SEGUNDOS</p>
            <p className="text-[#8b6f47]">© 2025 - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;