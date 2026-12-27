/**
 * The Field Guide: short, reader-first entries that sit beside the Notes.
 * Notes are dated and argue something; an entry explains one thing and gets
 * revised in place. Three shelves, each its own content collection.
 */
export type FieldGuideLang = 'en' | 'es';

export const fieldGuideKinds = ['concepts', 'values', 'beliefs'] as const;
export type FieldGuideKind = (typeof fieldGuideKinds)[number];

interface ShelfCopy {
  /** Shelf name, as a heading. */
  name: string;
  /** Singular label for an entry's eyebrow. */
  singular: string;
  /** URL segment under the Field Guide root. */
  segment: string;
  blurb: string;
}

export const FIELD_GUIDE_ROOT = {
  en: '/field-guide',
  es: '/es/guia-de-campo',
} as const satisfies Record<FieldGuideLang, string>;

export const FIELD_GUIDE_COPY: Record<
  FieldGuideLang,
  {
    title: string;
    /** What the notebook on the index cover says. */
    cover: [string, string];
    /** The paper tag tied to the cover's band while the guide is in beta. */
    tag: { label: string; note: string; spoken: string };
    description: string;
    revised: string;
    origin: string;
    topic: string;
    search: string;
    searchLabel: string;
    noResults: string;
    browseAll: string;
    entries: string;
    previous: string;
    next: string;
    sameTopic: string;
    backTo: string;
    shelves: string;
  }
> = {
  en: {
    title: 'Field Guide',
    cover: ['Modern', 'Life'],
    tag: { label: 'beta', note: 'Still writing', spoken: 'Beta: still being written.' },
    description: 'A pocket dictionary for modern life. Short, plain, no essay required.',
    revised: 'Revised',
    origin: 'From',
    topic: 'On',
    search: 'Search the guide',
    searchLabel: 'Search entries',
    noResults: 'Nothing matches that yet.',
    browseAll: 'Browse all',
    entries: 'entries',
    previous: 'Previous',
    next: 'Next',
    sameTopic: 'Also on',
    backTo: 'Back to',
    shelves: 'Shelves',
  },
  es: {
    title: 'Guía de campo',
    cover: ['Vida', 'moderna'],
    tag: { label: 'beta', note: 'Sigo escribiendo', spoken: 'Beta: todavía la estoy escribiendo.' },
    description: 'Un diccionario de bolsillo para la vida moderna. Corto, sencillo, sin ensayos.',
    revised: 'Revisado',
    origin: 'Viene de',
    topic: 'Sobre',
    search: 'Busca en la guía',
    searchLabel: 'Buscar entradas',
    noResults: 'Todavía nada coincide con eso.',
    browseAll: 'Ver todas',
    entries: 'entradas',
    previous: 'Anterior',
    next: 'Siguiente',
    sameTopic: 'También sobre',
    backTo: 'Volver a',
    shelves: 'Estantes',
  },
};

export const FIELD_GUIDE_SHELVES: Record<FieldGuideKind, Record<FieldGuideLang, ShelfCopy>> = {
  concepts: {
    en: {
      name: 'Concepts',
      singular: 'Concept',
      segment: 'concepts',
      blurb: 'Ideas that help explain how people and things work.',
    },
    es: {
      name: 'Conceptos',
      singular: 'Concepto',
      segment: 'conceptos',
      blurb: 'Ideas que ayudan a explicar cómo funcionan las personas y las cosas.',
    },
  },
  values: {
    en: {
      name: 'Values',
      singular: 'Value',
      segment: 'values',
      blurb: 'What I choose to live by, and what that looks like on an ordinary day.',
    },
    es: {
      name: 'Valores',
      singular: 'Valor',
      segment: 'valores',
      blurb: 'Lo que elijo como guía, y cómo se ve eso en un día cualquiera.',
    },
  },
  beliefs: {
    en: {
      name: 'Beliefs',
      singular: 'Belief',
      segment: 'beliefs',
      blurb: 'Things I hold to be true, written so anyone could hold them too.',
    },
    es: {
      name: 'Creencias',
      singular: 'Creencia',
      segment: 'creencias',
      blurb: 'Cosas que tengo por ciertas, escritas para que cualquiera pueda tenerlas también.',
    },
  },
};

export function fieldGuideEntryPath(kind: FieldGuideKind, lang: FieldGuideLang, slug: string) {
  return `${FIELD_GUIDE_ROOT[lang]}/${FIELD_GUIDE_SHELVES[kind][lang].segment}/${slug}`;
}

export function fieldGuideShelfPath(kind: FieldGuideKind, lang: FieldGuideLang) {
  return `${FIELD_GUIDE_ROOT[lang]}/${FIELD_GUIDE_SHELVES[kind][lang].segment}`;
}

/**
 * Whether search engines may index single entries. Off since December 12, 2026: about 590
 * short entries outnumbered the essays five to one in the sitemap, and Google stopped
 * indexing most of the site. The cover and the three shelves stay indexable and still link
 * to every entry, so readers lose nothing. Set to true to bring entries back to the sitemap.
 */
export const FIELD_GUIDE_ENTRIES_INDEXABLE = false;

/** True for an entry's own page, in either language. Covers and shelves are not entries. */
export function isFieldGuideEntryPath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '');
  return (Object.keys(FIELD_GUIDE_ROOT) as FieldGuideLang[]).some((lang) =>
    fieldGuideKinds.some((kind) => {
      const shelf = `${fieldGuideShelfPath(kind, lang)}/`;
      return clean.startsWith(shelf) && !clean.slice(shelf.length).includes('/');
    }),
  );
}

// Articles don't count when sorting, so "La empatía" files under E and "The anchor" under A.
const LEADING_ARTICLE = /^(the|a|an|el|la|los|las|un|una)\s+/i;

/** The title as it sorts: no leading article, no accents, lower case. */
export function fieldGuideSortKey(title: string) {
  return title
    .replace(LEADING_ARTICLE, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^[^a-z0-9]+/i, '')
    .toLowerCase();
}

/** The letter an entry files under; digits share "#". */
export function fieldGuideLetter(title: string) {
  const first = fieldGuideSortKey(title).charAt(0).toUpperCase();
  return /[A-Z]/.test(first) ? first : '#';
}
