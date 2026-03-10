import { ReactNode } from 'react';

interface GradientTextProps {
  children: ReactNode;
  className?: string;
}

/** Texto com gradiente animado estilo Stripe (roxo -> azul -> ciano) */
const GradientText = ({ children, className = '' }: GradientTextProps) => {
  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: 'linear-gradient(90deg, #F97171 0%, #C084FC 50%, #8B5CF6 100%)',
        backgroundSize: '200% 100%',
        animation: 'gradientShift 6s ease-in-out infinite',
      }}
    >
      {children}
    </span>
  );
};

export default GradientText;
