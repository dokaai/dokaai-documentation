import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { Table } from './index';
import Link from 'next/link';
import { Children, isValidElement, type ReactNode } from 'react';
import type { TableColumn } from './index';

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

test('key-based cells preserve links, inline code, emphasis, and status elements', () => {
  const html = renderToStaticMarkup(<Table
    columns={[{ key: 'content', header: <code>Content</code> }]}
    rows={[
      { content: <Link href="/quickstart">Quickstart</Link> },
      { content: <code>customerId</code> },
      { content: <strong>Required</strong> },
      { content: <span role="status">Enabled</span> },
    ]}
  />);
  assert.match(html, /<a href="\/quickstart">Quickstart<\/a>/);
  assert.match(html, /<code>customerId<\/code>/);
  assert.match(html, /<strong>Required<\/strong>/);
  assert.match(html, /<span role="status">Enabled<\/span>/);
  assert.doesNotMatch(html, /\[object Object\]/);
});

test('renderers format object values and receive the entire row', () => {
  const html = renderToStaticMarkup(<Table
    columns={[
      { key: 'details', header: 'Details', render: (row) => <Link href={row.url}>{row.details.name}</Link> },
      { key: 'count', header: 'Count', render: (row) => row.count },
      { key: 'enabled', header: 'Enabled', render: (row) => row.enabled },
    ]}
    rows={[{ details: { name: 'Overview' }, url: '/', count: 0, enabled: false }]}
  />);
  assert.match(html, /<a href="\/">Overview<\/a>/);
  assert.match(html, />0<\/td>/);
  assert.match(html, />false<\/td>/);
});

test('rowKey preserves row identity across insertion and reordering', () => {
  const columns: TableColumn<{ id: string; name: string }>[] = [{ key: 'name', header: 'Name' }];
  function keys(rows: { id: string; name: string }[]) {
    const table = Table({ columns, rows, rowKey: (row) => row.id });
    const body = Children.toArray(table.props.children).find((child) => isValidElement(child) && child.type === 'tbody');
    assert.ok(isValidElement<{ children: ReactNode }>(body));
    return Children.toArray(body.props.children).map((row) => {
      assert.ok(isValidElement(row));
      return row.key;
    });
  }

  const email = { id: 'email', name: 'Email' };
  const sms = { id: 'sms', name: 'SMS' };
  const push = { id: 'push', name: 'Push' };
  const original = keys([email, sms]);
  const inserted = keys([sms, push, email]);
  assert.deepEqual([inserted[2], inserted[0]], original);
  assert.notEqual(inserted[1], original[0]);
  assert.notEqual(inserted[1], original[1]);
});
