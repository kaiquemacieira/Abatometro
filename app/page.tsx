'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useSpring,
  useTransform,
  useScroll,
  useVelocity,
  useMotionValueEvent,
  useAnimationFrame,
} from 'framer-motion';

const DATA_INICIO = new Date('2026-01-01T00:00:00Z').getTime();

// Dados reais FAOSTAT 2024 + SOFIA 2026
const TAXAS = {
  frangos: 78500000000 / (365.25 * 24 * 3600),
  patos: 4200000000 / (365.25 * 24 * 3600),
  porcos: 1500000000 / (365.25 * 24 * 3600),
  ovelhas: 704000000 / (365.25 * 24 * 3600),
  bois: 305000000 / (365.25 * 24 * 3600),
  peixesKg: 195000000000 / (365.25 * 24 * 3600),
};

function formatarBR(valor: number) {
  return Math.round(valor).toLocaleString('pt-BR');
}

// ====================== NÚMERO ANIMADO ======================
function AnimatedNumber({ value }: { value: number }) {
  const spring = useSpring(value, {
    mass: 0.7,
    stiffness: 90,
    damping: 18,
  });

  const display = useTransform(spring, (v) => formatarBR(v));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span className="tabular-nums">{display}</motion.span>;
}

// ====================== CARD COM PARALLAX + VELOCITY ======================
function ParallaxCard({
  titulo,
  valor,
  unidade,
  gradient,
  index,
  scrollVelocity,
}: {
  titulo: string;
  valor: number;
  unidade: string;
  gradient: string;
  index: number;
  scrollVelocity: any;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax base
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [60 + index * 18, -60 - index * 22]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.25, 1, 1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.93, 1, 1, 0.96]);

  // ===== EFEITOS DINÂMICOS COM useVelocity =====
  // Quanto mais rápido o usuário rola, mais intenso o efeito
  const velocityFactor = useTransform(scrollVelocity, [-2000, 0, 2000], [1.8, 1, 1.8]);
  
  // Inclinação dinâmica baseada na velocidade (skew)
  const skewY = useTransform(scrollVelocity, [-1800, 0, 1800], [4, 0, -4]);
  
  // Blur sutil quando o scroll está muito rápido
  const blur = useTransform(scrollVelocity, [-2500, -400, 0, 400, 2500], [3, 0.5, 0, 0.5, 3]);

  // Escala extra impulsada pela velocidade
  const dynamicScale = useTransform(
    [scale, velocityFactor],
    ([s, v]: number[]) => s * (1 + (v - 1) * 0.04)
  );

  return (
    <motion.div
      ref={ref}
      style={{
        y,
        opacity,
        scale: dynamicScale,
        skewY,
        filter: useTransform(blur, (b) => `blur(${b}px)`),
      }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} p-6 shadow-2xl will-change-transform`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <h3 className="text-zinc-300 text-sm font-medium uppercase tracking-widest mb-3">
          {titulo}
        </h3>

        <div className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          <AnimatedNumber value={valor} />
        </div>

        <p className="text-zinc-400 text-sm mt-2">{unidade}</p>
      </div>

      {/* Indicador visual de velocidade (opcional - linha de energia) */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-white/30 origin-left"
        style={{
          scaleX: useTransform(scrollVelocity, [-1500, 0, 1500], [0.3, 0.05, 0.3]),
        }}
      />
    </motion.div>
  );
}

// ====================== COMPONENTE PRINCIPAL ======================
export default function Abatometro() {
  const [totais, setTotais] = useState({
    frangos: 0,
    patos: 0,
    porcos: 0,
    ovelhas: 0,
    bois: 0,
    peixesKg: 0,
  });

  // Scroll global
  const { scrollY, scrollYProgress } = useScroll();

  // ===== useVelocity: a estrela do show =====
  const scrollVelocity = useVelocity(scrollY);

  // Header reage à velocidade do scroll
  const headerY = useTransform(scrollY, [0, 450], [0, 160]);
  const headerOpacity = useTransform(scrollY, [0, 320], [1, 0.12]);
  const headerScale = useTransform(scrollY, [0, 450], [1, 0.9]);

  // Quando o usuário rola rápido, o header "treme" levemente
  const headerSkew = useTransform(scrollVelocity, [-2000, 0, 2000], [2.5, 0, -2.5]);

  // Fundo com parallax mais lento
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);

  // Intensidade do glow do fundo baseada na velocidade
  const glowOpacity = useTransform(scrollVelocity, [-1800, 0, 1800], [0.35, 0.12, 0.35]);

  // Atualiza os totais reais
  useEffect(() => {
    const atualizar = () => {
      const segundos = Math.max(0, (Date.now() - DATA_INICIO) / 1000);
      setTotais({
        frangos: segundos * TAXAS.frangos,
        patos: segundos * TAXAS.patos,
        porcos: segundos * TAXAS.porcos,
        ovelhas: segundos * TAXAS.ovelhas,
        bois: segundos * TAXAS.bois,
        peixesKg: segundos * TAXAS.peixesKg,
      });
    };

    atualizar();
    const id = setInterval(atualizar, 70);
    return () => clearInterval(id);
  }, []);

  const cards = [
    { titulo: 'Frangos', valor: totais.frangos, unidade: 'animais', gradient: 'from-amber-600/30 to-orange-900/20' },
    { titulo: 'Patos', valor: totais.patos, unidade: 'animais', gradient: 'from-sky-600/30 to-blue-900/20' },
    { titulo: 'Porcos', valor: totais.porcos, unidade: 'animais', gradient: 'from-rose-600/30 to-pink-900/20' },
    { titulo: 'Ovelhas', valor: totais.ovelhas, unidade: 'animais', gradient: 'from-emerald-600/30 to-teal-900/20' },
    { titulo: 'Bois / Vacas', valor: totais.bois, unidade: 'animais', gradient: 'from-violet-600/30 to-purple-900/20' },
    { titulo: 'Peixes', valor: totais.peixesKg, unidade: 'kg', gradient: 'from-cyan-600/30 to-blue-900/20' },
  ];

  return (
    <div className="relative min-h-[200vh] bg-zinc-950 text-white overflow-hidden">
      {/* ========== FUNDO COM PARALLAX + VELOCITY ========== */}
      <motion.div style={{ y: bgY }} className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-zinc-950 to-black" />
        
        <motion.div
          className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-amber-500/15 rounded-full blur-3xl"
          style={{ opacity: glowOpacity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl"
          style={{ opacity: glowOpacity }}
        />
      </motion.div>

      {/* ========== HEADER ========== */}
      <motion.header
        style={{
          y: headerY,
          opacity: headerOpacity,
          scale: headerScale,
          skewY: headerSkew,
        }}
        className="sticky top-0 z-20 pt-16 pb-12 text-center will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-4"
        >
          Abatômetro
        </motion.h1>
        <p className="text-zinc-400 text-lg max-w-xl mx-auto px-4">
          Animais abatidos no mundo desde 1º de janeiro de 2026
        </p>

        {/* Indicador de velocidade do scroll (debug visual) */}
        <motion.div
          className="mt-6 mx-auto h-1 rounded-full bg-white/20 origin-center"
          style={{
            width: useTransform(scrollVelocity, [-2000, 0, 2000], ['40%', '8%', '40%']),
            backgroundColor: useTransform(
              scrollVelocity,
              [-2000, 0, 2000],
              ['#f59e0b', '#a1a1aa', '#06b6d4']
            ),
          }}
        />
      </motion.header>

      {/* ========== GRID DE CARDS ========== */}
      <main className="relative z-10 max-w-6xl mx-auto px-5 pb-40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {cards.map((card, i) => (
            <ParallaxCard
              key={card.titulo}
              titulo={card.titulo}
              valor={card.valor}
              unidade={card.unidade}
              gradient={card.gradient}
              index={i}
              scrollVelocity={scrollVelocity}
            />
          ))}
        </div>

        <div className="h-32" />

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-zinc-500 text-sm"
        >
          Fonte: FAOSTAT 2024 + SOFIA 2026 • Atualização em tempo real
          <br />
          <span className="text-zinc-600 text-xs mt-2 block">
            Role a página rapidamente para sentir os efeitos de velocidade (useVelocity)
          </span>
        </motion.footer>
      </main>
    </div>
  );
}
