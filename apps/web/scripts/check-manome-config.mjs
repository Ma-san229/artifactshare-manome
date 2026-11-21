import { readFile } from 'node:fs/promises'

const path = new URL('../wrangler.manome.jsonc', import.meta.url)
const config = await readFile(path, 'utf8')
const forbidden = [
  'artifactshare.com',
  'artifactshare.link',
  'artifactshareusercontent.com',
  'b3bce395-ac9b-48d9-9f53-8a30e76dd505',
  '918da770-3045-43d2-ac95-6198407ab396',
]
const violations = forbidden.filter((value) => config.includes(value))
if (violations.length > 0) {
  throw new Error(`Manome config contains forbidden upstream values: ${violations.join(', ')}`)
}
if (!process.argv.includes('--allow-placeholders') && config.includes('REPLACE_AFTER_RESOURCE_CREATION')) {
  throw new Error('Manome config still contains resource placeholders; refusing deployment')
}
console.log('Manome Wrangler guard passed')
