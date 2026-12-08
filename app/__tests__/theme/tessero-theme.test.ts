import { BrandColors, BrandFonts } from '@bifold/core'

import { themes } from '@/theme'
import { TesseroTheme, fontFor, remapColor } from '@/tessero-theme/theme'

/** WCAG 2.x relative luminance of a #RRGGBB colour. */
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const collectStrings = (value: unknown, out: string[] = []): string[] => {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectStrings(v, out))
  return out
}

describe('Tessero theme', () => {
  it('is the app theme', () => {
    expect(themes[0]).toBe(TesseroTheme)
    expect(TesseroTheme.themeName).toBe('tessero')
  })

  it('keeps no Keyring brand colour', () => {
    const keyring =
      /#(622C62|A349A4|4D7A8B|09465B|2E4953|6E121D|2B6073|F0E6F0|3399FF|010B13)\b|rgba?\(\s*98,\s*44,\s*98/i
    const hits = collectStrings(TesseroTheme).filter((s) => keyring.test(s))
    expect(hits).toEqual([])
  })

  it('uses only the bundled brand fonts', () => {
    const families = new Set<string>()
    const walk = (v: unknown) => {
      if (Array.isArray(v)) v.forEach(walk)
      else if (v && typeof v === 'object') {
        const o = v as Record<string, unknown>
        if (typeof o.fontFamily === 'string') families.add(o.fontFamily)
        Object.values(o).forEach(walk)
      }
    }
    walk(TesseroTheme)
    const brand: string[] = Object.values(BrandFonts)
    expect([...families].filter((f) => !brand.includes(f))).toEqual([])
    expect(families.has(BrandFonts.regular)).toBe(true)
    expect(families.has(BrandFonts.display)).toBe(true)
  })

  it('sets the palette from the brand tokens', () => {
    const { brand, grayscale, semantic } = TesseroTheme.ColorPalette
    expect(brand.primary).toBe(BrandColors.ink)
    expect(brand.primaryBackground).toBe(BrandColors.cream)
    expect(brand.link).toBe(BrandColors.orangeText)
    expect(grayscale.mediumGrey).toBe(BrandColors.mutedText)
    expect(semantic.focus).toBe(BrandColors.orangeText)
    expect(TesseroTheme.GradientTheme?.headerGradient.colors).toEqual([BrandColors.ink, BrandColors.ink])
  })

  // The text/background pairs the guide declares (docs/brand/README.md, "Contrast").
  it.each([
    ['ink on cream', BrandColors.ink, BrandColors.cream, 4.5],
    ['ink on white', BrandColors.ink, '#FFFFFF', 4.5],
    ['ink on tint', BrandColors.ink, BrandColors.tint, 4.5],
    ['cream on ink', BrandColors.cream, BrandColors.ink, 4.5],
    ['muted on ink', BrandColors.muted, BrandColors.ink, 4.5],
    ['orange on ink', BrandColors.orange, BrandColors.ink, 4.5],
    ['link on cream', BrandColors.orangeText, BrandColors.cream, 4.5],
    ['link on white', BrandColors.orangeText, '#FFFFFF', 4.5],
    ['muted text on cream', BrandColors.mutedText, BrandColors.cream, 4.5],
    ['muted text on white', BrandColors.mutedText, '#FFFFFF', 4.5],
    ['error on cream', BrandColors.error, BrandColors.cream, 4.5],
    ['success text on cream', BrandColors.successText, BrandColors.cream, 4.5],
    ['success icon on cream', BrandColors.successIcon, BrandColors.cream, 3],
    ['focus ring on cream', BrandColors.orangeText, BrandColors.cream, 3],
  ])('%s passes (>= %s)', (_name, fg, bg, min) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min)
  })

  it('pairs that the guide forbids really fail', () => {
    expect(contrast(BrandColors.orange, BrandColors.cream)).toBeLessThan(3)
    expect(contrast(BrandColors.muted, BrandColors.cream)).toBeLessThan(3)
    expect(contrast(BrandColors.cream, BrandColors.orange)).toBeLessThan(3)
  })

  it('palette text pairs used by the theme pass AA', () => {
    const p = TesseroTheme.ColorPalette
    expect(contrast(p.brand.text, p.brand.primaryBackground)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(p.brand.buttonText, p.brand.primary)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(p.brand.headerText, BrandColors.ink)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(p.brand.link, p.brand.primaryBackground)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(p.notification.infoText, p.notification.info)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(p.brand.tabBarInactive, BrandColors.ink)).toBeGreaterThanOrEqual(4.5)
    const chat = TesseroTheme.ChatTheme as unknown as Record<string, { color?: string; backgroundColor?: string }>
    for (const side of ['Left', 'Right']) {
      const bubble = chat[`${side.toLowerCase()}Bubble`].backgroundColor as string
      expect(contrast(chat[`timeStyle${side}`].color as string, bubble)).toBeGreaterThanOrEqual(4.5)
      expect(contrast(chat[`${side.toLowerCase()}Text`].color as string, bubble)).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('remapColor', () => {
  it('maps hex case-insensitively and keeps rgba alpha', () => {
    expect(remapColor('#622c62')).toBe(BrandColors.ink)
    expect(remapColor('rgba(98, 44, 98, 0.35)')).toBe('rgba(30, 26, 22, 0.35)')
    expect(remapColor('#D21E30')).toBe('#D21E30')
    expect(remapColor('center')).toBe('center')
  })
})

describe('fontFor', () => {
  it('picks the Plex face from family and weight', () => {
    expect(fontFor({ fontFamily: 'SourceSans3-Regular', fontWeight: 'bold' })).toBe(BrandFonts.semiBold)
    expect(fontFor({ fontFamily: 'SourceSans3-Bold' })).toBe(BrandFonts.semiBold)
    expect(fontFor({ fontWeight: '500' })).toBe(BrandFonts.medium)
    expect(fontFor({ fontFamily: 'SourceSans3-Regular', fontWeight: 'normal' })).toBe(BrandFonts.regular)
  })
})
