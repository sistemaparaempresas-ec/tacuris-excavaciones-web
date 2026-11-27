/* ===== TACURIS EXCAVACIONES — main.js ===== */

/* ---------- 1. CONFIGURACIÓN EDITABLE (datos de DEMOSTRACIÓN) ---------- */
const CONFIG = {
  company: "TACURIS EXCAVACIONES",
  whatsapp: "593999999999",          // Formato internacional, sin + ni espacios
  phone: "+593 99 999 9999",         // DEMO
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
  { name: "Excavaciones en general", img: U("1581094794329-c8112a89af12"), desc: "Excavación para cimientos, zanjas, cisternas y vías con maquinaria adecuada a cada terreno." },
  { name: "Movimiento de tierras", img: U("1541888946425-d81bb19240f5"), desc: "Corte, relleno, nivelación y transporte de material para dejar su terreno listo para construir." },
  { name: "Demolición y limpieza de terrenos", img: U("1590496793929-36417d3117de"), desc: "Demolición controlada, retiro de escombros y limpieza de lotes." }

];


const MATERIALS = [
  { name: "Arena", img: U("assets/img/arena.jpg"), desc: "Arena para hormigón, mortero y acabados." },
  { name: "Ripio", img: U("assets/img/ripio.jpg"), desc: "Piedra para cimientos, muros de contención y obras de drenaje." },
  { name: "Piedra de río", img: U("1615715745078-a4a6ae1ca2d7"), desc: "Grava en distintas granulometrías para hormigón y bases de vías." },
  { name: "Piedra de cantera", img: U("1581094288338-2314dddb7ece"), desc: "Material compactable para mejorar suelos y construir plataformas." },
  { name: "Grava", img: U("1589939705384-5185137a7f0f"), desc: "Consulte por otros materiales y disponibilidad según su obra." },
  { name: "Mejoramiento", img: U("1589939705384-5185137a7f0f"), desc: "Consulte por otros materiales y disponibilidad según su obra." },
  { name: "Tierra Negra", img: U("1589939705384-5185137a7f0f"), desc: "Consulte por otros materiales y disponibilidad según su obra." }
];


const MACHINERY = [
  { name: "Excavadora", img: U("1581094794329-c8112a89af12"), desc: "Ideal para excavaciones, zanjas, cisternas y movimiento de tierras." },
  { name: "Volqueta", img: U("1541888946425-d81bb19240f5"), desc: "Transporte de material pétreo, relleno y desalojo de escombros." },
  { name: "Retroexcavadora", img: U("1621905252507-b35492cc74b4"), desc: "Versátil para carga, excavación y trabajos en espacios reducidos." }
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
