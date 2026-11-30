import type { Key, ReactNode } from 'react';

export type TableColumn<Row> = {
  [Field in Extract<keyof Row, string>]: {
    key: Field;
    header: ReactNode;
  } & (Row[Field] extends ReactNode
    ? { render?: (row: Row) => ReactNode }
    : { render: (row: Row) => ReactNode });
}[Extract<keyof Row, string>];

export interface TableProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  rowKey?: (row: Row) => Key;
}
