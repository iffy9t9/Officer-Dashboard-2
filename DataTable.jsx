import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Download, Table2 } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const DataTable = ({ df }) => {
  const [expanded, setExpanded] = useState(false);

  if (!df || df.length === 0) return null;

  const displayData = df.map(row => ({
    Role: row.Role,
    Posting_Order: row.Posting_Order,
    Officer_Name: row.Officer_Name,
    Start_Date: row.Start_Date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    End_Date: row.End_Date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    Status: row.Status,
    Duration_Days: row.Duration_Days,
    Role_Percent: row.Role_Percent,
    Is_Vacant: row.Is_Vacant ? 'Yes' : 'No',
  }));

  const columns = ['Role', 'Posting_Order', 'Officer_Name', 'Start_Date', 'End_Date', 'Status', 'Duration_Days', 'Role_Percent', 'Is_Vacant'];

  const downloadCSV = () => {
    const headers = columns.join(',');
    const rows = displayData.map(row => columns.map(col => `"${row[col] || ''}"`).join(','));
    const csv = [headers, ...rows].join('
');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'processed_postings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-8">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between glass-card p-4 hover:bg-white/50 transition-all"
      >
        <div className="flex items-center gap-3">
          <Table2 className="w-5 h-5 text-blue-600" />
          <span className="font-bold text-black">🗃️ View Processed Dataset</span>
          <span className="text-xs font-semibold text-black/50 bg-black/5 px-2 py-1 rounded-lg">
            {df.length} rows
          </span>
        </div>
        {expanded ? <ChevronUp className="w-5 h-5 text-black/50" /> : <ChevronDown className="w-5 h-5 text-black/50" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <GlassCard className="mt-2 p-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-blue-500/10 border-b border-black/5">
                      {columns.map(col => (
                        <th key={col} className="px-4 py-3 text-left font-bold text-black text-xs uppercase tracking-wider">
                          {col.replace(/_/g, ' ')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {displayData.map((row, idx) => (
                      <tr 
                        key={idx} 
                        className={`border-b border-black/5 hover:bg-blue-50/30 transition-colors ${idx % 2 === 0 ? 'bg-white/20' : 'bg-transparent'}`}
                      >
                        {columns.map(col => (
                          <td key={col} className="px-4 py-2.5 font-medium text-black/80">
                            {row[col]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-black/5 flex justify-end">
                <button
                  onClick={downloadCSV}
                  className="btn-primary flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download Processed CSV
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DataTable;
