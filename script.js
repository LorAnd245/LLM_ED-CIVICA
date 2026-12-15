/* 1. Cambio dei pannelli
   Ogni pulsante ha data-group (il gruppo) e data-target (l'id del pannello da mostrare). */
function mostra(pulsante) {
  document.querySelectorAll(`[data-group="${pulsante.dataset.group}"]`).forEach((elemento) => {
    const attivo = elemento === pulsante;
    elemento.setAttribute("aria-pressed", attivo);
    document.getElementById(elemento.dataset.target).hidden = !attivo;
  });
}

// All'apertura della pagina: in ogni gruppo è attivo il primo pulsante, gli altri pannelli restano nascosti
const gruppi = new Set([...document.querySelectorAll("[data-group]")].map((e) => e.dataset.group));
gruppi.forEach((gruppo) => mostra(document.querySelector(`[data-group="${gruppo}"]`)));

// Gli schemi SVG si comportano come pulsanti: raggiungibili con Tab
document.querySelectorAll("g[data-target]").forEach((g) => {
  g.setAttribute("role", "button");
  g.tabIndex = 0;
});

document.addEventListener("click", (e) => {
  const pulsante = e.target.closest("[data-target]");
  if (pulsante) mostra(pulsante);
});

/* Invio e Spazio attivano i cerchi degli schemi SVG */
document.addEventListener("keydown", (e) => {
  if (["Enter", " "].includes(e.key) && e.target.matches('g[role="button"]')) {
    e.preventDefault();
    e.target.click();
  }
});

/* 2. Filtro delle famiglie di modelli */
document.addEventListener("click", (e) => {
  const filtro = e.target.closest("[data-filter]");
  if (!filtro) return;

  document.querySelectorAll("[data-filter]").forEach((pulsante) => {
    pulsante.setAttribute("aria-pressed", pulsante === filtro);
  });

  document.querySelectorAll(".fam article").forEach((articolo) => {
    articolo.hidden = filtro.dataset.filter !== "all" && !articolo.dataset.o.includes(filtro.dataset.filter);
  });
});

document.querySelector('[data-filter="all"]').setAttribute("aria-pressed", true); // all'inizio: "Tutte"

/* 3. Tokenizzatore dimostrativo */
const COLORI = ["#CCD8D4", "#74A0A5", "#AEB9B5", "#7B8FA8", "#8CA0A0"];
const inputToken = document.getElementById("ti");

inputToken.addEventListener("input", () => {
  const token = inputToken.value.slice(0, 140).match(/\s?[\wÀ-ÿ]{1,5}|\s?[^\s\w]|\s+/g) || [];
  const contenitore = document.getElementById("tkw");

  contenitore.replaceChildren(
    ...token.map((testo, indice) => {
      const elemento = document.createElement("span");
      elemento.textContent = testo;
      elemento.style.background = COLORI[indice % COLORI.length];
      return elemento;
    }),
  );

  document.getElementById("tc").textContent = token.length + " token · simulazione semplificata";
});

/* 4. Puntini di navigazione e indicatore di profondità */
const sezioni = [...document.querySelectorAll("main section")];

// I puntini a destra si creano da soli: uno per ogni sezione
const menu = document.getElementById("dots");
sezioni.forEach((sezione) => {
  const link = document.createElement("a");
  link.href = "#" + sezione.id;
  link.dataset.t = sezione.dataset.t;
  link.setAttribute("aria-label", sezione.dataset.t);
  menu.append(link);
});
const puntini = [...document.querySelectorAll("#dots a")];

function aggiornaProfondita() {
  const altezzaPagina = document.documentElement.scrollHeight - innerHeight;
  const percentuale = scrollY / Math.max(1, altezzaPagina);
  let sezioneAttiva = 0;

  sezioni.forEach((sezione, indice) => {
    if (sezione.getBoundingClientRect().top < innerHeight * 0.45) {
      sezioneAttiva = indice;
    }
  });

  puntini.forEach((punto, indice) => {
    punto.setAttribute("aria-current", indice === sezioneAttiva);
  });

  document.documentElement.style.setProperty("--dc", sezioneAttiva >= 5 ? "#EAF0EE" : "#1B2B32");

  document.getElementById("dm").textContent =
    Math.round(percentuale * 3800) + " m · " + sezioni[sezioneAttiva].dataset.t;
}

addEventListener("scroll", aggiornaProfondita, { passive: true });
aggiornaProfondita();

/* 5. Rete neurale (sezione Intelligenza Artificiale)
   4 strati di nodi: 3, 5, 5 e 2. Ogni nodo si collega a tutti quelli dello strato dopo. */
const strati = [3, 5, 5, 2];
const nodi = strati.map((quanti, s) =>
  Array.from({ length: quanti }, (_, i) => ({
    x: 30 + s * 90,
    y: 100 - (quanti - 1) * 17 + i * 34,
  })),
);

let linee = "";
let cerchi = "";
nodi.forEach((strato, s) => {
  strato.forEach((p) => {
    cerchi += `<circle cx="${p.x}" cy="${p.y}" r="8"/>`;
    (nodi[s + 1] || []).forEach((q) => {
      linee += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
    });
  });
});
document.getElementById("rete").innerHTML = linee + cerchi; // le linee prima: i cerchi restano sopra
