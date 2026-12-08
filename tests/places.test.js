// Contrôle des fiches publiées : identifiants, coordonnées, accroche, sources, crédits photo, médailles.
// Reprend les règles éditoriales de CLAUDE.md qui peuvent se vérifier automatiquement.
import { describe, expect, it } from 'vitest';
import { PLACES } from '../src/data/places.js';

const live = PLACES.filter((p) => p.available);
const MEDALS = ['or', 'argent', 'bronze'];

describe('fiches', () => {
  it('identifiants uniques', () => {
    const ids = PLACES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it.each(live.map((p) => [p.id, p]))('%s', (_id, p) => {
    expect(p.title, 'titre').toBeTruthy();
    const [lng, lat] = p.coords;
    expect(lng > -5.3 && lng < -3.3 && lat > 47.6 && lat < 48.9, `coordonnées dans le Finistère (${p.coords})`).toBe(true);
    expect(p.teaser?.length, 'accroche').toBeGreaterThan(40);
    expect(p.sources?.length, 'sources').toBeGreaterThan(0);
    for (const ph of p.photos || []) expect(ph.credit, `crédit de ${ph.src}`).toBeTruthy();
    for (const r of p.records || []) expect(MEDALS, `médaille de « ${r.title} »`).toContain(r.medal);
  });
});
