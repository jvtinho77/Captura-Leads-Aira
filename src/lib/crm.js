import { supabase } from "./supabaseClient";

const TABELA = "leads_diagnostico";

/**
 * Cria o lead no Supabase. Chamada assim que nome + WhatsApp são validados
 * na Etapa 1, antes de liberar o restante da experiência.
 * @param {{ nome: string, whatsapp: string }} dados
 * @returns {Promise<{ id: string }>}
 */
export async function salvarLeadNoCRM(dados) {
  const { data, error } = await supabase
    .from(TABELA)
    .insert({ ...dados, status: "diagnostico_iniciado" })
    .select("id")
    .single();

  if (error) {
    console.error("[CRM] Erro ao salvar lead:", error);
    throw error;
  }

  console.log("[CRM] Lead salvo:", data);
  return { id: data.id };
}

/**
 * Atualiza um lead já existente no Supabase (respostas do quiz, status final etc).
 * @param {{ id?: string, [key: string]: any }} dados
 * @returns {Promise<{ ok: boolean }>}
 */
export async function atualizarLeadNoCRM({ id, ...resto }) {
  if (!id) {
    console.error("[CRM] Tentativa de atualizar lead sem id:", resto);
    return { ok: false };
  }

  const { error } = await supabase
    .from(TABELA)
    .update({ ...resto, atualizado_em: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    console.error("[CRM] Erro ao atualizar lead:", error);
    throw error;
  }

  console.log("[CRM] Lead atualizado:", { id, ...resto });
  return { ok: true };
}
