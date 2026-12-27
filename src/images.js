// Maps every image in assets/img to its built URL, so that components can look
// images up by a path that is only known at runtime.
const urls = import.meta.glob('./assets/img/**/*.webp', { eager: true, query: '?url', import: 'default' })

export function image(path) {
  return urls[`./assets/img/${path}`]
}
