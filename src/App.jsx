import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { atualizarLeadNoCRM } from "./lib/crm";

import Step1Captura from "./components/steps/Step1Captura";
import Step1cInstagram from "./components/steps/Step1cInstagram";
import Step2Loading from "./components/steps/Step2Loading";
import Step3Perguntas from "./components/steps/Step3Perguntas";
import Step4Resultado from "./components/steps/Step4Resultado";
import Step5Demonstracao from "./components/steps/Step5Demonstracao";
import Step6CTAFinal from "./components/steps/Step6CTAFinal";

// Estados da jornada, na ordem em que acontecem
const ETAPAS = {
  CAPTURA: "captura",
  INSTAGRAM: "instagram",
  LOADING: "loading",
  PERGUNTAS: "perguntas",
  RESULTADO: "resultado",
  DEMONSTRACAO: "demonstracao",
  FINAL: "final",
};

export default function App() {
  const [etapa, setEtapa] = useState(ETAPAS.CAPTURA);
  const [lead, setLead] = useState(null);

  function handleCapturaSubmit(dadosLead) {
    setLead(dadosLead);
    setEtapa(ETAPAS.INSTAGRAM);
  }

  async function handleInstagramSubmit({ instagram }) {
    const leadAtualizado = { ...lead, instagram };
    setLead(leadAtualizado);
    await atualizarLeadNoCRM({ id: lead?.id, instagram });
    setEtapa(ETAPAS.LOADING);
  }

  function handleLoadingComplete() {
    setEtapa(ETAPAS.PERGUNTAS);
  }

  async function handlePerguntasComplete(respostas) {
    const leadAtualizado = { ...lead, respostas };
    setLead(leadAtualizado);
    await atualizarLeadNoCRM({ id: lead?.id, respostas, status: "diagnostico_respondido" });
    setEtapa(ETAPAS.RESULTADO);
  }

  function handleResultadoNext() {
    setEtapa(ETAPAS.DEMONSTRACAO);
  }

  function handleDemonstracaoNext() {
    setEtapa(ETAPAS.FINAL);
  }

  return (
    <div className="relative min-h-screen w-full bg-bg-primary">
      <AnimatePresence mode="wait">
        {etapa === ETAPAS.CAPTURA && (
          <Step1Captura key="captura" onSubmit={handleCapturaSubmit} />
        )}

        {etapa === ETAPAS.INSTAGRAM && (
          <Step1cInstagram key="instagram" onSubmit={handleInstagramSubmit} />
        )}

        {etapa === ETAPAS.LOADING && (
          <Step2Loading key="loading" nome={lead?.nome} onComplete={handleLoadingComplete} />
        )}

        {etapa === ETAPAS.PERGUNTAS && (
          <Step3Perguntas key="perguntas" onComplete={handlePerguntasComplete} />
        )}

        {etapa === ETAPAS.RESULTADO && (
          <Step4Resultado key="resultado" onNext={handleResultadoNext} />
        )}

        {etapa === ETAPAS.DEMONSTRACAO && (
          <Step5Demonstracao key="demonstracao" onNext={handleDemonstracaoNext} />
        )}

        {etapa === ETAPAS.FINAL && <Step6CTAFinal key="final" lead={lead} />}
      </AnimatePresence>
    </div>
  );
}
