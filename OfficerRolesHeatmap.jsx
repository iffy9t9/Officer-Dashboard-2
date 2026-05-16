import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE } from '../../utils/constants';

const OfficerRolesHeatmap = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const officers = [...new Set(nonVacant.map(r => r.Officer_Name))];
  const roles = [...new Set(nonVacant.map(r => r.Role))];

  const pivot = {};
  officers.forEach(off => {
    pivot[off] = {};
    roles.forEach(role => pivot[off][role] = 0);
  });

  nonVacant.forEach(row => {
    pivot[row.Officer_Name][row.Role] += row.Duration_Days;
  });

  const zValues = officers.map(off => roles.map(role => pivot[off][role]));

  const trace = {
    type: 'heatmap',
    z: zValues,
    x: roles,
    y: officers,
    colorscale: [
      [0, 'rgba(255,255,255,0.05)'],
      [0.3, '#93c5fd'],
      [0.6, '#3b82f6'],
      [1, '#1e3a8a']
    ],
    showscale: true,
    colorbar: {
      tickfont: { color: '#000000', weight: 'bold' },
      bgcolor: 'rgba(255,255,255,0.5)',
      title: { text: 'Days', font: { color: '#000000', weight: 'bold' } }
    },
    hovertemplate: 'Officer: %{y}<br>Role: %{x}<br>Days: %{z}<extra></extra>',
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '🗺️ Officer × Role Engagement Map', font: { ...PLOTLY_THEME.title_font } },
    height: Math.max(300, 38 * officers.length + 80),
    margin: { l: 150 },
    xaxis: { ...AXIS_STYLE },
    yaxis: { ...AXIS_STYLE },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: `${Math.max(300, 38 * officers.length + 80)}px` }}
  
      />
    </ChartContainer>
  );
};

export default OfficerRolesHeatmap;
