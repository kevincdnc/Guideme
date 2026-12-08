// Messages d'erreur de connexion : toujours en français, jamais le message brut du fournisseur.
import { describe, expect, it } from 'vitest';
import { authError } from '../src/state/auth.js';

describe('authError', () => {
  it.each([
    ['Email rate limit exceeded', /Patiente une minute/],
    ['For security purposes, you can only request this after 30 seconds', /Patiente une minute/],
    ['Token has expired or is invalid', /expiré/],
    ['Unable to validate email address: invalid format', /expiré|e-mail/],
    ['TypeError: Failed to fetch', /Pas de connexion/],
    ['something odd', /Oups/],
  ])('« %s »', (m, re) => {
    expect(authError(new Error(m))).toMatch(re);
  });
  it('accepte une chaîne ou rien', () => {
    expect(authError('network down')).toMatch(/Pas de connexion/);
    expect(authError()).toMatch(/Oups/);
  });
});
