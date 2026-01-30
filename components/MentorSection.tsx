import React from 'react';
import { Section } from './Section';

export const MentorSection: React.FC = () => {
  return (
    <Section className="bg-obsidian border-y border-white/5 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
        {/* Visual Frame */}
        <div className="w-full lg:w-1/2 relative group">
          <div className="absolute -inset-4 border border-champagne-500/20 z-0 translate-x-4 translate-y-4 rounded-sm transition-transform duration-700 group-hover:translate-x-6 group-hover:translate-y-6"></div>
          <div className="absolute -inset-4 bg-charcoal/50 -z-10 -translate-x-4 -translate-y-4 rounded-sm"></div>

          <div className="relative z-10 aspect-[3/4] overflow-hidden rounded-sm shadow-2xl shadow-obsidian">
            <img
              src="/fabio-mentor.jpg"
              alt="Dr. Fábio Strauss - Mentor"
              className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Gradient Overlay for Text Pop if needed, but keeping it clean for now */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent opacity-60"></div>

            <div className="absolute bottom-6 left-6 border-l-2 border-champagne-500 pl-4">
              <span className="block text-white font-serif text-xl">Dr. Fábio Strauss</span>
              <span className="block text-champagne-400 text-xs uppercase tracking-widest mt-1">Mentor de Médicos</span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="w-full lg:w-1/2 relative">
          <span className="absolute -top-20 -right-20 text-[200px] leading-none text-white/[0.02] font-serif select-none pointer-events-none hidden lg:block">
            FS
          </span>

          <span className="block text-champagne-500 font-sans tracking-widest text-sm uppercase mb-6 flex items-center gap-4">
            <span className="w-8 h-[1px] bg-champagne-500"></span>
            Quem é o Mentor
          </span>

          <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-8 relative z-10">
            A excelência técnica <br />
            <span className="italic text-gray-400">foi apenas o começo.</span>
          </h2>

          <div className="space-y-6 font-sans text-gray-400 leading-relaxed relative z-10">
            <p>
              Médico cirurgião com anos de prática, Dr. Fábio Strauss viveu na pele o paradoxo do sucesso médico: quanto mais competente você é, mais preso ao centro cirúrgico você se torna.
            </p>
            <p className="text-lg text-white font-medium italic border-l-2 border-champagne-500 pl-6 py-2 my-6 bg-white/5 rounded-r-md">
              "Eu descobri que a liberdade financeira real não vem de fazer mais plantões, mas de construir um ativo que trabalha para você."
            </p>
            <p>
              Decidido a quebrar esse ciclo, ele aplicou princípios de gestão de elite e branding de luxo para transformar seu consultório. Hoje, ele fatura múltiplos 6 dígitos mensalmente com previsibilidade, atraindo pacientes que pagam pelo valor, não pelo desconto.
            </p>
            <p>
              Sua missão agora é clara: libertar outros médicos da "gaiola de ouro" e guiá-los rumo à soberania profissional.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};