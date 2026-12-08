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
    const r = mergeProgress({ ...base, visited: { raz: { on: true, at: null } } }, { ...base, visited: { 'ile-de-sein': { on: true, at: null } } });
    expect(Object.keys(r.visited).sort()).toEqual(['ile-de-sein', 'raz']);
  });
  it('la coche la plus récente l\'emporte', () => {
    const T1 = '2026-01-01T10:00:00.000Z', T2 = '2026-02-01T10:00:00.000Z';
    const r = mergeProgress({ ...base, todo: { raz: { on: true, at: T1 } } }, { ...base, todo: { raz: { on: false, at: T2 } } });
    expect(r.todo.raz).toEqual({ on: false, at: T2 });
    const r2 = mergeProgress({ ...base, todo: { raz: { on: true, at: T2 } } }, { ...base, todo: { raz: { on: false, at: T1 } } });
    expect(r2.todo.raz).toEqual({ on: true, at: T2 });
  });
  it('une coche sans date cède devant une coche datée', () => {
    const r = mergeProgress({ ...base, visited: { raz: { on: false, at: null } } }, { ...base, visited: { raz: { on: true, at: '2026-03-01T00:00:00Z' } } });
    expect(r.visited.raz.on).toBe(true);
  });
  it('« commencé » si l\'un des deux l\'est', () => {
    expect(mergeProgress({ ...base, started: true }, { ...base }).started).toBe(true);
    expect(mergeProgress({ ...base }, { ...base, started: true }).started).toBe(true);
  });
});

describe('progression du compte : données extérieures vérifiées', () => {
  it('ignore les identifiants piégés ou invalides', () => {
    const remote = JSON.parse('{"v":1,"visited":{"__proto__":{"on":true},"constructor":{"on":true},"<img src=x>":{"on":true},"pointe-du-raz":{"on":true,"at":"2026-01-01T00:00:00Z"}},"todo":[]}');
    const r = mergeProgress({ ...base }, remote);
    expect(Object.keys(r.visited)).toEqual(['pointe-du-raz']);
    expect(Object.getPrototypeOf(r.visited)).toBe(Object.prototype);
    expect(r.todo).toEqual({});
  });
  it('ignore une progression d\'un autre format', () => {
    const a = { ...base, visited: { raz: { on: true, at: null } } };
    expect(mergeProgress(a, { v: 2, visited: { x: {} } })).toBe(a);
    expect(mergeProgress(a, 'texte')).toBe(a);
  });
  it('dates invalides ramenées à « sans date »', () => {
    const r = mergeProgress({ ...base }, { ...base, visited: { raz: { on: true, at: 'demain' } } });
    expect(r.visited.raz).toEqual({ on: true, at: null });
  });
});
