

// Partage d'une fiche : feuille de partage du téléphone, sinon lien copié.
export async function sharePlace(place) {
  const url = `${location.origin}${import.meta.env.BASE_URL}lieu/${place.id}/`;
  try {
    if (navigator.share) await navigator.share({ title: `${place.title} · guideme.bzh`, text: place.teaser, url });
    else { await navigator.clipboard.writeText(url); alert('Lien copié'); }
  } catch (e) { /* partage annulé */ }
}
