// Fusion des progressions (cet appareil + compte en ligne) : la coche la plus récente l'emporte.
import { describe, expect, it } from 'vitest';
import { mergeProgress } from '../src/state/progress.js';

const base = { v: 1, started: false, visited: {}, todo: {} };

describe('mergeProgress', () => {
  it('garde la progression locale si le compte est vide', () => {
    const a = { ...base, visited: { raz: { at: 1 } } };
    expect(mergeProgress(a, null)).toBe(a);
    expect(mergeProgress(a, {})).toBe(a);
  });
  it('réunit les coches des deux côtés', () => {
    const r = mergeProgress({ ...base, visited: { raz: { at: 1 } } }, { ...base, visited: { sein: { at: 2 } } });
    expect(Object.keys(r.visited).sort()).toEqual(['raz', 'sein']);
  });
  it('la coche la plus récente l\'emporte', () => {
    const r = mergeProgress({ ...base, todo: { raz: { at: 5, x: 'local' } } }, { ...base, visited: {}, todo: { raz: { at: 9, x: 'compte' } } });
    expect(r.todo.raz.x).toBe('compte');
    const r2 = mergeProgress({ ...base, todo: { raz: { at: 9, x: 'local' } } }, { ...base, visited: {}, todo: { raz: { at: 5, x: 'compte' } } });
    expect(r2.todo.raz.x).toBe('local');
  });
  it('une coche sans date cède devant une coche datée', () => {
    const r = mergeProgress({ ...base, visited: { raz: { x: 'ancienne' } } }, { ...base, visited: { raz: { at: 3, x: 'datée' } } });
    expect(r.visited.raz.x).toBe('datée');
  });
  it('« commencé » si l\'un des deux l\'est', () => {
    expect(mergeProgress({ ...base, started: true }, { ...base }).started).toBe(true);
    expect(mergeProgress({ ...base }, { ...base, started: true }).started).toBe(true);
  });
});
