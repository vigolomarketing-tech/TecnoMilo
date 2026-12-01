const $ = (s, r = document) => r.querySelector(s);
let productos = [], filtro = "todos", ancho = 0;

// WhatsApp, año, datos del negocio
document.querySelectorAll("[data-wa]").forEach((a) => (a.href = wa(CONFIG.contacto.mensajeWhatsapp)));
$("#anio").textContent = new Date().getFullYear();
const u = [CONFIG.negocio.localidad, CONFIG.contacto.direccion].filter(Boolean).join(" · ");
$("#ubic").textContent = u || CONFIG.contacto.atencion;

// menú celular
const links = $("#links"), burger = $("#burger");
burger.onclick = () => burger.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = (e) => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } };

const tarjeta = (p) => `
  <button class="card rv" data-id="${p.id}" aria-label="Ver ${p.nombre}">
    ${p.destacado ? '<span class="tag">Destacado</span>' : ""}
    <div class="ph"><img src="${p.fotos[0] || "img/logo.webp"}" alt="${p.nombre}, ${p.ancho} por ${p.alto} cm" width="400" height="400" loading="lazy"></div>
    <div class="info">
      <h3>${p.nombre}</h3>
      <span class="med">${p.ancho} × ${p.alto} × ${p.prof} cm</span>
      <span class="pr">${precio(p.precio)}</span>
      <span class="pay">${CONFIG.pago}</span>
    </div>
  </button>`;

function pintar() {
  const lista = productos.filter((p) => (filtro === "todos" || p.tags.includes(filtro)) && (!ancho || p.ancho <= ancho));
  $("#grid").innerHTML = lista.map(tarjeta).join("");
  $("#vacio").hidden = lista.length > 0;
  observar();
}

function observar() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
}

// inclinación 3D de las tarjetas (solo con mouse)
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  const c = e.target.closest?.(".card");
  document.querySelectorAll(".card.tilt").forEach((o) => { if (o !== c) { o.classList.remove("tilt"); o.style.transform = ""; } });
  if (!c) return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  c.classList.add("tilt");
  c.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px)`;
});

// ficha del producto
const modal = $("#modal");
function abrir(id) {
  const p = productos.find((x) => x.id === id);
  if (!p) return;
  const imgs = [...p.fotos, ...(p.ficha ? [p.ficha] : [])];
  const msg = `¡Hola TecnoMilo! Quiero consultar por el ${p.nombre} (${p.ancho}×${p.alto}×${p.prof} cm) de ${precio(p.precio)}.`;
  $("#m-body").innerHTML = `
    <div class="gal">
      <img class="big-img" id="big" src="${imgs[0]}" alt="${p.nombre}">
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((s, i) => `<button class="${i ? "" : "on"}" data-src="${s}" aria-label="Ver foto ${i + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
    </div>
    <div class="det">
      <h3>${p.nombre}</h3>
      <div class="pr">${precio(p.precio)}</div>
      <div class="pay">${CONFIG.pago}</div>
      <p>${p.descripcion || ""}</p>
      <div class="meds"><div><b>${p.ancho}</b><span>ancho (cm)</span></div><div><b>${p.alto}</b><span>alto (cm)</span></div><div><b>${p.prof}</b><span>profundidad (cm)</span></div></div>
      <ul><li>${CONFIG.incluye}</li>${p.extras.map((x) => `<li>${x}</li>`).join("")}</ul>
      <a class="btn btn-wa" href="${wa(msg)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
    </div>`;
  modal.showModal();
}
$("#m-body").onclick = (e) => {
  const b = e.target.closest(".thumbs button");
  if (!b) return;
  $("#big").src = b.dataset.src;
  document.querySelectorAll(".thumbs button").forEach((t) => t.classList.toggle("on", t === b));
};
$("#x").onclick = () => modal.close();
modal.onclick = (e) => { if (e.target === modal) modal.close(); };
document.addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) abrir(c.dataset.id); });

// filtros
$("#chips").innerHTML = CONFIG.filtros.map(([k, n], i) => `<button data-k="${k}" class="${i ? "" : "on"}">${n}</button>`).join("");
$("#chips").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  filtro = b.dataset.k;
  document.querySelectorAll("#chips button").forEach((x) => x.classList.toggle("on", x === b));
  pintar();
};
$("#ancho").oninput = (e) => { ancho = Number(e.target.value) || 0; pintar(); };

// carrusel
const car = $("#carousel"), paso = () => Math.min(320, car.clientWidth * 0.8);
$("#next").onclick = () => car.scrollBy({ left: paso(), behavior: "smooth" });
$("#prev").onclick = () => car.scrollBy({ left: -paso(), behavior: "smooth" });

Store.cargar(false).then((lista) => {
  productos = lista;
  const dest = productos.filter((p) => p.destacado);
  car.innerHTML = (dest.length ? dest : productos.slice(0, 5)).map(tarjeta).join("");
  $("#n-mod").textContent = productos.length;
  $("#n-desde").textContent = precio(Math.min(...productos.map((p) => p.precio)));
  pintar();
  // datos estructurados para Google
  const c = CONFIG.contacto;
  $("#ld").textContent = JSON.stringify({
    "@context": "https://schema.org", "@type": "FurnitureStore", name: CONFIG.negocio.nombre,
    description: CONFIG.seo.descripcion, image: CONFIG.seo.ogImage, url: CONFIG.negocio.url || undefined,
    telephone: c.telefono || undefined, sameAs: c.instagram ? [c.instagram] : undefined,
    openingHours: "Mo-Su 00:00-23:59",
  });
});
