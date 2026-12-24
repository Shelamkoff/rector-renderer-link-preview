import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createLinkPreviewRenderer } from '@shelamkoff/rector-renderer-link-preview'

test('a horizontal card distinguishes the decorative favicon from the named preview', t => {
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
  assert.equal(images.find(img => img.alt === '').getAttribute('src'), '/site.png')
  assert.equal(images.find(img => img.alt === 'Winter').getAttribute('src'), '/photo.png')
  assert.equal(output.href, data.url)
  assert.ok(output.textContent.includes('December'))
})
