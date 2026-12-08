/**
 * Tessero brand tokens: the one place the app's brand colours and font names are written down.
 *
 * The full guide (usage rules, contrast ratios, where each token is used) is `docs/brand/README.md`.
 *
 * Most of the app takes its look from the theme (`app/src/tessero-theme/theme.ts`), which is built from these
 * tokens. Code that cannot reach the theme, mostly styles created at module level, imports `BrandColors` and
 * `BrandFonts` from here instead of writing a hex value or a font name inline. Do not add hex literals for brand
 * colours anywhere else.
 */

/** Colours taken from the Tessero website. */
export const BrandPalette = {
  /** Page ground on the site; the app's header, tab bar and primary buttons. */
  ink: '#1E1A16',
  /** Text and mark on ink; the app's light ground. */
  cream: '#FAF7F2',
  /** Body text on ink; dividers on cream (decorative only, 1.29:1). */
  soft: '#E2DBCE',
  /** Secondary text on ink only (fails on cream: 2.19:1). */
  muted: '#B4A897',
  /** The single accent. Never text on a light ground (2.77:1 on cream), never under light text. */
  orange: '#E07B4C',
  /** The seam between the mark's tiles; borders and quiet surfaces on light grounds. */
  seam: '#3A332C',
} as const

/** Shades derived for the light app theme. They keep the brand hue and pass WCAG AA (4.5:1) on cream and white. */
export const BrandDerived = {
  /** Orange as text or a link on cream or white (4.63:1 on cream). */
  orangeText: '#B4542A',
  /** Secondary text on cream or white (5.00:1 on cream). */
  mutedText: '#75695B',
  /** A tint behind ink text: cards, info banners, selected rows. Do not put `mutedText` on it (4.39:1). */
  tint: '#EFE8DC',
  /** A raised surface on ink (reserved for the later dark theme). */
  darkSurface: '#2B2621',
} as const

/** Status colours. The site has none; the app keeps its error red and darkens green for text. */
export const BrandStatus = {
  /** Errors, as text and as icons (4.95:1 on cream). */
  error: '#D21E30',
  /** Success as an icon or a fill (3:1 or more on cream; fails as text). */
  successIcon: '#2E8540',
  /** Success as text (4.98:1 on cream). */
  successText: '#2A7A3B',
} as const

/** Semantic names that components use. Pick the role, not the hex. */
export const BrandColors = {
  ...BrandPalette,
  ...BrandDerived,
  ...BrandStatus,
  /** Ground of most screens. */
  background: BrandPalette.cream,
  /** Cards and grouped settings on the cream ground. */
  surface: '#FFFFFF',
  /** Body text on light grounds. */
  text: BrandPalette.ink,
  /** Secondary text on light grounds. */
  textMuted: BrandDerived.mutedText,
  /** Links and inline actions on light grounds. */
  link: BrandDerived.orangeText,
  /** Primary action fill (buttons, the right-hand chat bubble). */
  primary: BrandPalette.ink,
  /** Text and icons on `primary`. */
  onPrimary: BrandPalette.cream,
  /** Hairlines and dividers on light grounds. */
  line: BrandPalette.soft,
} as const

/**
 * Font names. Each value is both the font's PostScript name (what iOS looks up) and its file name without the
 * extension (what Android looks up), so one string works on both. Android ignores `fontWeight` for a custom family,
 * so each weight is its own name: never pair these with `fontWeight`.
 */
export const BrandFonts = {
  /** IBM Plex Sans 400: body text. */
  regular: 'IBMPlexSans',
  /** IBM Plex Sans 500: labels, buttons. */
  medium: 'IBMPlexSans-Medm',
  /** IBM Plex Sans 600: titles and emphasis (the brand has no 700). */
  semiBold: 'IBMPlexSans-SmBld',
  /** Newsreader 400 (16 pt optical cut): large titles only, 24 px and up. */
  display: 'Newsreader16pt-Regular',
} as const

export type BrandColorName = keyof typeof BrandColors
export type BrandFontName = keyof typeof BrandFonts
