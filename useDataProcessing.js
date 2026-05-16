import { useState, useCallback, useMemo } from 'react';
import { processData, computeKPIs, filterData } from '../utils/dataHelpers';

export function useDataProcessing() {
  const [rawData, setRawData] = useState(null);
  const [fileName, setFileName] = useState('');

  // Filters
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [yearRange, setYearRange] = useState([2000, 2030]);
  const [showVacant, setShowVacant] = useState(true);

  const processedData = useMemo(() => {
    if (!rawData || rawData.length === 0) return [];
    return processData(rawData);
  }, [rawData]);

  const filteredData = useMemo(() => {
    if (processedData.length === 0) return [];
    return filterData(processedData, selectedRoles, yearRange, showVacant);
  }, [processedData, selectedRoles, yearRange, showVacant]);

  const kpis = useMemo(() => {
    if (filteredData.length === 0) return null;
    return computeKPIs(filteredData);
  }, [filteredData]);

  const allRoles = useMemo(() => {
    if (processedData.length === 0) return [];
    const roles = [];
    processedData.forEach(row => {
      if (row.Role && !roles.includes(row.Role)) roles.push(row.Role);
    });
    return roles;
  }, [processedData]);

  const allYears = useMemo(() => {
    if (processedData.length === 0) return [2000, 2030];
    const years = processedData.map(r => r.Start_Year).filter(Boolean);
    if (years.length === 0) return [2000, 2030];
    const min = Math.min(...years);
    const max = Math.max(...years);
    return [min, max];
  }, [processedData]);

  const loadData = useCallback((data, name) => {
    setRawData(data);
    setFileName(name);
    // Initialize filters
    const roles = [];
    data.forEach(row => {
      const role = row.Role || row['Role'];
      if (role && !roles.includes(role)) roles.push(role);
    });
    setSelectedRoles(roles);

    const years = data.map(r => {
      const sd = r.Start_Date || r['Start Date'] || r['Start_Date'];
      if (!sd) return null;
      const d = new Date(sd);
      return isNaN(d.getTime()) ? null : d.getFullYear();
    }).filter(Boolean);

    if (years.length > 0) {
      setYearRange([Math.min(...years), Math.max(...years)]);
    }
  }, []);

  return {
    rawData,
    fileName,
    processedData,
    filteredData,
    kpis,
    allRoles,
    allYears,
    selectedRoles,
    setSelectedRoles,
    yearRange,
    setYearRange,
    showVacant,
    setShowVacant,
    loadData,
  };
}
