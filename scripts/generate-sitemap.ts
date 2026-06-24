import { writeFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'

const BASE_URL = 'https://math-for-se.vercel.app'
const CONTENT_DIR = 'src/content'

function findMdxFiles(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...findMdxFiles(fullPath))
    } else if (entry.name.endsWith('.mdx')) {
      files.push(fullPath)
    }
  }
  return files
}

const routes = new Set(['/', '/progress'])

for (const file of findMdxFiles(CONTENT_DIR)) {
  const rel = relative(CONTENT_DIR, file).replace(/\.mdx$/, '')
  const parts = rel.split('/')
  const topic = parts[0]
  const slug = parts.slice(1).join('/')
  routes.add(`/${topic}`)
  routes.add(`/${topic}/${slug}`)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...routes].map(r => `  <url><loc>${BASE_URL}${r}</loc></url>`).join('\n')}
</urlset>`

writeFileSync('public/sitemap.xml', sitemap)
console.log(`Sitemap: ${routes.size} URLs`)
