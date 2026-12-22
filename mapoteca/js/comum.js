// Funções comuns às páginas da Mapoteca (galeria, ficha e exposição).
const Mapoteca = (() => {
  // Diz se um valor tem conteúdo. Grupos e listas contam como vazios
  // quando todos os campos dentro deles estão vazios.
  function temValor(v) {
    if (v === null || v === undefined || v === "") return false;
    if (Array.isArray(v)) return v.some(temValor);
    if (typeof v === "object") return Object.values(v).some(temValor);
    return true;
  }

  // O acervo antigo grava "img/01.jpg"; o Pages CMS grava "/mapoteca/img/01.jpg".
  // As duas formas viram um caminho relativo à pasta da Mapoteca.
  function caminhoImagem(p) {
    return String(p || "").replace(/^\/?mapoteca\//, "").replace(/^\/+/, "");
  }

  function escapar(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
  }

  // Texto com parágrafos separados por linha em branco.
  function paragrafos(texto) {
    return String(texto || "")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapar(p).replace(/\n/g, "<br />")}</p>`)
      .join("");
  }

  async function carregarAcervo() {
    const res = await fetch("data/acervo.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : (data.cartazes || []);
  }

  // Só as exposições marcadas como "Mostrar no site". Se o arquivo
  // não existir ou falhar, o site segue funcionando sem exposições.
  async function carregarExposicoes() {
    try {
      const res = await fetch("data/exposicoes.json");
      if (!res.ok) return [];
      const data = await res.json();
      return (Array.isArray(data) ? data : []).filter((e) => e && e.id && e.publicada);
    } catch (err) {
      return [];
    }
  }

  const exposicoesDoCartaz = (c) => (Array.isArray(c.exposicoes) ? c.exposicoes : []);

  return { temValor, caminhoImagem, escapar, paragrafos, carregarAcervo, carregarExposicoes, exposicoesDoCartaz };
})();
