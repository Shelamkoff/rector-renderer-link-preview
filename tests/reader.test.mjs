import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createLinkPreviewRenderer } from '@shelamkoff/rector-renderer-link-preview'

test('a horizontal card keeps the title in text and both images decorative', t => {
  const { window } = new JSDOM('<main></main>', { url: 'https://reader.test/', pretendToBeVisual: true })
  const { document } = window
  const renderer = createLinkPreviewRenderer('reader', {})
  const data = {
    url: 'https://journal.test/article', title: 'Winter', template: 'horizontal',
    favicon: '/site.png', image: '/photo.png', domain: 'journal.test', description: 'December',
  }
  const parse = html => {
    const template = document.createElement('template')
    template.innerHTML = html
    return template.content
  }
  const output = renderer.render({ type: renderer.type, id: 'one', data }, parse, { ownerDocument: document })
  t.after(() => { renderer.destroy?.(output); window.close() })
  document.querySelector('main').append(output)
  const images = [...output.querySelectorAll('img')]
  assert.equal(images.length, 2)
  assert.deepEqual(images.map(img => img.getAttribute('src')).sort(), ['/photo.png', '/site.png'])
  assert.deepEqual(images.map(img => img.alt), ['', ''])
  assert.equal(output.textContent.match(/Winter/g)?.length, 1)
  assert.equal(output.href, data.url)
  assert.ok(output.textContent.includes('December'))
})
