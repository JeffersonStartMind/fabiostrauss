import React from 'react';
import { Section } from './Section';
import { Crown, Workflow, TrendingUp } from 'lucide-react';

export const MethodSection: React.FC = () => {
  return (
    <Section className="bg-gradient-to-b from-obsidian to-charcoal relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent to-champagne-500/50"></div>
      
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="text-champagne-500 uppercase tracking-widest text-xs font-sans font-semibold">
          O Novo Modelo de Negócios
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-pearl mt-4 mb-6">
          A Tríade da Medicina de Elite
        </h2>
        <p className="text-gray-400 font-sans">
          Abandonamos o modelo ultrapassado de consultas avulsas. Implementamos uma estrutura de negócio sólida baseada em três pilares inegociáveis para escalar com liberdade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <MethodCard 
          step="01"
          icon={<Crown size={32} strokeWidth={1} />}
          title="Posicionamento Forte"
          subtitle="Autoridade Inquestionável"
          description="Sua imagem deve comunicar excelência antes mesmo do paciente entrar no consultório. Criamos uma marca pessoal magnética que justifica o alto valor investido e elimina a comparação com a concorrência."
        />
        <MethodCard 
          step="02"
          icon={<TrendingUp size={32} strokeWidth={1} />}
          title="Planos de Acompanhamento"
          subtitle="Previsibilidade e LTV"
          description="O fim da 'venda de horas'. Estruturamos programas de tratamento de longo prazo. Você deixa de vender consultas pontuais para vender transformação completa, garantindo caixa recorrente."
        />
        <MethodCard 
          step="03"
          icon={<Workflow size={32} strokeWidth={1} />}
          title="Gestão Profissional"
          subtitle="O Consultório-Empresa"
          description="Transformamos seu consultório em uma empresa autogerenciável. Implementação de processos comerciais, scripts de vendas, gestão financeira e indicadores de performance (KPIs) precisos."
        />
      </div>
    </Section>
  );
};

const MethodCard = ({ step, icon, title, subtitle, description }: any) => (
  <div className="group relative p-10 bg-obsidian border border-white/5 hover:border-champagne-500/50 transition-all duration-500">
    <div className="absolute top-0 right-0 p-6 text-4xl font-serif text-white/5 group-hover:text-champagne-500/10 transition-colors">
      {step}
    </div>
    <div className="text-champagne-500 mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">
      {icon}
    </div>
    <h3 className="font-serif text-2xl text-pearl mb-1">{title}</h3>
    <p className="text-xs uppercase tracking-widest text-champagne-400 mb-6">{subtitle}</p>
    <p className="font-sans text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-6 group-hover:border-champagne-500/30 transition-colors">
      {description}
    </p>
  </div>
);