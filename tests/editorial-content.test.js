const test = require('node:test');
const assert = require('node:assert/strict');
const { markdownToHtml } = require('../lib/content/markdown');
const { loadArticle } = require('../lib/content/loader');

test('editorial: Markdown table renders semantic cells, alignment and inline markup', () => {
  const html = markdownToHtml('| Caso | Clics |\n| --- | ---: |\n| **A** | 100 |\n| B | 20 |\n\nPárrafo posterior');
  assert.match(html, /<table class="editorial-table"><thead><tr>/);
  assert.match(html, /<th scope="col" class="align-right">Clics<\/th>/);
  assert.match(html, /<td class="align-left"><strong>A<\/strong><\/td>/);
  assert.match(html, /<td class="align-right">100<\/td>/);
  assert.match(html, /<\/tbody><\/table>\n<p>Párrafo posterior<\/p>/);
});
test('editorial: pipe inside inline code or escaped pipe does not split a cell', () => {
  const html = markdownToHtml('| Caso | Valor |\n| --- | --- |\n| a\\|b | \x60x|y\x60 |');
  assert.match(html, /<td class="align-left">a\|b<\/td>/);
  assert.match(html, /<td class="align-left"><code>x\|y<\/code><\/td>/);
});
test('editorial: malformed or fenced table is not interpreted', () => {
  const malformed = markdownToHtml('| A | B |\n| --- |');
  assert.doesNotMatch(malformed, /<table/);
  const code = markdownToHtml('\x60\x60\x60text\n| A | B |\n| --- | --- |\n\x60\x60\x60');
  assert.doesNotMatch(code, /<table/);
});
test('editorial: HTML tables and ordinary quotes still work', () => {
  const html = markdownToHtml('<table>\n<tr><td>A</td></tr>\n</table>\n\n> Una cita');
  assert.match(html, /<table>\n<tr><td>A<\/td><\/tr>\n<\/table>/);
  assert.match(html, /<blockquote><p>Una cita<\/p><\/blockquote>/);
});
test('editorial: explicit callouts preserve rich content and stop before the next paragraph', () => {
  const html = markdownToHtml('> [!WARNING]\n> **Cuidado**\n>\n> - Revisa los datos\n\nFuera');
  assert.match(html, /editorial-callout--warning/);
  assert.match(html, /<strong>Cuidado<\/strong>/);
  assert.match(html, /<li>Revisa los datos<\/li>/);
  assert.match(html, /<\/aside>\n<p>Fuera<\/p>/);
});
test('editorial: prompt fences preserve literal characters and figures have captions', () => {
  const html = markdownToHtml('\x60\x60\x60prompt\nA < B & C\n\x60\x60\x60\n\n![Gráfica](/img/grafica.svg)\n\n*Figura 1. Ejemplo.*');
  assert.match(html, /<pre class="editorial-prompt"><code class="editorial-prompt-code">/);
  assert.match(html, /A &lt; B &amp; C/);
  assert.match(html, /<figure class="editorial-figure"><img src="\/img\/grafica.svg" alt="Gráfica"><figcaption>Figura 1\. Ejemplo\.<\/figcaption><\/figure>/);
});
test('editorial: published tutorials contain tables, callouts, prompts and figures', () => {
  const seo = loadArticle('mi-web-pierde-trafico-organico').bodyHtml;
  const ia = loadArticle('desarrollar-aplicaciones-con-ia-sin-perder-control').bodyHtml;
  assert.equal((seo.match(/class="editorial-prompt"/g) || []).length, 3);
  assert.equal((seo.match(/class="editorial-figure"/g) || []).length, 2);
  assert.equal((seo.match(/class="editorial-callout /g) || []).length, 3);
  assert.equal((ia.match(/class="editorial-prompt"/g) || []).length, 8);
  assert.match(seo, /<table>/);
  assert.match(ia, /<table>/);
});
