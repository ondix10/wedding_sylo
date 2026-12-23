{
  const C = window.WEDDING || {};
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const body = document.body;
  const couple = `${C.prenom1} & ${C.prenom2}`;

  // ---------- Textes ----------
  document.querySelectorAll("[data-cfg]").forEach(el => { el.textContent = C[el.dataset.cfg] || ""; });
  document.title = `${couple} — Invitation`;
  const [Y, M, D] = (C.date || "2027-06-12").split("-").map(Number);
  const wDate = new Date(Y, M - 1, D);
  const pad = n => String(n).padStart(2, "0");
  $("#heroDate").textContent = `${pad(D)} · ${pad(M)} · ${Y}`;
  const long = wDate.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#longDate").textContent = long.charAt(0).toUpperCase() + long.slice(1);
  $("#sign").textContent = couple;
  $("#fin").textContent = couple;
  $("#letterTxt").innerHTML = (C.lettre || []).slice(1).map(p => `<p>${esc(p)}</p>`).join("");
  $("#rsvpLimit").textContent = C.dateLimiteRSVP ? `Merci de répondre avant le ${C.dateLimiteRSVP}` : "";

  const tryImg = (img, src, onok) => { if (!src) return; img.onload = () => { img.hidden = false; onok && onok(); }; img.src = src; };
  tryImg($("#lieuPhoto"), C.photoLieu);

  // Poussière lumineuse
  $("#dust").innerHTML = Array.from({ length: 36 }, () =>
    `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 30).toFixed(1)}%;animation-duration:${(6 + Math.random() * 8).toFixed(1)}s;animation-delay:${(Math.random() * 8).toFixed(1)}s"></i>`).join("");

  // ---------- Le nom remplit la largeur entre les rideaux, sans jamais déborder ----------
  const h1 = $(".hero-text h1");
  function fitTitle() {
    h1.style.fontSize = "";
    const max = h1.parentElement.clientWidth;
    let size = parseFloat(getComputedStyle(h1).fontSize);
    h1.style.display = "inline-block";
    while (h1.scrollWidth > max && size > 26) { size -= 1; h1.style.fontSize = size + "px"; }
    h1.style.display = "";
  }
  fitTitle();
  document.fonts?.ready.then(fitTitle);
  addEventListener("resize", fitTitle);

  // ---------- Ouverture : ruban + sceau ----------
  $("#sparks").innerHTML = Array.from({ length: 26 }, () =>
    `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(2.5 + Math.random() * 3).toFixed(1)}s"></i>`).join("");
  const intro = $("#intro");
  const openBox = () => {
    if (body.classList.contains("opening")) return;
    body.classList.add("opening");                       // le sceau saute, le ruban s'illumine
    setTimeout(() => { body.classList.remove("locked"); body.classList.add("open"); }, 650); // le rideau s'ouvre
    setTimeout(() => { intro.remove(); }, 1600);
  };
  intro.addEventListener("click", openBox);
  // Ouverture automatique : le sceau saute tout seul peu après le chargement
  const autoOpen = () => setTimeout(openBox, 2600);
  if (document.readyState === "complete") autoOpen(); else addEventListener("load", autoOpen, { once: true });
  intro.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBox(); } });

  // ---------- Lettre : sort de l'enveloppe puis se pose ----------
  const env = $("#env"), paper = $("#paper"), lstage = $("#lstage");
  function placePaper() {
    if (lstage.classList.contains("out")) return;
    paper.style.transition = "none";
    paper.style.transform = "none";
    const p = paper.getBoundingClientRect(), v = env.getBoundingClientRect();
    const s = Math.min(.6, (v.height * .86) / p.height, (v.width * .8) / p.width);
    const dy = (v.top + v.height * .52) - (p.top + p.height / 2);
    paper.style.setProperty("--hide", `translateY(${dy.toFixed(1)}px) scale(${s.toFixed(3)})`);
    paper.style.transform = "";
    void paper.offsetWidth; paper.style.transition = "";
  }
  const openLetter = () => {
    if (lstage.classList.contains("opened")) return;
    lstage.classList.add("opened");                     // le rabat s'ouvre, le cachet s'efface
    setTimeout(() => lstage.classList.add("out"), 850); // la carte sort et se déplie
  };
  addEventListener("load", placePaper); addEventListener("resize", placePaper);
  document.fonts?.ready.then(placePaper);
  placePaper();
  lstage.addEventListener("click", openLetter);
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { openLetter(); o.disconnect(); } }), { threshold: .45 }).observe(lstage);

  // ---------- Calendrier ----------
  const cal = $("#cal");
  const months = [];
  for (let i = (C.moisAvant ?? 4); i >= 0; i--) months.push(new Date(Y, M - 1 - i, 1));
  const head = ["L", "M", "M", "J", "V", "S", "D"].map(d => `<b>${d}</b>`).join("");
  cal.innerHTML = months.map((m, i) => {
    const y = m.getFullYear(), mo = m.getMonth(), first = (m.getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
    const isW = i === months.length - 1;
    let cells = "<span></span>".repeat(first);
    for (let d = 1; d <= days; d++) cells += `<span class="${isW && d === D ? "day" : ""}">${d}</span>`;
    const name = m.toLocaleDateString("fr-FR", { month: "long" });
    return `<div class="page" style="z-index:${months.length - i}"><h3>${name.charAt(0).toUpperCase() + name.slice(1)}</h3><p class="yr">${y}</p><div class="grid">${head}${cells}</div></div>`;
  }).join("");
  let pageIdx = 0;
  const pages = cal.querySelectorAll(".page");
  const flipAll = () => {
    if (cal.dataset.run) return; cal.dataset.run = 1;
    const step = () => {
      if (pageIdx >= pages.length - 1) { $("#when").classList.add("on"); return; }
      pages[pageIdx++].classList.add("flip");
      setTimeout(step, 650);
    };
    setTimeout(step, 400);
  };
  cal.addEventListener("click", flipAll);
  if (pages.length === 1) $("#when").classList.add("on");   // le mois du mariage s'affiche directement
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { flipAll(); o.disconnect(); } }), { threshold: .6 }).observe(cal);
  $("#addCal").addEventListener("click", () => {
    const d = `${Y}${pad(M)}${pad(D)}`;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//invitation//FR", "BEGIN:VEVENT",
      `UID:${d}-${Date.now()}@invitation`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART;VALUE=DATE:${d}`, `SUMMARY:Mariage de ${couple}`, `LOCATION:${C.lieu}, ${C.adresse}`,
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "mariage.ics"; document.body.appendChild(a); a.click(); a.remove();
  });

  // ---------- Programme ----------
  $("#timeline").innerHTML = (C.programme || []).map(p =>
    `<li class="reveal"><span class="t">${esc(p.heure)}</span><div><p class="n">${esc(p.titre)}</p><p class="d">${esc(p.detail)}</p></div></li>`).join("");

  // ---------- Lieu ----------
  const hasGeo = typeof C.latitude === "number" && typeof C.longitude === "number";
  $("#dirBtn").href = C.lienItineraire || (hasGeo ? `https://www.google.com/maps/search/?api=1&query=${C.latitude},${C.longitude}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.lieu + " " + C.adresse)}`);
  if (hasGeo && window.self === window.top) {
    const d = .008, b = [C.longitude - d, C.latitude - d * .7, C.longitude + d, C.latitude + d * .7].join(",");
    $("#map").innerHTML = `<iframe loading="lazy" title="Carte" src="https://www.openstreetmap.org/export/embed.html?bbox=${b}&layer=mapnik&marker=${C.latitude},${C.longitude}"></iframe>`;
  }

  // ---------- Code vestimentaire ----------
  const DC = C.dressCode || {};
  $("#dressIntro").textContent = DC.intro || "";
  $("#swatches").innerHTML = (DC.matieres || []).map(m => `<div class="sw ${esc(m)}">${esc(m)}</div>`).join("");
  $("#dots").innerHTML = (DC.couleurs || []).map(c => `<div><i style="background:${esc(c.hex)}"></i>${esc(c.nom)}</div>`).join("");
  $("#dElle").textContent = DC.elle || ""; $("#dLui").textContent = DC.lui || ""; $("#dNote").textContent = DC.note || "";

  // ---------- Notes ----------
  $("#noteCards").innerHTML = (C.notes || []).map(n => `<div class="note reveal"><h3>${esc(n.titre)}</h3><p>${esc(n.texte)}</p></div>`).join("");

  // ---------- Accès : QR code personnel ----------
  const G = Billet.fromURL();
  const code = Billet.code(G);
  const perso = G.nom && !/invité/i.test(G.nom);
  $("#qr").innerHTML = Billet.qrSVG(Billet.payload(G));
  $("#gName").textContent = G.nom;
  $("#gCode").textContent = code;
  $("#gWhen").textContent = `${pad(D)} · ${pad(M)} · ${Y}${G.table ? " · table " + G.table : ""}`;

  // ---------- RSVP : présence + boisson ----------
  const form = $("#rsvpForm");
  $("#chips").innerHTML = (C.boissons || []).map((b, i) =>
    `<label class="chip"><input type="radio" name="boisson" value="${esc(b)}" ${i === 0 ? "checked" : ""}><span>${esc(b)}</span></label>`).join("");
  const syncDrinks = () => { $("#drinks").hidden = form.presence.value !== "Avec plaisir"; };
  form.addEventListener("change", syncDrinks);
  if (perso) form.nom.value = G.nom;
  try {
    const s = JSON.parse(localStorage.getItem("rsvp6-" + code) || "null");
    if (s) {
      form.nom.value = s.nom;
      form.querySelector(`[name=presence][value="${CSS.escape(s.presence)}"]`)?.click();
      if (s.boisson) form.querySelector(`[name=boisson][value="${CSS.escape(s.boisson)}"]`)?.click();
    }
  } catch (_) {}
  syncDrinks();
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (d.presence !== "Avec plaisir") delete d.boisson;
    try { localStorage.setItem("rsvp6-" + code, JSON.stringify(d)); } catch (_) {}
    if (C.whatsappRSVP) {
      const txt = `RSVP mariage ${couple}\nCode : ${code}\nNom : ${d.nom}\nRéponse : ${d.presence}${d.boisson ? "\nBoisson : " + d.boisson : ""}`;
      const a = document.createElement("a");
      a.href = `https://wa.me/${C.whatsappRSVP}?text=${encodeURIComponent(txt)}`; a.target = "_blank"; a.rel = "noopener";
      document.body.appendChild(a); a.click(); a.remove();
    }
    form.hidden = true;
    const t = $("#thanks"); t.hidden = false;
    t.innerHTML = `<p class="script" style="font-size:40px;color:#a77a2a">Merci !</p><p>${esc(d.nom)}, votre réponse « ${esc(d.presence)} » est bien enregistrée.</p>`
      + (d.boisson ? `<p>Boisson : ${esc(d.boisson)}</p><p class="small it">Gardez votre QR code d'accès pour l'entrée.</p>` : "");
  });

  // ---------- Apparitions au défilement ----------
  document.querySelectorAll("section h2, section > .small, .arch, .venue, .map, .two, .swatches, .dots, .dress-txt, .cal-wrap").forEach(el => el.classList.add("reveal"));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
  }), { threshold: .25 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
