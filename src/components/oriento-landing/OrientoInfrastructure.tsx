import { ChevronRight, Server, Zap, Shield } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const integrations = ['Excel', 'Google Sheets', 'ERPs', 'APIs REST', 'PostgreSQL', 'Webhooks', 'CSV', 'PDF'];

const infraMetrics = [
  { value: '+500K', label: 'rotulagens/dia' },
  { value: '99.9%', label: 'uptime' },
  { value: '<0.3s', label: 'processamento' },
];

const OrientoInfrastructure = () => {
  return (
    <section id="infraestrutura" className="bg-[#0d1738] py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px]">
        {/* Header */}
        <AnimatedSection>
          <div className="max-w-[640px] mb-14">
            <h2 className="font-aldrich text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.64px] mb-4">
              <span className="text-white">Infraestrutura confiável e extensível </span>
              <span className="text-[#7d8a9a]">para cada pilha.</span>
            </h2>
            <p className="text-[16px] text-[#7d8a9a] leading-[1.7]">
              Conecte a Oriento aos seus sistemas existentes. Nossa infraestrutura foi projetada para escalar com seu
              negócio.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
          {/* Coluna esquerda: cards de infra */}
          <AnimatedSection delay={0.05}>
            <div className="space-y-4">
              {/* Card 1: Integracoes */}
              <div className="bg-[#162044] border border-[#243061] rounded-xl p-6 hover:border-[#3545a0] transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-md bg-[#8B5CF6]/15 flex items-center justify-center">
                    <Server className="w-4 h-4 text-[#8B5CF6]" />
                  </div>
                  <h3 className="text-[16px] font-medium text-white">Conecte qualquer fonte</h3>
                </div>
                <p className="text-[14px] text-[#7d8a9a] leading-relaxed mb-5">
                  Importe dados de qualquer sistema. Planilhas, bancos de dados, APIs e arquivos suportados nativamente.
                </p>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {integrations.map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] text-[#8898a9] px-3 py-1.5 rounded-md bg-[#0d1738] border border-[#243061]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card 2: Performance */}
              <div className="bg-[#162044] border border-[#243061] rounded-xl p-6 hover:border-[#3545a0] transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-md bg-[#10b981]/15 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-[#10b981]" />
                  </div>
                  <h3 className="text-[16px] font-medium text-white">Processamento em tempo real</h3>
                </div>
                <p className="text-[14px] text-[#7d8a9a] leading-relaxed">
                  Rotulagem e organização acontecem em milissegundos. Nada de esperar horas por relatórios ou
                  processamento batch.
                </p>
              </div>

              {/* Card 3: Seguranca */}
              <div className="bg-[#162044] border border-[#243061] rounded-xl p-6 hover:border-[#3545a0] transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-md bg-[#f59e0b]/15 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-[#f59e0b]" />
                  </div>
                  <h3 className="text-[16px] font-medium text-white">Segurança e LGPD</h3>
                </div>
                <p className="text-[14px] text-[#7d8a9a] leading-relaxed">
                  Criptografia AES-256, backups diários automáticos e conformidade total com a LGPD. Seus dados
                  protegidos.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Coluna direita: metricas de infra + CTA */}
          <AnimatedSection delay={0.15}>
            <div className="flex flex-col justify-center h-full">
              {/* Metricas de infra */}
              <div className="space-y-8 mb-10">
                {infraMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-aldrich text-[36px] md:text-[44px] text-white leading-none mb-1">
                      {m.value}
                    </div>
                    <div className="text-[14px] text-[#7d8a9a]">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 text-[15px] font-normal text-white bg-gradient-to-r from-[#F97171] via-[#C084FC] to-[#8B5CF6] hover:opacity-90 rounded-[4px] px-5 py-3 transition-opacity"
                >
                  Ver documentação
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#pricing"
                  className="group inline-flex items-center gap-2 text-[15px] font-normal text-white bg-[#162044] border border-[#243061] hover:border-[#3545a0] rounded-[4px] px-5 py-3 transition-colors"
                >
                  Fale com a equipe técnica
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default OrientoInfrastructure;
