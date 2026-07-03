import { motion } from "framer-motion";
import StepShell from "../StepShell";
import BackgroundFX from "../BackgroundFX";
import SystemBadge from "../SystemBadge";

const CARDS = [
  {
    titulo: "Clientes que sumiram",
    texto: "Identifique pessoas que costumavam comprar e pararam de pedir.",
    icone: "👥",
  },
  {
    titulo: "Mensagem no momento certo",
    texto: "Envie ofertas personalizadas no dia e horário em que o cliente costuma comprar.",
    icone: "⏱️",
  },
  {
    titulo: "Mais recorrência",
    texto: "Transforme clientes ocasionais em clientes que voltam com mais frequência.",
    icone: "🔁",
  },
];

export default function Step4Resultado({ onNext }) {
  return (
    <StepShell>
      <BackgroundFX />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="mb-6 flex justify-center">
          <SystemBadge>Resultado do diagnóstico</SystemBadge>
        </div>

        <h2 className="mx-auto max-w-xl text-center text-xl font-bold leading-tight text-text-primary sm:text-2xl">
          Você tem <span className="text-gradient">vendas paradas</span> na base de clientes
          antigos.
        </h2>

        <p className="mx-auto mt-3 max-w-md text-center text-sm text-text-secondary">
          Clientes somem, esquecem ou compram no concorrente — sem nenhum estímulo pra voltar.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.titulo}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-6 shadow-card"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-main/15 text-xl">
                {card.icone}
              </div>
              <h3 className="mb-2 text-base font-semibold text-text-primary">{card.titulo}</h3>
              <p className="text-sm leading-relaxed text-text-secondary">{card.texto}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={onNext}
            className="rounded-lg bg-blue-main px-8 py-3.5 font-semibold text-text-primary shadow-glow transition hover:bg-blue-hover"
          >
            Ver exemplo na prática
          </button>
        </div>
      </div>
    </StepShell>
  );
}
