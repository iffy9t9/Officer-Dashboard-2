import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE } from '../../utils/constants';

const HeatmapActivity = ({ df }) => {
  if (!df || df.length === 0) return null;

  const allYears = [];
  const startYear = Math.min(...df.map(r => r.Start_Date?.getFullYear()).filter(Boolean));
  const endYear = Math.max(...df.map(r => r.End_Date?.getFullYear()).filter(Boolean));
  for (let y = startYear; y <= endYear; y++) allYears.push(y);

  const roles = [...new Set(df.map(r => r.Role))];
  const matrix = {};
  roles.forEach(role => {
    matrix[role] = {};
    allYears.forEach(year => matrix[role][year] = 0);
  });

  df.filter(r => !r.Is_Vacant).forEach(row => {
    allYears.forEach(year => {
      const yrStart = new Date(year, 0, 1);
      const yrEnd = new Date(year, 11, 31, 23, 59, 59);
      const overlapStart = row.Start_Date > yrStart ? row.Start_Date : yrStart;
      const overlapEnd = row.End_Date < yrEnd ? row.End_Date : yrEnd;
      const overlap = Math.max(0, Math.round((overlapEnd - overlapStart) / (1000 * 60 * 60 * 24)));
      if (overlap > 0) matrix[row.Role][year] += overlap;
    });
  });

  const zValues = roles.map(role => allYears.map(year => matrix[role][year]));

  const trace = {
    type: 'heatmap',
    z: zValues,
    x: allYears,
    y: roles,
    colorscale: [
      [0, 'rgba(255,255,255,0.05)'],
      [0.3, '#93c5fd'],
      [0.6, '#3b82f6'],
      [1, '#1e3a8a']
    ],
    text: zValues,
    hovertemplate: 'Role: %{y}<br>Year: %{x}<br>Active Days: %{z}<extra></extra>',
    showscale: true,
    colorbar: {
      tickfont: { color: '#000000', weight: 'bold' },
      title: { text: 'Active Days', font: { color: '#000000', weight: 'bold' }, side: 'right' },
      bgcolor: 'rgba(255,255,255,0.5)'
    }
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '🌡️ Role Activity Heatmap (Days)', font: { ...PLOTLY_THEME.title_font } },
    height: 360,
    margin: { l: 180 },
    xaxis: { tickvals: allYears, ...AXIS_STYLE },
    yaxis: { categoryorder: 'array', categoryarray: roles.slice().reverse(), ...AXIS_STYLE },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '360px' }}
  
      />
    </ChartContainer>
  );
};

export default HeatmapActivity;
