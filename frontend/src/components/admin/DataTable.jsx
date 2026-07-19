import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const DataTable = ({ title, columns, data, searchTerm, onEdit, onDelete }) => {
  const filteredData = data.filter((row) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return Object.values(row).some((value) => String(value).toLowerCase().includes(term));
  });

  return (
    <div className="glass-card rounded-4 p-3 p-md-4">
      {title && <h5 className="text-white mb-3">{title}</h5>}

      <div className="table-responsive">
        <table className="table table-dark table-borderless align-middle mb-0">
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="text-muted small fw-normal">{col.label}</th>
              ))}
              {(onEdit || onDelete) && <th className="text-muted small fw-normal">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row, index) => (
                <tr key={row.id || index}>
                  {columns.map((col) => (
                    <td key={col.key} className="text-white">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  {(onEdit || onDelete) && (
                    <td>
                      <div className="d-flex gap-2">
                        {onEdit && (
                          <button
                            className="btn btn-outline-info btn-sm p-1 d-flex align-items-center justify-content-center"
                            onClick={() => onEdit(row)}
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            className="btn btn-outline-danger btn-sm p-1 d-flex align-items-center justify-content-center"
                            onClick={() => onDelete(row)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + ((onEdit || onDelete) ? 1 : 0)} className="text-center text-muted py-5">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
