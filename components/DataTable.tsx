'use client';

interface DataTableProps {
  data: any[];
  dataset: string;
}

export default function DataTable({ data, dataset }: DataTableProps) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>No data available for this dataset.</p>
        <p className="text-sm mt-2">Data will be loaded from the backend API.</p>
      </div>
    );
  }

  // Get columns based on dataset type
  const getColumns = () => {
    switch (dataset) {
      case 'most-runs':
        return ['Player', 'Team', 'Runs', 'Matches', 'Average'];
      case 'most-wickets':
        return ['Player', 'Team', 'Wickets', 'Matches', 'Economy'];
      case 'points-table':
        return ['Team', 'Matches', 'Wins', 'Losses', 'Points'];
      case 'players-auction':
        return ['Player', 'Team', 'Role', 'Base Price', 'Final Price'];
      case 'teams':
        return ['Team', 'Coach', 'Captain', 'Players Count', 'Base Price'];
      case 'schedule':
        return ['Date', 'Home Team', 'Away Team', 'Venue', 'Time'];
      default:
        return Object.keys(data[0] || {});
    }
  };

  const columns = getColumns();

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-300">
            {columns.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-left text-sm font-semibold text-gray-700"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 20).map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {columns.map((col) => (
                <td key={`${idx}-${col}`} className="px-4 py-3 text-sm text-gray-600">
                  {row[col] || '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length > 20 && (
        <div className="p-4 text-center text-sm text-gray-500">
          Showing 20 of {data.length} records
        </div>
      )}
    </div>
  );
}
