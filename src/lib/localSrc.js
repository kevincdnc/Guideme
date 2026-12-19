// Photos envoyées depuis l'ordinateur dans le Studio : juste après la publication, leur fichier n'est pas
// encore en ligne (2 à 3 minutes). En attendant, le Studio et son aperçu affichent l'image gardée dans le
// navigateur (adresse définitive → image locale), puis la liste est vidée une fois le site à jour.
export const LOCAL_SRC_KEY = 'guideme:studio:localsrc';
const read = () => {
  try { return JSON.parse(window.localStorage.getItem(LOCAL_SRC_KEY) || '{}'); } catch { return {}; }
};
export function saveLocalSrc(map) {
  if (!Object.keys(map).length) return;
  try { window.localStorage.setItem(LOCAL_SRC_KEY, JSON.stringify({ ...read(), ...map })); } catch { /* stockage plein : l'image s'affichera une fois en ligne */ }
}
export function clearLocalSrc() {
  try { window.localStorage.removeItem(LOCAL_SRC_KEY); } catch { /* ignore */ }
}
// remplace l'adresse des images pas encore en ligne dans une fiche (photo principale, photos, archives)
export function withLocalSrc(p) {
  if (typeof window === 'undefined') return p;
  const m = read();
  if (!Object.keys(m).length) return p;
  const f = (x) => (x && m[x.src] ? { ...x, src: m[x.src] } : x);
  return {
    ...p,
    ...(p.hero ? { hero: f(p.hero) } : {}),
    ...(p.photos ? { photos: p.photos.map(f) } : {}),
    ...(p.archives ? { archives: p.archives.map(f) } : {}),
    ...(p.galleryOrder ? { galleryOrder: p.galleryOrder.map((s) => m[s] || s) } : {}),
  };
}
