// Ordre de la galerie choisi dans le Studio (liste d'adresses d'images) : les images citées passent
// dans cet ordre, les autres gardent leur place relative à la suite. Sans ordre : photos puis archives.
export function orderGallery(items, order) {
  if (!order?.length) return items;
  const rank = new Map(order.map((src, i) => [src, i]));
  return items.map((x, i) => [x, rank.has(x.src) ? rank.get(x.src) : order.length + i])
    .sort((a, b) => a[1] - b[1]).map(([x]) => x);
}
