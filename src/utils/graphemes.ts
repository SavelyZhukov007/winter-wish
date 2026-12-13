const seg: Intl.Segmenter | null =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('ru', { granularity: 'grapheme' }) : null

/** Пользовательские символы (графемы), включая составные эмодзи. */
export function graphemes(text: string): string[] {
  if (seg) return Array.from(seg.segment(text), (s) => s.segment)
  return Array.from(text)
}
export const graphemeCount = (text: string) => graphemes(text).length
export const isBlank = (text: string) => text.trim().length === 0
