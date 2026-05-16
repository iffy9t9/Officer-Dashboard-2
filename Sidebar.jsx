import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Filter, ChevronDown, ChevronUp, 
  Check, Eye, EyeOff, FileSpreadsheet, BarChart3
} from 'lucide-react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

const Sidebar = ({ 
  fileName,
  allRoles,
  allYears,
  selectedRoles,
  setSelectedRoles,
  yearRange,
  setYearRange,
  showVacant,
  setShowVacant,
  loadData,
  hasData
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const name = file.name;

    if (name.endsWith('.csv')) {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          loadData(results.data, name);
        }
      });
    } else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        loadData(jsonData, name);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const toggleRole = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  const selectAllRoles = () => setSelectedRoles([...allRoles]);
  const clearAllRoles = () => setSelectedRoles([]);

  return (
    <aside className="glass-sidebar w-80 min-h-screen flex flex-col p-6 gap-6 overflow-y-auto">
      {/* Logo */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 mb-2"
      >
        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <BarChart3 className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h2 className="font-bold text-black text-lg leading-tight">Officer Analytics</h2>
          <p className="text-xs text-black/50 font-medium">Intelligence Dashboard</p>
        </div>
      </motion.div>

      <div className="h-px bg-black/10" />

      {/* Upload */}
      <div>
        <h3 className="text-sm font-bold text-black mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4" />
          Upload Dataset
        </h3>

        <div
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`upload-zone ${isDragging ? 'bg-blue-50/60 border-blue-400/50 scale-[1.02]' : ''}`}
        >
          <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 text-black/40" />
          <p className="font-bold text-black mb-1">Drop your dataset here</p>
          <p className="text-sm text-black/60 font-medium">or click to browse</p>
          <p className="text-xs text-black/40 mt-2">CSV, XLSX, XLS</p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={(e) => handleFile(e.target.files[0])}
            className="hidden"
          />
        </div>

        {fileName && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mt-3 px-3 py-2 bg-blue-500/10 rounded-xl border border-blue-500/20"
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-black truncate">{fileName}</span>
          </motion.div>
        )}
      </div>

      <div className="h-px bg-black/10" />

      {/* Filters */}
      <div>
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="w-full flex items-center justify-between text-sm font-bold text-black mb-3"
        >
          <span className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </span>
          {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {filtersOpen && hasData && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4 overflow-hidden"
            >
              {/* Role Filter */}
              <div>
                <label className="text-xs font-bold text-black/70 mb-2 block">Filter by Role</label>
                <div className="relative">
                  <button
                    onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                    className="filter-select w-full flex items-center justify-between"
                  >
                    <span>{selectedRoles.length} selected</span>
                    <ChevronDown className="w-4 h-4 text-black/40" />
                  </button>

                  <AnimatePresence>
                    {roleDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute z-50 w-full mt-1 bg-white/80 backdrop-blur-xl border border-white/60 rounded-xl shadow-lg max-h-48 overflow-y-auto"
                      >
                        <div className="p-2 flex gap-2 border-b border-black/5">
                          <button onClick={selectAllRoles} className="text-xs font-bold text-blue-600 hover:underline">All</button>
                          <button onClick={clearAllRoles} className="text-xs font-bold text-red-500 hover:underline">None</button>
                        </div>
                        {allRoles.map(role => (
                          <div
                            key={role}
                            onClick={() => toggleRole(role)}
                            className="flex items-center gap-2 px-3 py-2 hover:bg-blue-50/50 cursor-pointer transition-colors"
                          >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${selectedRoles.includes(role) ? 'bg-blue-500 border-blue-500' : 'border-black/20'}`}>
                              {selectedRoles.includes(role) && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <span className="text-sm font-medium text-black">{role}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Year Range */}
              <div>
                <label className="text-xs font-bold text-black/70 mb-2 block">
                  Start Year: {yearRange[0]} - {yearRange[1]}
                </label>
                <div className="px-1">
                  <input
                    type="range"
                    min={allYears[0]}
                    max={allYears[1]}
                    value={yearRange[0]}
                    onChange={(e) => setYearRange([parseInt(e.target.value), yearRange[1]])}
                    className="w-full mb-2 accent-blue-500"
                  />
                  <input
                    type="range"
                    min={allYears[0]}
                    max={allYears[1]}
                    value={yearRange[1]}
                    onChange={(e) => setYearRange([yearRange[0], parseInt(e.target.value)])}
                    className="w-full accent-blue-500"
                  />
                </div>
              </div>

              {/* Vacant Toggle */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-black/70 flex items-center gap-2">
                  {showVacant ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  Include Vacant Periods
                </label>
                <button
                  onClick={() => setShowVacant(!showVacant)}
                  className={`toggle-switch ${showVacant ? 'bg-blue-500' : 'bg-black/20'}`}
                >
                  <span className={`toggle-knob ${showVacant ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-auto">
        <div className="h-px bg-black/10 mb-4" />
        <p className="text-[11px] text-black/40 text-center font-medium">
          Officer Posting Analytics
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
