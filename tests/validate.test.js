// Prénom reçu du compte : texte court, sans caractères de contrôle ni d'inversion de sens d'écriture.
import { describe, expect, it } from 'vitest';
import { cleanName } from '../src/state/validate.js';

describe('cleanName', () => {
  it('garde un prénom normal', () => expect(cleanName('  Anne-Marie ')).toBe('Anne-Marie'));
  it('retire les caractères de contrôle et d\'inversion', () => expect(cleanName('Yann\u202e\u0000')).toBe('Yann'));
  it('limite à 40 caractères', () => expect(cleanName('x'.repeat(100))).toHaveLength(40));
  it('refuse ce qui n\'est pas du texte', () => { expect(cleanName(null)).toBe(''); expect(cleanName({})).toBe(''); });
});

import { escapeHtml } from '../src/lib/html.js';
describe('escapeHtml', () => {
  it('neutralise les balises et les guillemets', () => expect(escapeHtml('<img src=x onerror="a">\'')).toBe('&lt;img src=x onerror=&quot;a&quot;&gt;&#39;'));
  it('accepte nombres et vide', () => { expect(escapeHtml(7)).toBe('7'); expect(escapeHtml(null)).toBe(''); });
});
