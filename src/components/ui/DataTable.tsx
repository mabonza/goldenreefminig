interface DataTableProps {
  caption?: string;
  columns: string[];
  rows: string[][];
  totalRow?: string[];
}

export default function DataTable({ caption, columns, rows, totalRow }: DataTableProps) {
  return (
    <div className="rpt-table-wrap">
      <table className="rpt-table">
        {caption && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
        {totalRow && (
          <tfoot>
            <tr>
              {totalRow.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
