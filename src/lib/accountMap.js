// « Ma carte » (Mon compte, image de partage) : position des pépites sur l'image public/account-map.webp
// (fond de carte BD à 100 %, recadré sur le Finistère par scripts/build-account-map.cjs). Projection Web Mercator.
import META from '../data/accountMap.json';

export const ACCOUNT_MAP = META;
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const Y0 = mercY(META.north);
const Y1 = mercY(META.south);

// [x, y] en pixels de l'image (META.width × META.height)
export function mapPoint([lng, lat]) {
  return [((lng - META.west) / (META.east - META.west)) * META.width, ((Y0 - mercY(lat)) / (Y0 - Y1)) * META.height];
}
