// Acceso a los productos: Supabase si está configurado, si no data.js (+ cambios del modo demo).
const Store = {
  remoto: () => !!(CONFIG.supabase.url && CONFIG.supabase.anonKey),
  token: () => sessionStorage.getItem("tm_token"),
  headers(extra) {
    return { apikey: CONFIG.supabase.anonKey, Authorization: "Bearer " + (Store.token() || CONFIG.supabase.anonKey), ...extra };
  },
  norm: (p) => ({ visible: true, destacado: false, tags: [], extras: [], fotos: [], ...p }),

  async cargar(todos) {
    if (Store.remoto()) {
      try {
        const r = await fetch(`${CONFIG.supabase.url}/rest/v1/productos?select=*&order=orden${todos ? "" : "&visible=eq.true"}`, { headers: Store.headers() });
        if (r.ok) { const d = await r.json(); if (d.length) return d.map(Store.norm); }
      } catch (e) {}
    }
    try {
      const l = JSON.parse(localStorage.getItem("tm_demo"));
      if (l) return (todos ? l : l.filter((p) => p.visible !== false)).map(Store.norm);
    } catch (e) {}
    return CONFIG.productos.map((p, i) => Store.norm({ orden: i, ...p }));
  },

  async guardar(p, lista) {
    if (Store.remoto()) {
      const r = await fetch(`${CONFIG.supabase.url}/rest/v1/productos`, {
        method: "POST",
        headers: Store.headers({ "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" }),
        body: JSON.stringify(p),
      });
      if (!r.ok) throw new Error(await r.text());
    } else localStorage.setItem("tm_demo", JSON.stringify(lista));
  },

  async borrar(id, lista) {
    if (Store.remoto()) {
      const r = await fetch(`${CONFIG.supabase.url}/rest/v1/productos?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: Store.headers() });
      if (!r.ok) throw new Error(await r.text());
    } else localStorage.setItem("tm_demo", JSON.stringify(lista));
  },

  // Sube una foto y devuelve la URL (Supabase Storage) o un dataURL chico (modo demo).
  async subirFoto(file) {
    if (Store.remoto()) {
      const nombre = Date.now() + "-" + file.name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.]+/g, "-");
      const r = await fetch(`${CONFIG.supabase.url}/storage/v1/object/fotos/${nombre}`, { method: "POST", headers: Store.headers({ "Content-Type": file.type }), body: file });
      if (!r.ok) throw new Error(await r.text());
      return `${CONFIG.supabase.url}/storage/v1/object/public/fotos/${nombre}`;
    }
    const img = await createImageBitmap(file);
    const k = Math.min(1, 800 / img.width);
    const c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.8);
  },

  async login(email, pass) {
    if (!Store.remoto()) {
      if (pass !== "demo") throw new Error("En modo demo la contraseña es: demo");
      sessionStorage.setItem("tm_token", "demo");
      return;
    }
    const r = await fetch(`${CONFIG.supabase.url}/auth/v1/token?grant_type=password`, {
      method: "POST", headers: { apikey: CONFIG.supabase.anonKey, "Content-Type": "application/json" }, body: JSON.stringify({ email, password: pass }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error("Email o contraseña incorrectos");
    sessionStorage.setItem("tm_token", d.access_token);
  },
};

const precio = (n) => "$ " + Number(n).toLocaleString("es-AR");
const wa = (texto) => `https://wa.me/${CONFIG.contacto.whatsapp}?text=${encodeURIComponent(texto)}`;
