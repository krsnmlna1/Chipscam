import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Instagram, MessageCircle } from 'lucide-react';

const PREORDER_LINK = "#google-form-or-wa-link"; // Replace with actual link

// Reusable Editorial Button Component
function NeoButton({ children, href, className = '' }: { children: React.ReactNode, href?: string, className?: string }) {
  const cleanClassName = className.replace(/bg-brand-[a-z]+|text-brand-[a-z]+|rounded-[a-z]+/g, '');
  const baseClass = `inline-flex items-center justify-center font-black uppercase tracking-widest text-[16px] md:text-xl border-4 border-brand-brown bg-brand-orange text-white shadow-[8px_8px_0_0_#431407] hover:shadow-none hover:translate-y-[8px] hover:translate-x-[8px] transition-all px-8 py-4 ${cleanClassName}`;
  
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>{children}</a>;
  }
  return <button className={baseClass}>{children}</button>;
}

// Reusable Editorial Card Component
function NeoCard({ children, className = '', bgColor = 'bg-white' }: { children: React.ReactNode, className?: string, bgColor?: string }) {
  return (
    <div className={`border-2 border-brand-brown ${bgColor} shadow-[4px_4px_0_0_#431407] p-6 lg:p-8 ${className}`}>
      {children}
    </div>
  );
}

const toppings = [
  { id: 1, name: "Dada Ayam", desc: "Tinggi protein, anti lemes pas nugas!", emoji: "🍗", color: "bg-[#FFD1AF]" },
  { id: 2, name: "Keju Lumer", desc: "Gurihnya bikin nagih sampe jilatin jari.", emoji: "🧀", color: "bg-[#FFE874]" },
  { id: 3, name: "Selada", desc: "Biar ada ijo-ijonya, krenyes seger!", emoji: "🥬", color: "bg-brand-green" },
  { id: 4, name: "Jagung Manis", desc: "Manis-manis asik buat balancing rasa.", emoji: "🌽", color: "bg-[#FFF6A4]" },
  { id: 5, name: "Wortel", desc: "Ekstra crunchy, bantu mata melek baca text book.", emoji: "🥕", color: "bg-[#FFC98B]" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-brand-light text-brand-brown font-sans overflow-x-hidden selection:bg-brand-yellow">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 px-4 py-4 lg:py-6 max-w-7xl mx-auto w-full flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 border-2 border-brand-brown bg-white px-3 py-1 shadow-[4px_4px_0_0_#431407] uppercase">
          <span className="text-2xl font-black">🥔 Chipscam</span>
        </div>
        <div className="pointer-events-auto hidden md:block">
          <NeoButton href={PREORDER_LINK} className="!py-3 !px-6 !text-sm !shadow-[4px_4px_0_0_#431407] hover:!translate-y-[4px] hover:!translate-x-[4px]">
            Pre-Order
          </NeoButton>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 w-full">
        {/* HERO SECTION */}
        <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start gap-4 relative z-10"
          >
            <div className="inline-block bg-brand-orange text-white px-4 py-1 text-xs font-black uppercase tracking-widest border-2 border-brand-brown shadow-[2px_2px_0_0_#431407]">
              <span>Batch #1 Segera Buka!</span>
            </div>
            
            <h1 className="font-display text-[70px] lg:text-[110px] leading-[0.85] uppercase text-brand-brown tracking-normal">
              KERIPIK CAMPUR
              <span className="block text-brand-orange">PALING RAME!</span>
            </h1>
            
            <p className="text-lg font-medium max-w-md opacity-80 border-l-4 border-brand-yellow pl-4 mb-4">
              Bosen ngemil keripik gitu-gitu aja? Chipscam hadir bawa keripik kentang dengan topping absurd yang ternyata enak banget!
            </p>
            
            <div className="mt-4 w-full sm:w-auto">
              <NeoButton href={PREORDER_LINK} className="w-full sm:w-auto group">
                Amankan Slot Pre-Order
              </NeoButton>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60 mt-2">*Edisi terbatas, awas kehabisan kuota!</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[400px] lg:h-[550px] w-full flex items-center justify-center p-8"
          >
            {/* Playful abstract composition representing the product since we don't have a photo */}
            <div className="absolute inset-0 bg-brand-yellow rounded-none blur-xl opacity-20"></div>
            
            <motion.div 
              animate={{ rotate: [0, -2, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[320px] aspect-[3/4] border-4 border-brand-brown rounded-none bg-[#FF5C00] shadow-[12px_12px_0_0_#431407] flex flex-col items-center justify-center overflow-hidden"
            >
              <div className="absolute top-0 w-full h-12 flex justify-around items-center border-b-4 border-brand-brown bg-[#FF8033]">
                <div className="w-4 h-4 border-2 border-brand-brown rounded-none bg-white"></div>
                <div className="w-4 h-4 border-2 border-brand-brown rounded-none bg-white"></div>
                <div className="w-4 h-4 border-2 border-brand-brown rounded-none bg-white"></div>
                <div className="w-4 h-4 border-2 border-brand-brown rounded-none bg-white"></div>
              </div>
              <h2 className="text-white font-display text-[70px] leading-none drop-shadow-[4px_4px_0_#431407] mt-8 uppercase">Chips<br/>cam</h2>
              <p className="text-white font-black bg-brand-brown px-4 py-1 mt-4 border-2 border-white tracking-widest uppercase text-xs">CAMPUR ADUK</p>
              
              {/* Floating Element: Chips */}
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute bottom-12 -left-6 text-7xl drop-shadow-[4px_4px_0_#431407]">🥔</motion.div>
              <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 0.5 }} className="absolute top-1/3 -right-8 text-6xl drop-shadow-[4px_4px_0_#431407]">✨</motion.div>
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1 }} className="absolute -bottom-4 right-2 text-7xl drop-shadow-[4px_4px_0_#431407]">🔥</motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* PRODUCT SHOWCASE SECTION */}
        <section className="py-16 lg:py-24 relative">
          <div className="absolute top-0 inset-x-0 h-px bg-brand-brown opacity-20 hidden md:block"></div>
          
          <div className="mb-12 flex flex-col items-center">
            <h2 className="font-display text-[50px] lg:text-[70px] leading-[0.85] uppercase mb-4 text-center">BUKAN KERIPIK BIASA!</h2>
            <p className="text-lg font-medium max-w-2xl text-center opacity-80 border-l-4 border-brand-yellow pl-4">Satu bungkus dapet sensasi komplit. Nih topping yang bikin Chipscam beda dari yang lain:</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 auto-rows-fr">
            {toppings.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <NeoCard bgColor={item.color} className="h-full flex flex-col justify-center items-center text-center group hover:-translate-y-2 transition-transform duration-300 p-4 lg:p-6 !border-2 !shadow-[4px_4px_0_0_#431407]">
                  <div className="w-12 h-12 bg-brand-brown text-white rounded-full flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform shadow-[2px_2px_0_0_#431407]">
                     {item.emoji}
                  </div>
                  <h3 className="font-black uppercase text-xs tracking-widest text-brand-brown">{item.name}</h3>
                </NeoCard>
              </motion.div>
            ))}
            
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
              <NeoCard bgColor="bg-brand-brown" className="h-full flex flex-col items-center justify-center text-white p-4 lg:p-6 !border-2 !shadow-[4px_4px_0_0_#431407]">
                 <div className="w-12 h-12 bg-white text-brand-brown rounded-full flex items-center justify-center text-xs font-black mb-3 italic">
                    TEA
                 </div>
                 <span className="font-black uppercase text-xs italic tracking-widest text-center">Free<br/>Es Teh</span>
              </NeoCard>
            </motion.div>
          </div>
        </section>

        {/* DRINKS SECTION */}
        <section className="py-16 lg:py-24">
          <NeoCard bgColor="bg-[#FFFBEB]" className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-block px-4 py-1 bg-brand-orange text-white text-xs font-black uppercase mb-4 tracking-widest shadow-[2px_2px_0_0_#431407]">
                Combo Mantap
              </div>
              <h2 className="font-display text-[50px] lg:text-[70px] leading-[0.85] uppercase mb-4">Seret Habis Ngunyah?</h2>
              <p className="text-lg font-medium opacity-80 border-l-4 border-brand-yellow pl-4 mb-4">Tenang! Kita juga siapin <strong className="font-black bg-brand-yellow text-brand-brown px-2 py-0.5 ml-1 inline-block">Es Teh Manis</strong> dingin yang segernya nembus sampe ke jiwa. Cocok banget buat netralin mulut.</p>
              
              <div className="inline-flex flex-wrap items-center gap-4 bg-white border-4 border-brand-brown p-4 shadow-[4px_4px_0_0_#431407]">
                <span className="text-5xl">🧊</span>
                <span className="text-5xl">🥤</span>
                <div className="h-10 w-1 bg-brand-brown mx-2 hidden sm:block"></div>
                <div className="text-left mt-2 sm:mt-0">
                  <p className="font-display text-2xl uppercase leading-none text-brand-brown">ES TEH JUMBO</p>
                  <p className="font-bold uppercase tracking-widest text-sm mt-1 opacity-80 text-brand-orange">Cuma +Rp 5rb aja!</p>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-1/3 flex justify-center mt-8 lg:mt-0">
               <motion.div 
                 animate={{ rotate: [-2, 2, -2], y: [-5, 5, -5] }}
                 transition={{ repeat: Infinity, duration: 4 }}
                 className="relative w-48 h-64 border-4 border-brand-brown bg-gradient-to-b from-[#FFF2D7] to-[#D58C37] shadow-[8px_8px_0_0_#431407] flex flex-col justify-end p-4 z-10"
               >
                 <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-4 h-24 bg-[#FF4545] border-x-4 border-b-4 border-t border-brand-brown z-0 transform rotate-12"></div>
                 <div className="w-full h-3/4 border-2 border-dashed border-brand-brown/40 flex flex-col justify-end pb-2 opacity-60">
                    <div className="w-full h-8 flex justify-between px-2">
                       <span className="text-2xl mt-4">🧊</span>
                       <span className="text-2xl -mt-2">🧊</span>
                    </div>
                 </div>
               </motion.div>
            </div>
          </NeoCard>
        </section>

      </main>

      {/* FOOTER & FINAL CTA */}
      <footer className="mt-12 bg-white text-brand-brown relative border-t-4 border-brand-brown">
        <div className="max-w-7xl mx-auto px-4 py-16 lg:py-24 text-center">
          <h2 className="font-display text-[60px] lg:text-[90px] leading-[0.85] uppercase mb-6 text-brand-brown drop-shadow-[4px_4px_0_#FACC15]">JANGAN SAMPE NYESEL!</h2>
          <p className="text-lg font-medium mb-12 max-w-2xl mx-auto opacity-80 border-l-4 border-brand-orange pl-4 inline-block text-left">Produksi batch ini terbatas. Amankan slot pre-order keripik campur paling fenomenal sekarang juga!</p>
          
          <div className="flex flex-col items-center">
            <NeoButton href={PREORDER_LINK} className="w-full lg:w-auto">
              GAS PRE-ORDER SEKARANG!
            </NeoButton>
          </div>
          
          <div className="mt-16 pt-8 border-t-2 border-brand-brown opacity-80 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="text-xs font-bold uppercase tracking-widest text-center md:text-left flex-1">
              © {new Date().getFullYear()} Chipscam Indonesia<br/>Street Food Elevation
            </div>
            
            <div className="flex gap-4 md:gap-8 text-xs font-black uppercase italic justify-center flex-1">
              <span>No Preservatives</span>
              <span>Fresh Ingredients</span>
              <span>Daily Mixed</span>
            </div>
            
            <div className="text-xs font-bold uppercase tracking-widest text-center md:text-right flex-1">
              IG: @chipscam.id<br/>Campus Delivery Only
            </div>
          </div>
        </div>
      </footer>
      
      {/* Mobile Sticky CTA Bottom */}
      <div className="md:hidden fixed bottom-6 left-0 right-0 px-4 z-50 flex justify-center pointer-events-none">
         <NeoButton href={PREORDER_LINK} className="w-full shadow-[4px_4px_0_0_#431407] scale-100 pointer-events-auto text-base">
            Amankan Slot (Pre-Order)
         </NeoButton>
      </div>
    </div>
  );
}
