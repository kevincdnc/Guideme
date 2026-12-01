// Lien de vidéo collé dans le Studio → lecteur officiel intégrable (YouTube, Vimeo, Facebook, Dailymotion).
// Renvoie { embed, page, poster?, vertical?, host } ou null si le lien n'est pas reconnu.
export function videoFromLink(raw) {
  const url = String(raw || '').trim();
  let m;
  if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/))) {
    const id = m[1];
    return { host: 'YouTube', embed: `https://www.youtube-nocookie.com/embed/${id}`, page: `https://www.youtube.com/watch?v=${id}`, poster: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, vertical: /shorts\//.test(url) };
  }
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
    return { host: 'Vimeo', embed: `https://player.vimeo.com/video/${m[1]}?title=0&byline=0&portrait=0`, page: `https://vimeo.com/${m[1]}` };
  }
  if ((m = url.match(/dailymotion\.com\/video\/([a-z0-9]+)|dai\.ly\/([a-z0-9]+)/i))) {
    const id = m[1] || m[2];
    return { host: 'Dailymotion', embed: `https://www.dailymotion.com/embed/video/${id}`, page: `https://www.dailymotion.com/video/${id}`, poster: `https://www.dailymotion.com/thumbnail/video/${id}` };
  }
  if (/(facebook\.com|fb\.watch)\//.test(url)) {
    const page = url.split('#')[0];
    return { host: 'Facebook', embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(page)}&show_text=false&width=320`, page, vertical: /\/reel\//.test(url) };
  }
  return null;
}
export const hostOf = (embed) => (/youtube/.test(embed) ? 'YouTube' : /vimeo/.test(embed) ? 'Vimeo' : /dailymotion/.test(embed) ? 'Dailymotion' : /facebook/.test(embed) ? 'Facebook' : 'vidéo');
