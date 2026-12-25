/** CSV pour Excel en français : séparateur « ; », accents (BOM), texte seul (une valeur venue d'un formulaire ne devient jamais une formule). */
export function toCsv(rows: (string | null | undefined)[][]) {
  const cell = (v: string | null | undefined) => {
    const text = (v ?? "").replace(/^(?=\s*[=+\-@\t\r])/, "'")
    return `"${text.replaceAll('"', '""')}"`
  }
  return "\uFEFF" + rows.map((r) => r.map(cell).join(";")).join("\r\n")
}
