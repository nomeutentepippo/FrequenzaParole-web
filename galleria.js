"use strict";

const $ = selector => document.querySelector(selector);
const categorie = {
  tutti: ["Tutto"], brani: ["Canzoni", "Canzone"], artisti: ["Artisti", "Artista"],
  film: ["Film", "Film"], "serie-tv": ["Serie TV", "Serie TV"],
  libri: ["Libri", "Libro"], teatro: ["Teatro", "Teatro"],
  fumetti: ["Fumetti e animazione", "Fumetti, manga e animazione"]
};
const copertine = ["artisti/083","libri/001","film/028","brani/190","serie-tv/036","teatro/004","fumetti/028"];
const selezione = [
  "libri/001","film/028","brani/205","teatro/004","serie-tv/036","artisti/082","fumetti/028","film/011",
  "brani/129","libri/008","film/038","artisti/083","teatro/009","fumetti/003","serie-tv/007","brani/190"
];
const normalizza = s => s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/['’‘]/g,"").replace(/[^\p{L}\d]+/gu," ").trim();
const catalogo = opere.map(([id,nome,autore,parole]) => {
  const cat = id.split("/")[0];
  const testo = normalizza([nome,autore,...parole.map(p => p[0])].join(" "));
  return {id,nome,autore,parole,cat,testo};
});
const perId = new Map(catalogo.map(o => [o.id,o]));
const alfabetico = new Intl.Collator("it", {sensitivity:"base",numeric:true});
const ordinate = [...catalogo].sort((a,b) => alfabetico.compare(a.nome,b.nome));
const tutte = [...selezione.map(id => perId.get(id)),...ordinate.filter(o => !selezione.includes(o.id))];
const perPagina = 16;
const scheda = $("#scheda"), zoom = $("#zoom"), cerca = $("#cerca");
const numero = new Intl.NumberFormat("it-IT");
let esempio = 0, categoria = "tutti", pagina = 1, risultati = tutte;
let corrente, percorso = tutte, versione = "parole";

function crea(tag, testo, classe) {
  const el = document.createElement(tag);
  if (testo !== undefined) el.textContent = testo;
  if (classe) el.className = classe;
  return el;
}
function icona(id, classe) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns,"svg"), use = document.createElementNS(ns,"use");
  use.setAttribute("href","#"+id);
  if (classe) svg.setAttribute("class",classe);
  svg.setAttribute("aria-hidden","true");
  svg.append(use);
  return svg;
}
function immagine(o, v="parole") {
  return "immagini/"+o.id+"-"+v+".webp";
}

function mostraEsempio(delta) {
  esempio = (esempio + delta + copertine.length) % copertine.length;
  const o = perId.get(copertine[esempio]);
  $("#cover").href = $("#caption").href = "#"+o.id;
  $("#cover img").src = immagine(o);
  $("#cover img").alt = "Apri la sagoma di parole di " + o.nome;
  $("#caption span").textContent = o.nome;
}
$("#prev").onclick = () => mostraEsempio(-1);
$("#next").onclick = () => mostraEsempio(1);

function creaStampa(o) {
  const a = crea("a",undefined,"tile");
  a.href = "#"+o.id;
  const cornice = crea("span",undefined,"print");
  const img = new Image();
  img.loading = "lazy";
  img.decoding = "async";
  img.alt = "";
  img.src = immagine(o);
  cornice.append(img,icona("diagonal"));
  a.append(cornice,crea("small",categorie[o.cat][1]),crea("strong",o.nome));
  if (o.autore) a.append(crea("span",o.autore,"by"));
  return a;
}
function impagina() {
  const start = (pagina-1)*perPagina;
  const pagine = Math.ceil(risultati.length / perPagina);
  $("#griglia").replaceChildren(...risultati.slice(start,start+perPagina).map(creaStampa));
  $("#numero").textContent = risultati.length;
  $("#vuoto").hidden = risultati.length > 0;
  $("#pagine").replaceChildren();
  if (pagine < 2) return;
  function vai(n, freccia) {
    const b = crea("button",undefined,freccia ? "round move" : "round");
    if (freccia) {
      b.setAttribute("aria-label",freccia < 0 ? "Pagina precedente" : "Pagina successiva");
      b.append(icona("arrow",freccia < 0 ? "back" : ""));
    } else {
      b.textContent = n;
      b.setAttribute("aria-label","Pagina "+n);
      if (n === pagina) b.setAttribute("aria-current","page");
    }
    b.disabled = n < 1 || n > pagine;
    b.onclick = () => {
      pagina = n;
      impagina();
      $("#raccolta").scrollIntoView();
      $("#griglia a").focus({preventScroll:true});
    };
    $("#pagine").append(b);
  }
  vai(pagina-1,-1);
  let prima = 0;
  for (let n=1;n<=pagine;n++) {
    if (n===1 || n===pagine || Math.abs(n-pagina)<=1 || (pagina<3 && n<=4) || (pagina>pagine-2 && n>pagine-4)) {
      if (n-prima>1) $("#pagine").append(crea("span","…"));
      vai(n);
      prima = n;
    }
  }
  vai(pagina+1,1);
}
function filtra() {
  const termini = normalizza(cerca.value).split(" ").filter(Boolean);
  const base = categoria==="tutti" && !termini.length ? tutte : ordinate;
  risultati = base.filter(o => (categoria==="tutti" || o.cat===categoria) && termini.every(t => o.testo.includes(t)));
  for (const b of $("#filtri").children) b.setAttribute("aria-pressed",b.dataset.cat===categoria);
  pagina = 1;
  impagina();
}
for (const [cat,[nome]] of Object.entries(categorie)) {
  const b = crea("button",nome);
  b.dataset.cat = cat;
  b.onclick = () => { categoria = cat; filtra(); };
  $("#filtri").append(b);
}
cerca.oninput = filtra;
$("#reset").onclick = () => { cerca.value = ""; categoria = "tutti"; filtra(); cerca.focus(); };
filtra();

function mostraVersione(v) {
  versione = v;
  $("#parole").setAttribute("aria-pressed",v==="parole");
  $("#mostra-titolo").setAttribute("aria-pressed",v==="titolo");
  $("#tavola").src = immagine(corrente,v);
  $("#tavola").alt = (v==="parole" ? "Parole caratteristiche" : "Titolo nella sagoma") + " · "+corrente.nome;
}
$("#parole").onclick = () => mostraVersione("parole");
$("#mostra-titolo").onclick = () => mostraVersione("titolo");

function mostraScheda(o) {
  corrente = o;
  const simulato = o.cat === "fumetti";
  $("#tipo").textContent = categorie[o.cat][1];
  $("#nome").textContent = o.nome;
  $("#autore").textContent = o.autore;
  const header = crea("tr");
  for (const label of ["N°","Parola",...(simulato ? ["Osservate","Simulate"] : ["Occorrenze"])]) {
    const th = crea("th",label);
    th.scope = "col";
    header.append(th);
  }
  $("thead").replaceChildren(header);
  $("tbody").replaceChildren(...o.parole.map(([parola,...valori],i) => {
    const r = crea("tr");
    r.append(crea("td",i+1),crea("td",parola),...valori.map(n=>crea("td",numero.format(n))));
    return r;
  }));
  $("#nota").textContent = simulato ?
    "Classifica da citazioni parziali e 10.000 occorrenze simulate per titolo. Il campione può includere adattamenti e traduzioni di lavoro." :
    "In ordine di punteggio. La classifica tiene conto anche della rarità delle parole nei testi di confronto.";
  $("#prima").hidden = $("#dopo").hidden = percorso.length < 2;
  mostraVersione(scheda.open ? versione : "parole");
  if (!scheda.open) scheda.showModal();
  scheda.scrollTop = 0;
  document.title = o.nome+" — Frequenza Parole";
}
function apri(o, insieme) {
  percorso = insieme;
  history.pushState({scheda:true},"","#"+o.id);
  mostraScheda(o);
}
document.addEventListener("click", e => {
  const link = e.target.closest("a[href^='#']");
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const o = perId.get(link.hash.slice(1));
  if (!o) return;
  e.preventDefault();
  apri(o,link.classList.contains("tile") ? risultati : tutte);
});
$("#sorpresa").onclick = () => apri(tutte[Math.floor(Math.random()*tutte.length)],tutte);
function sfoglia(delta) {
  const indice = (percorso.indexOf(corrente)+delta+percorso.length)%percorso.length;
  const o = percorso[indice];
  history.replaceState(history.state,"","#"+o.id);
  mostraScheda(o);
}
$("#prima").onclick = () => sfoglia(-1);
$("#dopo").onclick = () => sfoglia(1);
function chiudi() {
  if (history.state?.scheda) history.back();
  else {
    history.replaceState(null,"",location.pathname+location.search);
    sincronizza();
  }
}
$("#chiudi").onclick = chiudi;
scheda.oncancel = e => { e.preventDefault(); chiudi(); };
scheda.onclick = e => {
  if (e.target!==scheda) return;
  const r = scheda.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) chiudi();
};
$("#ingrandisci").onclick = () => {
  const img = $("#zoom img"), area = $("#zoom div");
  img.src = $("#tavola").src;
  img.alt = $("#tavola").alt;
  zoom.showModal();
  const centra = () => {
    area.scrollLeft = (area.scrollWidth-area.clientWidth)/2;
    area.scrollTop = (area.scrollHeight-area.clientHeight)/2;
  };
  img.onload = centra;
  centra();
};
zoom.onclick = () => zoom.close();
document.addEventListener("keydown", e => {
  if (!scheda.open || zoom.open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key==="ArrowLeft") sfoglia(-1);
  if (e.key==="ArrowRight") sfoglia(1);
});
function sincronizza() {
  const o = perId.get(location.hash.slice(1));
  if (zoom.open) zoom.close();
  if (o) {
    if (!percorso.includes(o)) percorso = tutte;
    mostraScheda(o);
  } else {
    if (scheda.open) scheda.close();
    document.title = "Frequenza Parole — Le parole prendono forma";
  }
}
window.addEventListener("hashchange",sincronizza);
sincronizza();
