import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepShell from "../StepShell";
import BackgroundFX from "../BackgroundFX";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";

const MENSAGENS = [
  "Iniciando diagnóstico...",
  "Conectando ao módulo de recorrência...",
  "Analisando comportamento de clientes...",
  "Calculando oportunidades perdidas...",
  "Diagnóstico desbloqueado.",
];

const DURACAO_POR_MENSAGEM = 1400;

export default function Step2Loading({ nome, onComplete }) {
  const [index, setIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  // Efeito de digitação por mensagem
  useEffect(() => {
    const mensagemAtual = MENSAGENS[index];
    setTypedText("");
    let charIndex = 0;

    const typingInterval = setInterval(() => {
      charIndex += 1;
      setTypedText(mensagemAtual.slice(0, charIndex));
      // TODO: disparar efeito sonoro de "typing" a cada caractere, se desejado

      if (charIndex >= mensagemAtual.length) {
        clearInterval(typingInterval);
      }
    }, 28);

    return () => clearInterval(typingInterval);
  }, [index]);

  // Avança para a próxima mensagem / conclui
  useEffect(() => {
    const advanceTimeout = setTimeout(() => {
      if (index < MENSAGENS.length - 1) {
        // TODO: disparar efeito sonoro de "click" ao avançar de etapa, se desejado
        setIndex((prev) => prev + 1);
      } else {
        // TODO: disparar efeito sonoro de "unlock" ao concluir, se desejado
        setTimeout(onComplete, 700);
      }
    }, DURACAO_POR_MENSAGEM);

    return () => clearTimeout(advanceTimeout);
  }, [index, onComplete]);

  const progresso = ((index + 1) / MENSAGENS.length) * 100;

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-xl">
        <div className="glass-card relative rounded-2xl shadow-card">
          <HudFrame />
          <TerminalBar label={nome ? `analise.${nome.split(" ")[0].toLowerCase()}` : "analise.sistema"} />

          <div className="p-6 sm:p-8">
            <div className="min-h-[120px] space-y-3 font-mono text-sm sm:text-base">
              {MENSAGENS.slice(0, index).map((msg, i) => (
                <p key={i} className="flex items-center gap-2 text-blue-hover/70">
                  <span className="text-blue-accent">✓</span> {msg}
                </p>
              ))}

              <AnimatePresence mode="wait">
                <motion.p
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`flex items-center gap-2 ${
                    index === MENSAGENS.length - 1 ? "font-semibold text-blue-hover" : "text-text-primary"
                  }`}
                >
                  <span className="text-blue-accent">{index === MENSAGENS.length - 1 ? "✓" : "›"}</span>
                  {typedText}
                  <span className="ml-0.5 inline-block h-4 w-[2px] animate-blink bg-blue-accent" />
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-8">
              <div className="h-2 w-full overflow-hidden rounded-full bg-bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-main to-blue-hover shadow-glowSm"
                  initial={{ width: 0 }}
                  animate={{ width: `${progresso}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
              <p className="mt-2 text-right font-mono text-xs text-text-secondary">{Math.round(progresso)}%</p>
            </div>
          </div>
        </div>
      </div>
    </StepShell>
  );
}
