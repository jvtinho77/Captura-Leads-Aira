import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepShell from "../StepShell";
import BackgroundFX from "../BackgroundFX";
import SystemBadge from "../SystemBadge";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";
import { atualizarLeadNoCRM } from "../../lib/crm";

export default function Step6CTAFinal({ lead }) {
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function handleClick() {
    setEnviando(true);
    await atualizarLeadNoCRM({ id: lead?.id, status: "interessado_em_demo" });
    setEnviando(false);
    setEnviado(true);
  }

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-lg text-center">
        <div className="mb-6 flex justify-center">
          <SystemBadge>Etapa final</SystemBadge>
        </div>

        <AnimatePresence mode="wait">
          {!enviado ? (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="glass-card relative rounded-2xl shadow-card"
            >
              <HudFrame />
              <TerminalBar label="proximo_passo.sistema" />

              <div className="p-6 sm:p-10">
                <h2 className="text-xl font-bold leading-tight text-text-primary sm:text-2xl">
                  Quer ver isso <span className="text-gradient">na sua lanchonete</span>?
                </h2>

                <p className="mt-3 text-sm text-text-secondary">
                  Nossa equipe te chama no WhatsApp com uma demonstração rápida.
                </p>

                <button
                  onClick={handleClick}
                  disabled={enviando}
                  className="mt-7 w-full rounded-lg bg-blue-main px-6 py-4 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover disabled:opacity-70 sm:w-auto sm:px-10"
                >
                  {enviando ? "Enviando..." : "Quero receber a demonstração"}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="final"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card relative rounded-2xl shadow-card"
            >
              <HudFrame />
              <TerminalBar label="concluido.sistema" />

              <div className="p-6 sm:p-10">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-main/15 text-2xl shadow-glowSm">
                  ✓
                </div>

                <h2 className="text-lg font-bold text-text-primary sm:text-xl">
                  Diagnóstico recebido. Vamos te chamar no WhatsApp em breve.
                </h2>

                <p className="mt-3 text-sm text-text-secondary">
                  Enquanto isso, pense em quantos pedidos vocês fazem por dia e como atendem o
                  WhatsApp hoje.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </StepShell>
  );
}
