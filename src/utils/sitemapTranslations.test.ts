import { describe, expect, it } from 'vitest';
import { normalizePostMeta } from './publishEligibility.mjs';
import {
  SERIES_INDEX_MIN_POSTS,
  buildSitemapIndex,
  getSitemapLastmodByUrl,
  getSitemapTranslationLinksByUrl,
  sitemapPageUrl,
} from './sitemapTranslations';

describe('getSitemapTranslationLinksByUrl', () => {
  it('clusters known EN/ES translation pairs', () => {
    const map = getSitemapTranslationLinksByUrl();
    const en = 'https://notes.antoniwan.online/p/presenting-vastitas-omniparens';
    const es = 'https://notes.antoniwan.online/p/presentando-vastitas-omniparens';
    const links = map.get(en);
    expect(links).toBeTruthy();
    expect(links!.some((l) => l.url === es && l.lang === 'es')).toBe(true);
    expect(links!.some((l) => l.url === en && l.lang === 'en')).toBe(true);
    expect(map.get(es)).toEqual(links);
  });
});

describe('getSitemapLastmodByUrl', () => {
  const lastmodByUrl = getSitemapLastmodByUrl();

  it('uses updatedDate when present', () => {
    const url = sitemapPageUrl('/p/the-feeling-is-not-the-problem');
    expect(lastmodByUrl.get(url)?.toISOString()).toBe('2026-02-27T16:00:00.000Z');
  });

  it('uses updatedDate for Vastitas ES when present', () => {
    const url = sitemapPageUrl('/p/presentando-vastitas-omniparens');
    expect(lastmodByUrl.get(url)?.toISOString()).toBe('2026-09-05T20:40:00.000Z');
  });

  it('excludes migrated recipe paths from sitemap metadata', () => {
    const nested = sitemapPageUrl('/p/recipes/lemon-pepper-chicken');
    const oldFlat = sitemapPageUrl('/p/lemon-pepper-chicken');
    expect(lastmodByUrl.has(nested)).toBe(false);
    expect(lastmodByUrl.has(oldFlat)).toBe(false);
  });

  it('sets listing pages to the newest related post', () => {
    const home = lastmodByUrl.get(sitemapPageUrl('/'));
    const category = lastmodByUrl.get(sitemapPageUrl('/category/integration-growth'));
    const tag = lastmodByUrl.get(sitemapPageUrl('/tag/parenting'));
    const cookbook = lastmodByUrl.get(sitemapPageUrl('/recipes'));
    expect(home).toBeInstanceOf(Date);
    expect(category).toBeInstanceOf(Date);
    expect(tag).toBeInstanceOf(Date);
    expect(cookbook).toBeUndefined();
    expect(home!.valueOf()).toBeGreaterThanOrEqual(category!.valueOf());
  });
});

describe('Field Guide in the sitemap', () => {
  const site = 'https://notes.antoniwan.online';

  it('pairs entry twins and dates them by revised', () => {
    const links = getSitemapTranslationLinksByUrl().get(
      `${site}/field-guide/concepts/locus-of-control`,
    );
    expect(links?.map((l) => l.lang).sort()).toEqual(['en', 'es', 'x-default']);
    // x-default matches the page head: the English twin.
    expect(links?.find((l) => l.lang === 'x-default')?.url).toBe(
      `${site}/field-guide/concepts/locus-of-control`,
    );
    expect(
      getSitemapLastmodByUrl().get(`${site}/field-guide/concepts/locus-of-control`),
    ).toBeInstanceOf(Date);
  });

  it('pairs the shelves and the front pages', () => {
    const map = getSitemapTranslationLinksByUrl();
    expect(
      map
        .get(`${site}/field-guide/values`)
        ?.some((l) => l.url === `${site}/es/guia-de-campo/valores`),
    ).toBe(true);
    expect(map.get(`${site}/field-guide`)?.some((l) => l.url === `${site}/es/guia-de-campo`)).toBe(
      true,
    );
  });
});

describe('series pages in the sitemap', () => {
  it('counts listed parts per series and dates the series page', () => {
    const meta = (series: string | null, pubDate: string) =>
      normalizePostMeta({ pubDate, category: ['metaspace'], tags: ['notes'], series });
    const index = buildSitemapIndex(
      [
        { postId: 'part-one', meta: meta('demo', '2026-01-01') },
        { postId: 'part-two', meta: meta('demo', '2026-02-01') },
        { postId: 'loose', meta: meta(null, '2026-03-01') },
      ],
      { now: new Date('2026-12-01') },
    );
    expect(index.seriesPostCount.get('demo')).toBe(2);
    expect(
      index.lastmodByUrl.get('https://notes.antoniwan.online/series/demo')?.toISOString(),
    ).toBe('2026-02-01T00:00:00.000Z');
    expect(SERIES_INDEX_MIN_POSTS).toBe(3);
  });
});
