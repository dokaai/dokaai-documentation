import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { TableProps } from './table.types';
import { tableColors } from './table.styles';

const FumadocsTable = defaultMdxComponents.table;

export function Table<Row>({ columns, rows }: TableProps<Row>) {
  return (
    <FumadocsTable className={tableColors.table}>
      <thead className={tableColors.head}>
        <tr>
          {columns.map((column) => <th key={column.key} scope="col" className={tableColors.header}>{column.header}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index} className={tableColors.row}>
            {columns.map((column) => <td key={column.key} className={tableColors.cell}>{String(row[column.key] ?? '')}</td>)}
          </tr>
        ))}
      </tbody>
    </FumadocsTable>
  );
}
