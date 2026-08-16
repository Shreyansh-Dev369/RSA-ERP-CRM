import React, { useState } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Inbox, Eye, Edit2, Trash2 } from 'lucide-react';
import { Button } from './Button';

export const DataTable = ({
  columns, // Array of { key, header, render?, sortable? }
  data, // Array of objects
  isLoading = false,
  emptyMessage = "No records found in mission database.",
  onRowClick,
  onEdit,
  onDelete,
  pageSize = 6
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  // Sort logic
  const sortedData = [...(data || [])].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="w-full bg-white rounded-2xl border border-ink-900/10 shadow-flat-card overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-paper-tint border-b border-ink-900/10 text-xs font-semibold text-ink-500 uppercase tracking-wider">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3.5 ${col.sortable ? 'cursor-pointer select-none hover:text-teal-700' : ''}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.header}</span>
                    {col.sortable && <ArrowUpDown className="w-3.5 h-3.5 opacity-60" />}
                  </div>
                </th>
              ))}
              {(onEdit || onDelete || onRowClick) && (
                <th className="px-4 py-3.5 text-right">Actions</th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-ink-900/5 text-sm font-inter">
            {isLoading ? (
              // Shimmer Skeleton Loader (4 rows)
              Array.from({ length: 4 }).map((_, idx) => (
                <tr key={idx} className="animate-pulse">
                  {columns.map((col, cIdx) => (
                    <td key={cIdx} className="px-4 py-4">
                      <div className="h-4 rounded shimmer-bg w-3/4" />
                    </td>
                  ))}
                  {(onEdit || onDelete || onRowClick) && (
                    <td className="px-4 py-4 text-right">
                      <div className="h-4 rounded shimmer-bg w-12 ml-auto" />
                    </td>
                  )}
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              // Empty state
              <tr>
                <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-ink-500">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-teal-500/10 text-teal-700 flex items-center justify-center">
                      <Inbox className="w-6 h-6" />
                    </div>
                    <span className="font-medium text-ink-700">{emptyMessage}</span>
                    <span className="text-xs text-ink-500">Try adjusting your filters or search terms</span>
                  </div>
                </td>
              </tr>
            ) : (
              // Data rows
              paginatedData.map((row, rIdx) => (
                <tr
                  key={row.id || rIdx}
                  className="hover:bg-paper-tint transition-colors duration-150 group cursor-pointer"
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3.5 text-ink-800">
                      {col.render ? col.render(row[col.key], row) : (
                        <span className={col.isMono ? 'font-mono font-medium text-ink-900' : ''}>
                          {row[col.key]}
                        </span>
                      )}
                    </td>
                  ))}

                  {/* Actions column - fade in on hover */}
                  {(onEdit || onDelete || onRowClick) && (
                    <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        {onRowClick && (
                          <button
                            onClick={() => onRowClick(row)}
                            className="p-1.5 rounded-lg text-ink-500 hover:text-teal-700 hover:bg-teal-50"
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="p-1.5 rounded-lg text-ink-500 hover:text-teal-700 hover:bg-teal-50"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="p-1.5 rounded-lg text-ink-500 hover:text-module-alert hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {!isLoading && data && data.length > 0 && (
        <div className="px-4 py-3 bg-paper-tint border-t border-ink-900/10 flex items-center justify-between text-xs text-ink-500 font-mono">
          <div>
            Showing <span className="text-ink-900 font-semibold">{((currentPage - 1) * pageSize) + 1}</span> to{' '}
            <span className="text-ink-900 font-semibold">{Math.min(currentPage * pageSize, data.length)}</span> of{' '}
            <span className="text-ink-900 font-semibold">{data.length}</span> records
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </Button>
            <span className="px-2 font-mono text-ink-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
