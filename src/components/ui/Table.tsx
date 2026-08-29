import "./Table.css";

type TableProps = {
  columns: string[];
  data: Record<string, any>[];
  striped?: boolean;
};

function Table({
  columns,
  data,
  striped = false,
}: TableProps) {
  return (
    <table className={`table ${striped ? "table-striped" : ""}`}>

      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column}>{column}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {Object.values(row).map((value, index) => (
              <td key={index}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default Table;