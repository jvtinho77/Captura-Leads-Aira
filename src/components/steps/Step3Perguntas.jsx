import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepShell from "../StepShell";
import BackgroundFX from "../BackgroundFX";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";

const PERGUNTAS = [
  {
    chave: "pedidosPorDia",
    texto: "Quantos pedidos sua lanchonete faz por dia?",
    opcoes: ["Menos de 20", "20 a 50", "50 a 100", "Mais de 100"],
  },
  {
    chave: "ticketMedio",
    texto: "Qual o ticket médio por pedido?",
    opcoes: ["Até R$ 30", "R$ 30 a R$ 50", "R$ 50 a R$ 80", "Acima de R$ 80"],
  },
  {
    chave: "atendeWhatsapp",
    texto: "Você atende pedidos pelo WhatsApp?",
    opcoes: ["Sim, todos os dias", "Sim, mas sem organização", "Pouco", "Não"],
  },
];

export default function Step3Perguntas({ onComplete }) {
  const [passo, setPasso] = useState(0);
  const [respostas, setRespostas] = useState({});

  const perguntaAtual = PERGUNTAS[passo];
  const isUltima = passo === PERGUNTAS.length - 1;
  const todasRespondidas = Object.keys(respostas).length === PERGUNTAS.length;

  function selecionarOpcao(opcao) {
    const novasRespostas = { ...respostas, [perguntaAtual.chave]: opcao };
    setRespostas(novasRespostas);

    if (!isUltima) {
      setTimeout(() => setPasso((p) => p + 1), 350);
    }
  }

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-xl">
        <h2 className="mb-6 text-center text-xl font-bold text-text-primary sm:text-2xl">
          <span className="text-gradient">3 perguntas rápidas</span>
        </h2>

        <AnimatePresence mode="wait">
          <motion.div
            key={perguntaAtual.chave}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="glass-card relative rounded-2xl shadow-card"
          >
            <HudFrame />
            <TerminalBar label={`pergunta.${passo + 1}_de_${PERGUNTAS.length}`} />

            <div className="p-6 sm:p-8">
              <div className="mb-5 flex justify-center gap-2">
                {PERGUNTAS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-8 rounded-full transition-colors ${
                      i <= passo ? "bg-blue-accent" : "bg-bg-secondary"
                    }`}
                  />
                ))}
              </div>

              <p className="mb-6 text-center text-lg font-semibold text-text-primary sm:text-xl">
                {perguntaAtual.texto}
              </p>

              <div className="space-y-3">
                {perguntaAtual.opcoes.map((opcao) => {
                  const selecionada = respostas[perguntaAtual.chave] === opcao;
                  return (
                    <button
                      key={opcao}
                      onClick={() => selecionarOpcao(opcao)}
                      className={`w-full rounded-lg border px-5 py-3.5 text-left text-sm font-medium transition sm:text-base ${
                        selecionada
                          ? "border-blue-accent bg-blue-main/20 text-text-primary shadow-glowSm"
                          : "border-borderBlue bg-bg-secondary text-text-secondary hover:border-blue-accent/60 hover:text-text-primary"
                      }`}
                    >
                      {opcao}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {isUltima && todasRespondidas && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex justify-center"
          >
            <button
              onClick={() => onComplete(respostas)}
              className="rounded-lg bg-blue-main px-8 py-3.5 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover"
            >
              Ver análise
            </button>
          </motion.div>
        )}
      </div>
    </StepShell>
  );
}
