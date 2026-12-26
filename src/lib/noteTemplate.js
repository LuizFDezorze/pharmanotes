// Padrão das notas: Faça → Como → Atenção → Por quê → Fonte, até 150 palavras.
export const NOTE_WORD_LIMIT = 150
export const REVIEW_PLACEHOLDER = '[preencher ao publicar]'
export const ARCHIVE_PREFIX = '[ARQUIVO]'

// O &nbsp; mantém o cursor fora do negrito ao digitar depois do rótulo.
export const NOTE_TEMPLATE = [
  '<p><strong>Faça:</strong>&nbsp;</p>',
  '<p><strong>Como:</strong>&nbsp;</p>',
  '<p><strong>Atenção:</strong>&nbsp;</p>',
  '<p><strong>Por quê:</strong>&nbsp;</p>',
  '<p><strong>Fonte:</strong>&nbsp;</p>',
  `<p><em>Revisada em: ${REVIEW_PLACEHOLDER}</em></p>`,
].join('')

function toText(html) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Conta as palavras do corpo da nota, sem a fonte e a data de revisão.
export function countNoteWords(html = '') {
  const text = toText(html.split(/<strong>\s*Fonte/i)[0])
  return text ? text.split(' ').length : 0
}

export function isBlankNote(html) {
  const text = toText(html ?? '')
  return !text || text === toText(NOTE_TEMPLATE)
}

// Retorna o motivo que impede a publicação, ou null se a nota pode ir ao ar.
export function publishBlocker({ title = '', content = '' }) {
  if (title.trim().startsWith(ARCHIVE_PREFIX)) {
    return `Nota arquivada. Para publicar, apague "${ARCHIVE_PREFIX}" do título.`
  }
  if (content.includes(REVIEW_PLACEHOLDER)) {
    return 'Preencha o mês e o ano em "Revisada em" antes de publicar.'
  }
  return null
}
