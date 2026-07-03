/**
 * Aplica máscara de WhatsApp brasileiro enquanto o usuário digita.
 * Formatos suportados: (11) 9999-9999 e (11) 99999-9999.
 */
export function maskWhatsapp(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) return digits.replace(/(\d*)/, "($1");
  if (digits.length <= 6) return digits.replace(/(\d{2})(\d*)/, "($1) $2");
  if (digits.length <= 10) {
    return digits.replace(/(\d{2})(\d{4})(\d*)/, "($1) $2-$3");
  }
  return digits.replace(/(\d{2})(\d{5})(\d*)/, "($1) $2-$3");
}

export function isValidNome(nome) {
  return nome.trim().length >= 3;
}

export function isValidWhatsapp(whatsapp) {
  const digits = whatsapp.replace(/\D/g, "");
  return digits.length === 10 || digits.length === 11;
}

/**
 * Garante que o @ do Instagram sempre comece com "@".
 */
export function normalizeInstagram(value) {
  const semArroba = value.trim().replace(/^@+/, "");
  return semArroba ? `@${semArroba}` : "";
}

export function isValidInstagram(value) {
  const semArroba = value.trim().replace(/^@+/, "");
  return semArroba.length >= 2;
}
