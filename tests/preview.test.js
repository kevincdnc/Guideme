import { describe, it, expect } from 'vitest';
import PREVIEW from '../src/data/mapPreview.json';
import INDEX from '../src/data/placesIndex.json';
import { previewKey } from '../src/lib/previewKey.js';

describe('aperçu image de la carte mobile', () => {
  it('montre les lieux actuels (sinon : node scripts/build-map-preview.cjs)', () => {
    expect(PREVIEW.pins).toBe(previewKey(INDEX));
  });
});
