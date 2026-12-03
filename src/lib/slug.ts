/** Lê o nome da empresa de ?cliente=slug e formata em Title Case. */
export function companyFromSlug(): string {
  const raw = new URLSearchParams(location.search).get('cliente')?.trim()
  if (!raw) return ''

  return raw
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)
    .trim()
    .split(' ')
    .map((word) => (word ? word[0].toLocaleUpperCase('pt-BR') + word.slice(1).toLocaleLowerCase('pt-BR') : word))
    .join(' ')
}
