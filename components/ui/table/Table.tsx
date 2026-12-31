import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { TableProps } from './table.types';
import { tableColors } from './table.styles';
import type { ReactNode } from 'react';

const FumadocsTable = defaultMdxComponents.table;

export function Table<Row>({ columns, rows, rowKey }: TableProps<Row>) {
  return (
    <FumadocsTable className={tableColors.table}>
      <thead className={tableColors.head}>
        <tr>
          {columns.map((column) => <th key={column.key} scope="col" className={tableColors.header}>{column.header}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={rowKey ? rowKey(row) : index} className={tableColors.row}>
            {columns.map((column) => {
              // Columns with non-renderable values require a render function.
              const content = column.render ? column.render(row) : row[column.key] as ReactNode;
              return (
                <td key={column.key} className={tableColors.cell}>
                  {typeof content === 'boolean' ? String(content) : content}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </FumadocsTable>
  );
}
