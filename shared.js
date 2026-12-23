/* Outils communs : lien invité, code d'entrée, QR code */
window.Billet = (() => {
  const C = window.WEDDING || {};
  const b64e = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64d = s => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));

  // Empreinte FNV-1a → 6 caractères lisibles (sans 0/O/1/I)
  const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function code(g) {
    let h = 0x811c9dc5;
    const s = `${C.sel}|${g.nom.trim().toLowerCase()}|${g.places}|${g.table || ""}`;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    let out = "";
    for (let i = 0; i < 6; i++) { out += ALPHA[h % 32]; h = Math.floor(h / 32) ^ (i * 2654435761 >>> 0); h >>>= 0; }
    return `${C.prefixeCode}-${out}`;
  }

  function encode(g) { return b64e(JSON.stringify({ n: g.nom, p: +g.places, t: g.table || "" })); }
  function decode(str) {
    try { const o = JSON.parse(b64d(str)); return { nom: String(o.n || ""), places: Math.max(1, +o.p || 1), table: String(o.t || "") }; }
    catch (_) { return null; }
  }
  function fromURL() {
    const q = new URLSearchParams(location.search).get("g");
    return (q && decode(q)) || { ...(C.invitéParDefaut || { nom: "Invité(e)", places: 1, table: "" }) };
  }
  function payload(g) { return `${code(g)}|${g.nom}|${g.places}${g.table ? "|T" + g.table : ""}`; }

  // QR code en SVG (lib/qrcode.js)
  function qrSVG(text, color = "#2a0508") {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
    const q = qrcode(0, "M"); q.addData(text); q.make();
    const n = q.getModuleCount(), m = 2;
    let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
    return `<svg viewBox="0 0 ${n + m * 2} ${n + m * 2}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="${color}"/></svg>`;
  }
  return { code, encode, decode, fromURL, payload, qrSVG };
})();
