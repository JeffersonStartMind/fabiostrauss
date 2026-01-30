import React from 'react';
import { Section } from './Section';
import { Clock, Activity, Lock } from 'lucide-react';

export const PainSection: React.FC = () => {
  return (
    <Section className="bg-obsidian">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl text-pearl mb-8 leading-tight">
            Você construiu uma <br />
            <span className="text-gray-500 italic">gaiola de ouro.</span>
          </h2>
          
          <div className="space-y-6 font-sans text-gray-400 leading-relaxed">
            <p>
              Você atingiu o sucesso que a sociedade prometeu. Fatura alto, tem reconhecimento, é respeitado. Mas a verdade nua e crua é que você se tornou escravo da sua própria competência.
            </p>
            <p>
              Seu consultório é uma engrenagem que para imediatamente sem a sua presença física. Você trocou chefes por pacientes e horários inflexíveis.
            </p>
            <p className="text-pearl font-medium border-l-2 border-champagne-500 pl-4 py-2">
              Isso não é empreendedorismo médico. Isso é um emprego de luxo com risco ilimitado.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          <PainCard 
            icon={<Clock className="w-6 h-6 text-champagne-500" />}
            title="A Ditadura das Horas"
            description="Seu faturamento tem um teto matemático: o número de horas que você consegue trabalhar sem colapsar."
          />
          <PainCard 
            icon={<Activity className="w-6 h-6 text-champagne-500" />}
            title="Volume vs. Valor"
            description="Atender 40 pacientes por dia não é sinal de sucesso. É sinal de ineficiência de modelo de negócio."
          />
          <PainCard 
            icon={<Lock className="w-6 h-6 text-champagne-500" />}
            title="Prisioneiro do Consultório"
            description="Férias significam faturamento zero. Sua liberdade geográfica é inexistente."
          />
        </div>
      </div>
    </Section>
  );
};

const PainCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-8 border border-white/5 bg-charcoal/30 hover:bg-charcoal/50 hover:border-champagne-500/30 transition-all duration-300">
    <div className="mb-4">{icon}</div>
    <h3 className="font-serif text-xl text-pearl mb-2">{title}</h3>
    <p className="font-sans text-sm text-gray-400">{description}</p>
  </div>
);