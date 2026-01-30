import React from 'react';
import { Section } from './Section';
import { Button } from './Button';
import { CheckCircle2 } from 'lucide-react';

const Feature = ({ text }: { text: string }) => (
  <div className="flex gap-4 items-start">
    <CheckCircle2 className="w-6 h-6 text-champagne-500 shrink-0" />
    <p className="font-sans text-sm text-gray-300">{text}</p>
  </div>
);

export const SelectionSection: React.FC = () => {
  return (
    <Section id="selection" className="bg-obsidian relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 border border-white/5 bg-charcoal/20 p-8 md:p-12 rounded-lg relative">

          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-champagne-500/5 blur-[120px] rounded-full pointer-events-none"></div>

          {/* Content */}
          <div className="w-full lg:w-3/5 relative z-10">
            <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-6">
              Isso não é um Curso. <br />
              <span className="text-champagne-500 italic">É uma Seleção.</span>
            </h2>
            <p className="font-sans text-gray-400 mb-8 leading-relaxed text-lg">
              Nosso tempo é finito. Buscamos apenas médicos que já possuem excelência técnica e estão prontos para investir na transformação do seu negócio.
            </p>

            <div className="space-y-4 mb-10">
              <h3 className="font-serif text-2xl text-white mb-4">
                Na Sessão Estratégica (45 min):
              </h3>
              <div className="grid gap-4">
                <Feature text="Diagnóstico profundo do seu momento atual" />
                <Feature text="Plano de Ação Personalizado para escala" />
                <Feature text="Verificação de Fit para a Mentoria" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Button className="w-full sm:w-auto px-10 py-4 text-base" onClick={() => window.alert('Redirecionar para Typeform ou Calendly')}>
                Solicitar Agendamento Individual
              </Button>
              <div className="text-center sm:text-left">
                <p className="text-xs text-gray-500 font-sans uppercase tracking-widest">
                  Vagas Limitadas
                </p>
                <p className="text-champagne-500 font-serif italic">
                  Apenas 4 disponíveis
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-2/5 relative z-10 flex justify-center">
            <div className="relative w-full max-w-sm aspect-[3/4]">
              <div className="absolute inset-0 bg-champagne-500/10 rounded-full blur-3xl transform translate-y-10"></div>
              <img
                src="/fabio-smiling.jpg"
                alt="Dr. Fábio Strauss - Convite"
                className="relative z-10 w-full h-full object-cover rounded-lg shadow-2xl border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};