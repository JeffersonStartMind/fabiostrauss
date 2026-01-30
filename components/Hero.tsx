import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToSelection = () => {
    document.getElementById('selection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian">
      {/* Background Image: cinematic, centered, anchored to top to prevent head cut */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent z-10" />
        <img
          src="/fabio-rank-1.jpg"
          alt="Dr. Fábio Strauss"
          className="w-full h-full object-cover object-[center_20%] opacity-50"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 pt-20 text-center md:text-left">
        <div className="max-w-4xl">
          <span className="block text-champagne-500 tracking-[0.3em] text-xs md:text-sm uppercase mb-6 font-sans font-medium animate-fade-in">
            Mentoria Exclusiva para Médicos
          </span>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl leading-[0.9] text-pearl mb-10 tracking-tight">
            Do Médico <br className="hidden md:block" />
            <span className="md:text-8xl lg:text-[10rem] block">Operário à</span>
            <span className="text-transparent bg-clip-text bg-gold-gradient italic pr-2 pb-4 block mt-2">
              Autoridade.
            </span>
          </h1>

          <p className="font-sans text-gray-400 text-lg md:text-xl leading-relaxed max-w-xl mb-12 border-l-2 border-champagne-500 pl-6 md:ml-2 text-left bg-gradient-to-r from-obsidian/50 to-transparent py-4 rounded-r-lg backdrop-blur-sm">
            Sua excelência técnica na medicina merece um modelo de negócio à altura. Saia da operação exaustiva e escale um consultório de alto valor.
          </p>

          <div className="flex flex-col md:flex-row gap-6 items-start justify-start">
            <Button onClick={scrollToSelection} className="shadow-lg shadow-champagne-500/20">
              Candidatar-se à Sessão Estratégica
            </Button>
            <div className="flex items-center gap-4 text-sm text-gray-500 font-sans mt-3 md:mt-0 h-full py-4 pl-2">
              <span className="w-12 h-[1px] bg-champagne-500/50"></span>
              <span className="uppercase tracking-wider">Apenas por Aplicação</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Blur Transition for smooth continuity */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-obsidian to-transparent z-10 pointer-events-none"></div>

      {/* Decorative Gold Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-champagne-500/30 to-transparent z-20"></div>
    </section>
  );
};