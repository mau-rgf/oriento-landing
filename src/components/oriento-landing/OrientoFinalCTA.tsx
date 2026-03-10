import { ChevronRight, MessageCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const OrientoFinalCTA = () => {
  return (
    <section className="relative bg-[#f8fafd] py-20 md:py-28 overflow-hidden">
      {/* Pontos decorativos CSS (sem JS, sem framer-motion) */}
      <style>{`
        @keyframes floatDot {
          0%, 100% { transform: translateY(0); opacity: 0.08; }
          50% { transform: translateY(-20px); opacity: 0.2; }
        }
        @keyframes pingSlow {
          0% { transform: scale(1); opacity: 0.3; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
      {[15, 35, 55, 75, 90].map((left, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-[#8B5CF6]"
          style={{
            left: `${left}%`,
            top: `${20 + i * 15}%`,
            width: 3,
            height: 3,
            animation: `floatDot ${5 + i * 1.5}s ease-in-out ${i * 0.8}s infinite`,
          }}
        />
      ))}

      {/* Conteudo centralizado */}
      <div className="relative z-10 max-w-[640px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2
            className="font-aldrich text-[28px] md:text-[36px] leading-[1.2] tracking-[-0.64px] text-[#061b31] mb-10"
            style={{ fontWeight: 300 }}
          >
            Seu negócio tem potencial que você ainda não enxerga.
          </h2>

          <div className="relative inline-block mb-5">
            <span
              className="absolute inset-0 rounded-[4px]"
              style={{
                background: 'rgba(139, 92, 246, 0.1)',
                animation: 'pingSlow 2.5s ease-out infinite',
              }}
            />
            <a
              href="#pricing"
              className="relative z-10 group inline-flex items-center gap-2 bg-gradient-to-r from-[#F97171] via-[#C084FC] to-[#8B5CF6] hover:opacity-90 text-white text-[16px] font-normal rounded-[4px] px-8 py-3.5 transition-opacity"
            >
              Agendar demonstração gratuita
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <p className="text-[14px] text-[#7d8a9a]">
            <a href="#" className="inline-flex items-center gap-1.5 hover:text-[#586a80] transition-colors">
              <MessageCircle className="w-3.5 h-3.5" />
              Ou fale pelo WhatsApp
            </a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoFinalCTA;
