import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { JSDOM } from 'jsdom'
import { createLinkPreviewRenderer } from '@shelamkoff/rector-renderer-link-preview'

const { window } = new JSDOM()
const { document: ownerDocument } = window
after(() => window.close())

const renderer = createLinkPreviewRenderer('article', {})
const url = 'https://docs.example.org/guide'

test('a card without metadata displays its URL and domain', () => {
  const card = renderer.render({ data: { url } }, undefined, { ownerDocument })
  assert.equal(card.localName, 'a')
  assert.equal(card.href, url)
  assert.ok(card.textContent.includes(url))
  assert.equal(card.querySelector('span').textContent, 'docs.example.org')
})

test('all supported preview templates are available and unknown names use notion', () => {
  for (const template of ['horizontal', 'compact', 'large-top', 'minimal', 'twitter', 'notion', 'split', 'constructor']) {
    const card = renderer.render({ data: { url, template } }, undefined, { ownerDocument })
    const expected = template === 'constructor' ? 'notion' : template
    assert.ok(card.classList.contains('article-link-preview--' + expected))
  }
})

test('a minimal card omits the cover while a split card shows it with the title', () => {
  const data = { url, title: 'Field notes', image: 'https://example.org/cover.jpg' }
  const render = template => renderer.render({ data: { ...data, template } }, undefined, { ownerDocument })
  const minimal = render('minimal')
  assert.ok(minimal.textContent.includes('Field notes'))
  assert.equal(minimal.querySelector('img'), null)
  const split = render('split')
  const preview = split.querySelector('img')
  assert.equal(preview.src, data.image)
  assert.equal(preview.getAttribute('alt'), '')
  assert.equal(split.textContent.split(data.title).length - 1, 1)
})
