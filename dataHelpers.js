// ─────────────────────────────────────────────
// DATA LOADING & PROCESSING (Exact Logic from Streamlit)
// DO NOT MODIFY CALCULATIONS
// ─────────────────────────────────────────────

export function parseDate(dateStr) {
  if (!dateStr || dateStr === 'NaT' || dateStr === 'null' || dateStr === 'None') return null;
  if (dateStr instanceof Date) return isNaN(dateStr.getTime()) ? null : dateStr;

  const str = String(dateStr).trim();
  if (!str) return null;

  // Try standard ISO parsing
  let d = new Date(str);

  if (isNaN(d.getTime())) {
    // Try DD/MM/YYYY or DD-MM-YYYY (dayfirst=True equivalent)
    const parts = str.split(/[\/\-\.]/);
    if (parts.length === 3) {
      // dayfirst=True: DD/MM/YYYY
      const day = parts[0].padStart(2, '0');
      const month = parts[1].padStart(2, '0');
      const year = parts[2];
      d = new Date(`${year}-${month}-${day}T00:00:00`);

      if (isNaN(d.getTime())) {
        // Fallback: MM/DD/YYYY
        d = new Date(`${year}-${day}-${month}T00:00:00`);
      }
    }
  }

  return isNaN(d.getTime()) ? null : d;
}

export function processData(rawData) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Clean column names (replace spaces with underscores)
  const df = rawData.map(row => {
    const newRow = {};
    Object.keys(row).forEach(key => {
      const cleanKey = key.trim().replace(/ /g, '_');
      newRow[cleanKey] = row[key];
    });
    return newRow;
  }).filter(row => row.Role); // Remove rows without Role

  // Preserve original role order (first appearance)
  const originalRoles = [];
  df.forEach(row => {
    if (row.Role && !originalRoles.includes(row.Role)) {
      originalRoles.push(row.Role);
    }
  });

  // Parse dates and compute fields
  df.forEach(row => {
    row.Start_Date = parseDate(row.Start_Date);
    row.End_Date = parseDate(row.End_Date);

    // Fill End_Date with today if null
    if (!row.End_Date) {
      row.End_Date = new Date(today);
    }

    // Status logic
    if (!row.Status) {
      const endDate = new Date(row.End_Date);
      endDate.setHours(0, 0, 0, 0);
      const todayCopy = new Date(today);
      todayCopy.setHours(0, 0, 0, 0);
      row.Status = endDate >= todayCopy ? "Ongoing" : "Completed";
    }

    // Duration calculations (exact)
    const diffMs = row.End_Date - row.Start_Date;
    row.Duration_Days = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
    row.Duration_Months = Math.round((row.Duration_Days / 30.44) * 10) / 10;
    row.Duration_Years = Math.round((row.Duration_Days / 365.25) * 100) / 100;

    // Vacant detection (exact)
    const name = String(row.Officer_Name || '').trim().toLowerCase();
    row.Is_Vacant = name === 'vacant';

    // Year extraction
    row.Start_Year = row.Start_Date ? row.Start_Date.getFullYear() : null;
    row.End_Year = row.End_Date ? row.End_Date.getFullYear() : null;
  });

  // Sort by Role (preserve original order), then Start_Date
  df.sort((a, b) => {
    const roleIdxA = originalRoles.indexOf(a.Role);
    const roleIdxB = originalRoles.indexOf(b.Role);
    if (roleIdxA !== roleIdxB) return roleIdxA - roleIdxB;
    if (!a.Start_Date || !b.Start_Date) return 0;
    return a.Start_Date - b.Start_Date;
  });

  // Posting_Order (cumcount + 1)
  const roleCounts = {};
  df.forEach(row => {
    roleCounts[row.Role] = (roleCounts[row.Role] || 0) + 1;
    row.Posting_Order = roleCounts[row.Role];
  });

  // Role spans (groupby Role agg)
  const roleSpans = {};
  originalRoles.forEach(role => {
    const roleRows = df.filter(r => r.Role === role);
    const starts = roleRows.map(r => r.Start_Date).filter(Boolean);
    const ends = roleRows.map(r => r.End_Date).filter(Boolean);

    const roleStart = starts.length 
      ? new Date(Math.min(...starts.map(d => d.getTime()))) 
      : null;
    const roleEnd = ends.length 
      ? new Date(Math.max(...ends.map(d => d.getTime()))) 
      : null;

    let totalDays = 1;
    if (roleStart && roleEnd) {
      totalDays = Math.max(1, Math.round((roleEnd - roleStart) / (1000 * 60 * 60 * 24)));
    }
    roleSpans[role] = { Role_Start: roleStart, Role_End: roleEnd, Role_Total_Days: totalDays };
  });

  // Role_Percent
  df.forEach(row => {
    const span = roleSpans[row.Role];
    if (span) {
      row.Role_Total_Days = span.Role_Total_Days;
      row.Role_Percent = span.Role_Total_Days > 0 
        ? Math.round((row.Duration_Days / span.Role_Total_Days) * 1000) / 10 
        : 0;
    }
  });

  return df;
}

export function computeKPIs(df) {
  const starts = df.map(r => r.Start_Date).filter(Boolean);
  const ends = df.map(r => r.End_Date).filter(Boolean);
  const projectStart = starts.length 
    ? new Date(Math.min(...starts.map(d => d.getTime()))) 
    : null;
  const projectEnd = ends.length 
    ? new Date(Math.max(...ends.map(d => d.getTime()))) 
    : null;
  const totalDays = projectStart && projectEnd 
    ? Math.max(1, Math.round((projectEnd - projectStart) / (1000 * 60 * 60 * 24)))
    : 1;
  return { 
    project_span_days: totalDays, 
    project_start: projectStart, 
    project_end: projectEnd,
    total_officers: new Set(df.filter(r => !r.Is_Vacant).map(r => r.Officer_Name)).size,
    total_roles: new Set(df.map(r => r.Role)).size,
    vacant_periods: df.filter(r => r.Is_Vacant).length,
    ongoing_count: df.filter(r => r.Status === 'Ongoing').length,
  };
}

export function filterData(df, selectedRoles, yearRange, showVacant) {
  let filtered = df.filter(row => selectedRoles.includes(row.Role));
  filtered = filtered.filter(row => {
    if (!row.Start_Year) return false;
    return row.Start_Year >= yearRange[0] && row.Start_Year <= yearRange[1];
  });
  if (!showVacant) {
    filtered = filtered.filter(row => !row.Is_Vacant);
  }
  return filtered;
}
