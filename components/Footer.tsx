import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#020202] py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <p className="font-serif text-xl text-pearl mb-4">SOBERANIA MÉDICA</p>
        <p className="font-sans text-xs text-gray-600 tracking-widest">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};