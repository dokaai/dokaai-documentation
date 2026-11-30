import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Table } from './index';

test('columns determine header and cell order using the default table renderer', () => {
  const html = renderToStaticMarkup(<Table
    columns={[{ key: 'value', header: 'Value' }, { key: 'name', header: 'Name' }]}
    rows={[{ name: 'Email', value: 100 }]}
  />);
  assert.match(html, /<th[^>]*scope="col"[^>]*>Value<\/th>/);
  assert.ok(html.indexOf('>100</td>') < html.indexOf('>Email</td>'));
  assert.doesNotMatch(html, /<caption|style=/);
});

test('cells escape text and preserve zero and false without adding empty-state content', () => {
  const html = renderToStaticMarkup(<Table
    columns={[{ key: 'value', header: 'Value' }]}
    rows={[{ value: false }, { value: 0 }, { value: null }, { value: '<script>hello</script>' }]}
  />);
  assert.match(html, />false<\/td>/);
  assert.match(html, />0<\/td>/);
  assert.match(html, /<td[^>]*><\/td>/);
  assert.match(html, /&lt;script&gt;/);
  const empty = renderToStaticMarkup(<Table<{ value: string }> columns={[{ key: 'value', header: 'Value' }]} rows={[]} />);
  assert.match(empty, /<tbody><\/tbody>/);
});
