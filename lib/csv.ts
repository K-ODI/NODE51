/** CSV pour Excel en français : séparateur « ; », accents (BOM), texte seul (une valeur venue d'un formulaire ne devient jamais une formule). */
export function toCsv(rows: (string | null | undefined)[][]) {
  const cell = (v: string | null | undefined) => {
    // Aussi après « , ; » et les retours à la ligne : un tableur réglé sur un autre séparateur peut y couper la cellule.
    const text = (v ?? "").replace(/((?:^|[,;\t\r\n])[\s"']*)(?=[=+\-@＝＋－＠])/g, "$1'").replace(/^(?=[\t\r])/, "'")
    return `"${text.replaceAll('"', '""')}"`
  }
  return "\uFEFF" + rows.map((r) => r.map(cell).join(";")).join("\r\n")
}
