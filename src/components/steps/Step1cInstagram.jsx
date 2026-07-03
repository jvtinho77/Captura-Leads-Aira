import { useState } from "react";
import { motion } from "framer-motion";
import StepShell from "../StepShell";
import SystemBadge from "../SystemBadge";
import BackgroundFX from "../BackgroundFX";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";
import { normalizeInstagram, isValidInstagram } from "../../lib/validation";

export default function Step1cInstagram({ onSubmit }) {
  const [instagram, setInstagram] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!isValidInstagram(instagram)) {
      setError("Informe o @ do Instagram da sua lanchonete.");
      return;
    }

    onSubmit({ instagram: normalizeInstagram(instagram) });
  }

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <SystemBadge>Mais um dado</SystemBadge>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card relative rounded-2xl shadow-card"
        >
          <HudFrame />
          <TerminalBar label="instagram.sistema" />

          <div className="p-6 sm:p-8">
            <h1 className="text-center text-xl font-bold leading-snug text-text-primary sm:text-2xl">
              Qual o <span className="text-gradient">@ do Instagram</span> da sua lanchonete?
            </h1>

            <p className="mt-3 text-center text-sm text-text-secondary">
              Vamos usar isso para personalizar sua análise.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="instagram"
                  className="mb-1.5 block text-left font-mono text-[11px] uppercase tracking-wide text-text-secondary"
                >
                  Instagram
                </label>
                <input
                  id="instagram"
                  type="text"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@sualanchonete"
                  autoComplete="off"
                  className="w-full rounded-lg border border-borderBlue bg-bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/60 outline-none transition focus:border-blue-accent focus:ring-2 focus:ring-blue-accent/30"
                />
                {error && <p className="mt-1 text-left text-xs text-red-400">{error}</p>}
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-lg bg-blue-main px-6 py-3.5 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover"
              >
                Continuar
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </StepShell>
  );
}
