import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createLinkPreviewRenderer } from '@shelamkoff/rector-renderer-link-preview'

test('a Notion card displays its favicon once and preserves the full navigation URL', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://example.test/', pretendToBeVisual: true })
  const { document } = window
  t.after(() => window.close())
  const renderer = createLinkPreviewRenderer('reader', {})
  const render = data => renderer.render({ type: renderer.type, id: 'one', data },
    text => document.createTextNode(text), { ownerDocument: document })
  const card = render({
    url: 'https://example.org/news?page=2#latest', template: 'notion',
    domain: 'example.org', title: 'News', description: 'Latest updates',
    favicon: '/icon.png', image: '/cover.png',
  })
  assert.equal(card.href, 'https://example.org/news?page=2#latest')
  assert.deepEqual([...card.querySelectorAll('img')].map(img => img.src), ['https://example.test/icon.png'])
  assert.match(card.textContent, /News/)
  assert.match(card.textContent, /Latest updates/)
})
