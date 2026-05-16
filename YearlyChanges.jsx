import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, VACANT_COLOR } from '../../utils/constants';

const YearlyChanges = ({ df }) => {
  if (!df || df.length === 0) return null;

  const yearlyMap = {};
  df.forEach(row => {
    const year = row.Start_Date?.getFullYear();
    if (!year) return;
    const key = `${year}-${row.Is_Vacant}`;
    yearlyMap[key] = (yearlyMap[key] || 0) + 1;
  });

  const years = [...new Set(df.map(r => r.Start_Date?.getFullYear()).filter(Boolean))].sort();
  const officerCounts = years.map(y => yearlyMap[`${y}-false`] || 0);
  const vacantCounts = years.map(y => yearlyMap[`${y}-true`] || 0);

  const trace1 = {
    type: 'bar',
    name: 'Officer Change',
    x: years,
    y: officerCounts,
    marker: { color: '#3b82f6' },
    text: officerCounts.map(v => `<b>${v}</b>`),
    textposition: 'outside',
    textfont: { color: '#000000', size: 13, weight: 'bold' },
    hovertemplate: 'Year: %{x}<br>Officer Changes: %{y}<extra></extra>',
    cliponaxis: false,
  };

  const trace2 = {
    type: 'bar',
    name: 'Vacant',
    x: years,
    y: vacantCounts,
    marker: { color: VACANT_COLOR },
    text: vacantCounts.map(v => `<b>${v}</b>`),
    textposition: 'outside',
    textfont: { color: '#000000', size: 13, weight: 'bold' },
    hovertemplate: 'Year: %{x}<br>Vacant: %{y}<extra></extra>',
    cliponaxis: false,
  };

  const maxCount = Math.max(...officerCounts, ...vacantCounts, 10);

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '📆 Posting Events by Year', font: { ...PLOTLY_THEME.title_font } },
    height: 340,
    barmode: 'group',
    xaxis: { tickvals: years, ...AXIS_STYLE },
    yaxis: { range: [0, maxCount * 1.25], title: 'Number of Postings', ...AXIS_STYLE },
    legend: { title: { text: '' } },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace1, trace2]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '340px' }}
  
      />
    </ChartContainer>
  );
};

export default YearlyChanges;
