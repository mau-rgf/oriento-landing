import AnimatedSection from './AnimatedSection';
import ChessEngine from './visuals/ChessEngine';

/* ============================================================
   Secao do Xadrez + Timeline IA (copy comercial B2B)
   1996 → 1997 → 2006 → 2016 → 2017 → 2019 → [xadrez]
   → 2022 → 2025 → Hoje → transicao maze
   ============================================================ */

// Dados da timeline para renderizar dinamicamente
const TIMELINE_ITEMS = [
  {
    year: '1996',
    dot: 'bg-[#F97171]/50 ring-[#F97171]/20',
    gradient: 'linear-gradient(to right, #F97171, #C084FC)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">Kasparov</span> vence{' '}
        <span className="text-white/90 font-medium">Deep Blue</span> por 4 a 2. Um dos maiores jogadores da historia da
        humanidade ainda era mais rapido, mais intuitivo, mais imprevisivel. O mundo respirou aliviado:{' '}
        <span className="text-white/60 italic">a maquina tinha limites.</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Nesse mesmo ano, voce abria uma planilha e achava que tinha controle.
        </span>
      </p>
    ),
  },
  {
    year: '1997',
    dot: 'bg-[#C084FC]/50 ring-[#C084FC]/20',
    gradient: 'linear-gradient(to right, #F97171, #C084FC)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        Um ano depois, <span className="text-white/90 font-medium">Deep Blue vence Kasparov</span> por 3,5 a 2,5. A
        partida final durou <span className="text-white/90 font-medium">19 jogadas</span>. Kasparov nem chegou perto. A
        IBM desmontou a maquina logo em seguida —{' '}
        <span className="text-white/60 italic">como se o resultado ja tivesse dito tudo.</span>
      </p>
    ),
  },
  {
    year: '2006',
    dot: 'bg-[#C084FC]/50 ring-[#C084FC]/20',
    gradient: 'linear-gradient(to right, #C084FC, #8B5CF6)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">Vladimir Kramnik</span>, campeao mundial, enfrenta{' '}
        <span className="text-white/90 font-medium">Deep Fritz</span>. Perde por 4 a 2. Ninguem mais tentou disputar
        contra maquina oficialmente. <span className="text-white/60 italic">Nunca mais.</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Enquanto isso, voce continuava tomando decisoes baseado no que "parecia certo".
        </span>
      </p>
    ),
  },
  {
    year: '2016',
    dot: 'bg-[#8B5CF6]/50 ring-[#8B5CF6]/20',
    gradient: 'linear-gradient(to right, #C084FC, #8B5CF6)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">AlphaGo</span> vence{' '}
        <span className="text-white/90 font-medium">Lee Sedol</span>, campeao mundial de Go — um jogo com mais
        combinacoes possiveis que atomos no universo. O placar: 4 a 1. Especialistas achavam que faltavam pelo menos{' '}
        <span className="text-white/90 font-medium">10 anos</span> para isso acontecer.{' '}
        <span className="text-white/60 italic">Aconteceu em uma tarde.</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Seu concorrente mais esperto tambem nao estava olhando para os dados certos.
        </span>
      </p>
    ),
  },
  {
    year: '2017',
    dot: 'bg-[#8B5CF6]/50 ring-[#8B5CF6]/20',
    gradient: 'linear-gradient(to right, #8B5CF6, #C084FC)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">AlphaZero</span> aprende xadrez do zero — sem banco de dados, sem
        partidas humanas. Apenas as regras. Em <span className="text-white/90 font-medium">4 horas</span> de treino,
        derrota Stockfish, a engine mais poderosa do mundo.{' '}
        <span className="text-white/60 italic">A maquina nao precisou mais dos humanos nem para aprender.</span>
        <br />
        <span className="text-white/50 text-[13px]">Voce levou quanto tempo para fechar o balanco do mes passado?</span>
      </p>
    ),
  },
  {
    year: '2019',
    dot: 'bg-[#8B5CF6]/50 ring-[#8B5CF6]/20',
    gradient: 'linear-gradient(to right, #8B5CF6, #C084FC)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">Lee Sedol</span> se aposenta do Go profissional. Sua declaracao:{' '}
        <span className="text-white/60 italic">"Existe uma entidade que nao pode ser derrotada."</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Ele entendeu que nao dava mais para competir. E o seu negocio?
        </span>
      </p>
    ),
  },
];

const TIMELINE_AFTER_CHESS = [
  {
    year: '2022',
    dot: 'bg-[#C084FC]/50 ring-[#C084FC]/20',
    gradient: 'linear-gradient(to right, #8B5CF6, #C084FC)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        <span className="text-white/90 font-medium">ChatGPT</span> e lancado. Em dois meses,{' '}
        <span className="text-white/90 font-medium">100 milhoes de usuarios</span>. Nenhum produto na historia cresceu
        tao rapido. <span className="text-white/60 italic">A IA saiu do tabuleiro e entrou no seu escritorio.</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Voce provavelmente testou fazer um email com ele. Seu concorrente fez mais que isso.
        </span>
      </p>
    ),
  },
  {
    year: '2025',
    dot: 'bg-[#8B5CF6]/50 ring-[#8B5CF6]/20',
    gradient: 'linear-gradient(to right, #C084FC, #8B5CF6)',
    content: (
      <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
        Joe Rogan pergunta a <span className="text-white/90 font-medium">Magnus Carlsen</span> — numero 1 do ranking
        mundial — se ele conseguiria vencer o celular. Magnus nao hesitou:{' '}
        <span className="text-white/60 italic">"No, no chance."</span> Stockfish tem{' '}
        <span className="text-white/90 font-medium">3.550 de Elo</span>. Magnus tem 2.882. Sao mais de 700 pontos de
        diferenca. <span className="text-white/60 italic">Nao e mais uma competicao.</span>
        <br />
        <span className="text-white/50 text-[13px]">
          Seu negocio ainda e gerido por intuicao. O da concorrencia, talvez nao.
        </span>
      </p>
    ),
  },
];

const OrientoChessSection = () => {
  return (
    <section className="bg-[#0d1738] pt-20 md:pt-28 pb-10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titulo */}
        <AnimatedSection>
          <div className="text-center mb-14 max-w-[760px] mx-auto">
            <h2
              className="font-aldrich leading-[1.2] tracking-[-0.64px] mb-4"
              style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 300 }}
            >
              <span className="text-white">Enquanto voce aprendia a gerir seu negocio,</span>
              <br />
              <span className="text-white">a maquina ja havia vencido.</span>
            </h2>
            <p className="text-[15px] text-[#586a80] max-w-md mx-auto">
              Nao e questao de quando. <span className="text-[#7d8a9a]">Ja aconteceu.</span>
            </p>
          </div>
        </AnimatedSection>

        {/* Timeline completa */}
        <div className="max-w-[800px] mx-auto mb-14 relative">
          {/* Linha vertical conectora (desktop) */}
          <div className="hidden md:block absolute left-[28px] top-8 bottom-8 w-px bg-gradient-to-b from-[#F97171]/30 via-[#C084FC]/30 to-[#8B5CF6]/30" />

          {/* Timeline antes do xadrez */}
          {TIMELINE_ITEMS.map((item, i) => (
            <AnimatedSection key={item.year} delay={0.05 + i * 0.04}>
              <div className="flex gap-5 md:gap-8 mb-8">
                <div className="flex-shrink-0 w-[56px] flex flex-col items-center pt-1">
                  <span
                    className="font-aldrich text-[13px] tracking-wide"
                    style={{
                      background: item.gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {item.year}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full mt-2 ring-2 ${item.dot}`} />
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 flex-1">{item.content}</div>
              </div>
            </AnimatedSection>
          ))}

          {/* Visualizacao do xadrez */}
          <AnimatedSection delay={0.05}>
            <div className="flex gap-5 md:gap-8 mb-8">
              <div className="flex-shrink-0 w-[56px]" />
              <div className="flex-1 w-full max-w-[640px] rounded-2xl overflow-hidden" style={{ aspectRatio: '16/10' }}>
                <ChessEngine className="w-full h-full" />
              </div>
            </div>
          </AnimatedSection>

          {/* Timeline depois do xadrez */}
          {TIMELINE_AFTER_CHESS.map((item, i) => (
            <AnimatedSection key={item.year} delay={0.05 + i * 0.04}>
              <div className="flex gap-5 md:gap-8 mb-8">
                <div className="flex-shrink-0 w-[56px] flex flex-col items-center pt-1">
                  <span
                    className="font-aldrich text-[13px] tracking-wide"
                    style={{
                      background: item.gradient,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {item.year}
                  </span>
                  <div className={`w-2.5 h-2.5 rounded-full mt-2 ring-2 ${item.dot}`} />
                </div>
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 flex-1">{item.content}</div>
              </div>
            </AnimatedSection>
          ))}

          {/* Hoje */}
          <AnimatedSection delay={0.05}>
            <div className="flex gap-5 md:gap-8">
              <div className="flex-shrink-0 w-[56px] flex flex-col items-center pt-1">
                <span
                  className="font-aldrich text-[13px] tracking-wide"
                  style={{
                    background: 'linear-gradient(to right, #C084FC, #F97171)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Hoje
                </span>
                <div
                  className="w-3 h-3 rounded-full mt-2 ring-2 ring-[#F97171]/30"
                  style={{ background: 'linear-gradient(135deg, #F97171, #8B5CF6)' }}
                />
              </div>
              <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#8B5CF6]/[0.04] p-5 flex-1">
                <p className="text-[15px] text-[#9CA3AF] leading-[1.7]">
                  A distancia entre quem usa IA e quem nao usa{' '}
                  <span className="text-white/90 font-medium">dobra a cada 6 meses</span>. Nao e questao de talento,
                  capital ou experiencia. E questao de <span className="text-white/90 font-medium">ferramenta</span>.{' '}
                  <span className="text-white/60 italic">
                    E quantos meses voce ainda pode se dar ao luxo de nao usar.
                  </span>
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Frase de transicao para o maze */}
        <AnimatedSection delay={0.05}>
          <p className="text-center text-[16px] text-[#7d8a9a] max-w-lg mx-auto leading-[1.7]">
            Todo problema tem um caminho otimo.
            <br />A diferenca e <span className="text-white/70 font-medium">quem chega la primeiro.</span>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OrientoChessSection;
