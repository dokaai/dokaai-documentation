export interface TableColumn<Row> {
  key: Extract<keyof Row, string>;
  header: string;
}

export interface TableProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
}
