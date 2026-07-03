import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepShell from "../StepShell";
import BackgroundFX from "../BackgroundFX";
import SystemBadge from "../SystemBadge";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";

// Cada item aparece em sequência para simular o sistema "ao vivo"
const EVENTOS = [
  { tipo: "crm-cliente", delay: 300 },
  { tipo: "crm-historico", delay: 900 },
  { tipo: "crm-status", delay: 900 },
  { tipo: "sistema", delay: 1100 },
  { tipo: "chat-saida", delay: 1300 },
  { tipo: "chat-entrada", delay: 1600 },
  { tipo: "crm-recuperada", delay: 1200 },
];

export default function Step5Demonstracao({ onNext }) {
  const [visiveis, setVisiveis] = useState(0);

  useEffect(() => {
    if (visiveis >= EVENTOS.length) return;
    const timeout = setTimeout(() => {
      setVisiveis((v) => v + 1);
    }, EVENTOS[visiveis].delay);
    return () => clearTimeout(timeout);
  }, [visiveis]);

  const mostra = (i) => visiveis > i;
  const finalizado = visiveis >= EVENTOS.length;

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-3xl">
        <div className="mb-6 flex justify-center">
          <SystemBadge>Simulação ao vivo</SystemBadge>
        </div>

        <h2 className="mb-6 text-center text-xl font-bold text-text-primary sm:text-2xl">
          Recuperação <span className="text-gradient">na prática</span>
        </h2>

        <div className="glass-card relative rounded-2xl shadow-card">
          <HudFrame />
          <TerminalBar label="crm.whatsapp" />

          <div className="p-5 sm:p-8">
          {/* Painel CRM */}
          <div className="mb-6 rounded-xl border border-borderBlue bg-bg-secondary/60 p-4 sm:p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-blue-hover">CRM · Ficha do cliente</p>

            <AnimatePresence>
              {mostra(0) && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-2 flex items-center gap-2"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-main/20 text-sm font-semibold text-blue-hover">
                    J
                  </span>
                  <span className="font-semibold text-text-primary">João</span>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {mostra(1) && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-1.5 text-sm text-text-secondary"
                >
                  Costuma pedir toda quinta-feira: <span className="text-text-primary">X-Bacon + Coca-Cola</span>.
                </motion.p>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {mostra(2) && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300"
                >
                  ● Cliente não comprou esta semana
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Alerta do sistema */}
          <AnimatePresence>
            {mostra(3) && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-2 rounded-lg border border-borderBlue bg-blue-main/10 px-4 py-3 text-sm text-blue-hover"
              >
                <span>⚡</span> Cliente detectado como oportunidade de recuperação.
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat WhatsApp */}
          <div className="rounded-xl border border-borderBlue bg-bg-secondary/60 p-4 sm:p-5">
            <p className="mb-3 text-xs font-medium uppercase tracking-wide text-blue-hover">WhatsApp · Conversa automática</p>

            <div className="space-y-2.5">
              <AnimatePresence>
                {mostra(4) && (
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-main px-4 py-2.5 text-sm text-text-primary sm:max-w-[75%]"
                  >
                    Oi João, hoje tem condição especial no seu X-Bacon com Coca-Cola. Quer repetir o pedido?
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {mostra(5) && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm bg-card px-4 py-2.5 text-sm text-text-primary sm:max-w-[75%]"
                  >
                    Quero sim.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Resultado */}
          <AnimatePresence>
            {mostra(6) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-main/15 px-4 py-3 text-center font-semibold text-blue-hover shadow-glowSm"
              >
                ✓ Venda recuperada
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>

        {finalizado && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex justify-center"
          >
            <button
              onClick={onNext}
              className="rounded-lg bg-blue-main px-8 py-3.5 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover"
            >
              Quero ver isso na minha lanchonete
            </button>
          </motion.div>
        )}
      </div>
    </StepShell>
  );
}
