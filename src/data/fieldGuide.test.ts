import { describe, expect, it } from 'vitest';
import { isFieldGuideEntryPath } from './fieldGuide';

describe('isFieldGuideEntryPath', () => {
  it('is true for an entry in either language', () => {
    expect(isFieldGuideEntryPath('/field-guide/concepts/locus-of-control')).toBe(true);
    expect(isFieldGuideEntryPath('/field-guide/values/honesty/')).toBe(true);
    expect(isFieldGuideEntryPath('/es/guia-de-campo/creencias/la-cocina-es-amor')).toBe(true);
  });

  it('is false for the covers and the shelves, which stay in the sitemap', () => {
    expect(isFieldGuideEntryPath('/field-guide')).toBe(false);
    expect(isFieldGuideEntryPath('/field-guide/concepts')).toBe(false);
    expect(isFieldGuideEntryPath('/field-guide/concepts/')).toBe(false);
    expect(isFieldGuideEntryPath('/es/guia-de-campo')).toBe(false);
    expect(isFieldGuideEntryPath('/es/guia-de-campo/valores')).toBe(false);
  });

  it('is false for everything outside the Field Guide', () => {
    expect(isFieldGuideEntryPath('/p/some-post')).toBe(false);
    expect(isFieldGuideEntryPath('/tag/parenting')).toBe(false);
    expect(isFieldGuideEntryPath('/')).toBe(false);
  });
});
