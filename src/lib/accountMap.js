// « Ma carte » (Mon compte, image de partage) : position des pépites sur l'image public/account-map.webp
// (fond de carte BD à 100 %, recadré sur le Finistère par scripts/build-account-map.cjs). Projection Web Mercator.
// Version large (tout le Finistère, mer comprise) : public/account-map-wide.webp, bloc « Ma carte » de Mon compte.
import META from '../data/accountMap.json';
import WIDE from '../data/accountMapWide.json';

export const ACCOUNT_MAP = META;
export const ACCOUNT_MAP_WIDE = { ...WIDE, src: 'account-map-wide.webp' };
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));

// [x, y] en pixels de l'image (M.width × M.height)
export function mapPoint([lng, lat], M = META) {
  const y0 = mercY(M.north); const y1 = mercY(M.south);
  return [((lng - M.west) / (M.east - M.west)) * M.width, ((y0 - mercY(lat)) / (y0 - y1)) * M.height];
}
