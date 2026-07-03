import { useState } from "react";
import { motion } from "framer-motion";
import StepShell from "../StepShell";
import SystemBadge from "../SystemBadge";
import BackgroundFX from "../BackgroundFX";
import HudFrame from "../HudFrame";
import TerminalBar from "../TerminalBar";
import { maskWhatsapp, isValidNome, isValidWhatsapp } from "../../lib/validation";
import { salvarLeadNoCRM } from "../../lib/crm";
import { getUtmParams } from "../../lib/utm";

export default function Step1Captura({ onSubmit }) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleWhatsappChange(e) {
    setWhatsapp(maskWhatsapp(e.target.value));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {};
    if (!isValidNome(nome)) nextErrors.nome = "Informe seu nome completo.";
    if (!isValidWhatsapp(whatsapp)) nextErrors.whatsapp = "Informe um WhatsApp válido com DDD.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    const dados = { nome: nome.trim(), whatsapp, ...getUtmParams() };
    const { id } = await salvarLeadNoCRM(dados);
    setLoading(false);

    onSubmit({ ...dados, id });
  }

  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <SystemBadge>Sistema de diagnóstico</SystemBadge>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card relative rounded-2xl shadow-card"
        >
          <HudFrame />
          <TerminalBar label="diagnostico.sistema" />

          <div className="p-6 sm:p-8">
            <h1 className="text-center text-xl font-bold leading-snug text-text-primary sm:text-2xl">
              Quanto sua lanchonete está <span className="text-gradient">perdendo</span> por não
              recuperar clientes?
            </h1>

            <p className="mt-3 text-center text-sm text-text-secondary">
              Nome e WhatsApp para iniciar sua análise gratuita.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="nome"
                  className="mb-1.5 block text-left font-mono text-[11px] uppercase tracking-wide text-text-secondary"
                >
                  Nome
                </label>
                <input
                  id="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                  className="w-full rounded-lg border border-borderBlue bg-bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/60 outline-none transition focus:border-blue-accent focus:ring-2 focus:ring-blue-accent/30"
                />
                {errors.nome && <p className="mt-1 text-left text-xs text-red-400">{errors.nome}</p>}
              </div>

              <div>
                <label
                  htmlFor="whatsapp"
                  className="mb-1.5 block text-left font-mono text-[11px] uppercase tracking-wide text-text-secondary"
                >
                  WhatsApp
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  inputMode="numeric"
                  value={whatsapp}
                  onChange={handleWhatsappChange}
                  placeholder="(11) 99999-9999"
                  autoComplete="tel"
                  className="w-full rounded-lg border border-borderBlue bg-bg-secondary px-4 py-3 text-text-primary placeholder:text-text-secondary/60 outline-none transition focus:border-blue-accent focus:ring-2 focus:ring-blue-accent/30"
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-left text-xs text-red-400">{errors.whatsapp}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full rounded-lg bg-blue-main px-6 py-3.5 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover disabled:opacity-70"
              >
                {loading ? "Iniciando..." : "Iniciar diagnóstico"}
              </button>
            </form>

            <p className="mt-4 text-center font-mono text-xs text-text-secondary">
              &lt; 1 min · gratuito
            </p>
          </div>
        </motion.div>
      </div>
    </StepShell>
  );
}
