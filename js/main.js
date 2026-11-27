/* ===== TACURIS EXCAVACIONES — main.js ===== */

/* ---------- 1. CONFIGURACIÓN EDITABLE (datos de DEMOSTRACIÓN) ---------- */
const CONFIG = {
  company: "TACURIS EXCAVACIONES",
  whatsapp: "593983516254",          // Formato internacional, sin + ni espacios
  phone: "+593 98 351 6254",         // DEMO
  email: "info@ejemplo.com",         // DEMO
  address: "Cuenca, Ecuador (dirección de ejemplo)", // DEMO
  social: { facebook: "https://facebook.com/", instagram: "https://instagram.com/", tiktok: "https://tiktok.com/" },
  // Pegue aquí el enlace "Insertar mapa" de Google Maps (src del iframe). Por defecto: Cuenca.
  mapEmbed: "https://www.google.com/maps?q=Cuenca,Ecuador&output=embed",
  // Cifras provisionales: reemplácelas por las reales.
  statYears: "10+", statProjects: "100+", statClients: "100+"
}

/* ---------- 2. CONTENIDO (servicios, materiales, galería) ---------- */
// Cambie "img" por una foto propia, p. ej. "assets/img/excavaciones.jpg"
const U = id => id.includes('/') || id.includes('.')
  ? id
  : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;


const SERVICES = [
  { name: "Excavaciones en general", img: U("assets/img/excavaciongeneral.jpg"), desc: "Excavación para cimientos, zanjas, cisternas y vías con maquinaria adecuada a cada terreno." },
  { name: "Movimiento de tierras", img: U("assets/img/movimientotierra.jpg"), desc: "Corte, relleno, nivelación y transporte de material para dejar su terreno listo para construir." },
  { name: "Demolición y limpieza de terrenos", img: U("assets/img/demolicion.jpg"), desc: "Demolición controlada, retiro de escombros y limpieza de lotes." }

];


const MATERIALS = [
  {
    name: "Arena",
    img: "assets/img/arena.jpg",
    desc: "Material ideal para mezclas de hormigón, morteros y trabajos de construcción."
  },
  {
    name: "Ripio",
    img: "assets/img/ripio.jpg",
    desc: "Material pétreo para la elaboración de hormigón y diferentes trabajos de construcción."
  },
  {
    name: "Piedra de río",
    img: "assets/img/piedrario.jpg",
    desc: "Piedra natural para obras de construcción, drenajes y adecuación de espacios."
  },
  {
    name: "Piedra de cantera",
    img: "assets/img/piedracantera.jpg",
    desc: "Piedra extraída de cantera para trabajos de construcción y obras civiles."
  },
  {
    name: "Grava",
    img: "assets/img/grava.jpg",
    desc: "Material granular para mezclas, bases y trabajos de construcción."
  },
  {
    name: "Mejoramiento",
    img: "assets/img/mejoramiento.jpg",
    desc: "Material seleccionado y compactable para nivelar terrenos y preparar bases de construcción."
  },
  {
    name: "Tierra negra",
    img: "assets/img/tierranegra.jpg",
    desc: "Tierra fértil ideal para jardines, áreas verdes y trabajos de jardinería."
  }
];


const MACHINERY = [
  {
    name: "Bobcat",
    img: "assets/img/bobcat.jpg",
    desc: "Perfecta para limpieza, nivelación, carga de material y trabajos en espacios reducidos."
  },
  {
    name: "Retroexcavadora",
    img: "assets/img/retroexcavadora.jpg",
    desc: "Ideal para excavaciones, zanjas, cimentaciones, carga y movimiento de tierras."
  }
];

/* ---------- 3. UTILIDADES ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- 4. DATOS DE CONFIGURACIÓN EN LA PÁGINA ---------- */
$$("[data-cfg]").forEach(el => el.textContent = CONFIG[el.dataset.cfg]);
$$("[data-cfg-href]").forEach(el => {
  const k = el.dataset.cfgHref;
  el.href = k === "tel" ? "tel:" + CONFIG.phone.replace(/[^\d+]/g, "") : "mailto:" + CONFIG.email;
});
$$("[data-social]").forEach(el => { el.href = CONFIG.social[el.dataset.social]; el.target = "_blank"; el.rel = "noopener"; });
$$("[data-wa]").forEach(el => el.href = waLink("Hola, quisiera información sobre los servicios de " + CONFIG.company + "."));
$("#mapFrame").src = CONFIG.mapEmbed;
$("#year").textContent = new Date().getFullYear();

/* ---------- 5. RENDER DE TARJETAS ---------- */
const col = "col-md-6 col-lg-4 reveal";
$("#servicesGrid").innerHTML = SERVICES.map(s => `
  <div class="${col}"><article class="card-x">
    <div class="ph"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></div>
    <div class="body"><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
    <a class="btn btn-yellow" target="_blank" rel="noopener" href="${waLink("Hola, quisiera información sobre: " + s.name)}">Solicitar información</a></div>
  </article></div>`).join("");

$("#materialsGrid").innerHTML = MATERIALS.map(m => `
  <div class="col-md-6 col-xl-4 reveal">
    <article class="mat-compact">
      <div class="mat-thumb">
        <img src="${m.img}" alt="${esc(m.name)}" loading="lazy">
      </div>
      <div class="mat-info">
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <a class="btn btn-wa btn-sm-wa" target="_blank" rel="noopener"
           href="${waLink("Hola, quisiera consultar precios de: " + m.name)}">
          <i class="bi bi-whatsapp"></i> Consultar
        </a>
      </div>
    </article>
  </div>`).join("");

$("#machineryGrid").innerHTML = MACHINERY.map(item => `
  <div class="${col}"><article class="card-x">
    <div class="ph"><img src="${item.img}" alt="${esc(item.name)}" loading="lazy"></div>
    <div class="body"><h3>${esc(item.name)}</h3><p>${esc(item.desc)}</p>
    <a class="btn btn-yellow" target="_blank" rel="noopener" href="${waLink("Hola, quisiera consultar disponibilidad de alquiler para: " + item.name)}">Consultar alquiler</a></div>
  </article></div>`).join("");


$("#footerServices").innerHTML = SERVICES.map(s => `<li><a href="#servicios">${esc(s.name)}</a></li>`).join("");
$("#fService").innerHTML = '<option value="" selected disabled>Seleccione…</option>' +
  SERVICES.map(s => `<option>${esc(s.name)}</option>`).join("") + "<option>Venta de materiales</option><option>Otro</option>";

/* ---------- 6. IMÁGENES ROTAS → marcador local ---------- */
document.addEventListener("error", e => {
  if (e.target.tagName === "IMG" && !e.target.dataset.fb) { e.target.dataset.fb = 1; e.target.src = "assets/img/placeholder.svg"; }
}, true);



/* ---------- 8. FORMULARIO → WHATSAPP ---------- */
$("#quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const ok = f.checkValidity();
  f.classList.add("was-validated");
  if (!ok) return;
  const msg = `Hola, solicito una cotización a ${CONFIG.company}.\n*Nombre:* ${$("#fName").value.trim()}\n*Teléfono:* ${$("#fPhone").value.trim()}\n*Servicio:* ${$("#fService").value}\n*Mensaje:* ${$("#fMsg").value.trim()}`;
  window.open(waLink(msg), "_blank", "noopener");
});

/* ---------- 9. MENÚ MÓVIL, SCROLL ACTIVO, APARICIÓN ---------- */
$$("#menu .nav-link, #menu .btn").forEach(a => a.addEventListener("click", () => {
  const m = bootstrap.Collapse.getInstance($("#menu")); if (m) m.hide();
}));
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) $$(".nav-link").forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + x.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));
