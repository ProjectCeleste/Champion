import words from './highlight.json'

const patterns = words.map(word => new RegExp('(^|\\(|\\s)(' + word + ')(?=\\s|\\.|,|\\)|$)', 'g'))

// Wraps game terms in a highlighting <span>
export function highlight(text) {
  return patterns.reduce(
    (str, pattern) => str.replace(pattern, '$1<span class="text-highlight">$2</span>'),
    text || ''
  )
}
