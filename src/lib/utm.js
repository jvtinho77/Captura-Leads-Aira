/**
 * Lê os parâmetros de rastreamento da URL (UTM + clique do Facebook/Meta Ads).
 * Usado para saber de qual campanha/conjunto/anúncio o lead veio.
 */
export function getUtmParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    utm_source: params.get("utm_source"),
    utm_medium: params.get("utm_medium"),
    utm_campaign: params.get("utm_campaign"),
    utm_content: params.get("utm_content"),
    utm_term: params.get("utm_term"),
    fbclid: params.get("fbclid"),
  };
}
