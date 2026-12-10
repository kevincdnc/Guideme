// Ville (commune) du joueur quand il active sa position : demandée une fois à l'API Géo de l'État
// (geo.api.gouv.fr, gratuite, sans clé ni compte, toute la France). Seule une position arrondie à ~100 m part,
// rien n'est gardé côté API. Réponse : { name, code, dep } ou null (hors France, en mer, hors ligne).
const API = 'https://geo.api.gouv.fr/communes';

export async function cityAt([lon, lat]) {
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return null;
  try {
    const r = await fetch(`${API}?lat=${lat.toFixed(3)}&lon=${lon.toFixed(3)}&fields=nom,code,codeDepartement&limit=1`);
    if (!r.ok) return null;
    const c = (await r.json())?.[0];
    if (!c || typeof c.nom !== 'string' || !/^[0-9AB]{5}$/.test(c.code || '')) return null;
    return { name: c.nom.slice(0, 60), code: c.code, dep: String(c.codeDepartement || '').slice(0, 3) };
  } catch { return null; }
}
