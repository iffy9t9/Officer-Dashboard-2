import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, PALETTE } from '../../utils/constants';

const RoleStability = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const roles = [...new Set(nonVacant.map(r => r.Role))];

  const roleStats = roles.map(role => {
    const roleRows = nonVacant.filter(r => r.Role === role);
    const totalDays = roleRows.reduce((sum, r) => sum + r.Duration_Days, 0);
    const avgTenure = totalDays / roleRows.length;
    const stabilityPct = totalDays > 0 ? Math.round((avgTenure / totalDays) * 1000) / 10 : 0;
    return { role, avg_tenure: Math.round(avgTenure), stability_pct: stabilityPct };
  });

  const barColors = roleStats.map((_, i) => PALETTE[i % PALETTE.length]);

  const trace1 = {
    type: 'bar',
    x: roleStats.map(r => r.role),
    y: roleStats.map(r => r.avg_tenure),
    marker: { color: barColors },
    hovertemplate: 'Role: %{x}<br>Avg Tenure: %{y:.0f} days<extra></extra>',
    showlegend: false,
    text: roleStats.map(r => `<b>${r.avg_tenure}d</b>`),
    textposition: 'outside',
    textfont: { color: '#000000', size: 13 },
    xaxis: 'x',
    yaxis: 'y',
    cliponaxis: false,
  };

  const trace2 = {
    type: 'bar',
    x: roleStats.map(r => r.role),
    y: roleStats.map(r => r.stability_pct),
    marker: { color: barColors },
    hovertemplate: 'Role: %{x}<br>Stability: %{y:.1f}%<extra></extra>',
    showlegend: false,
    text: roleStats.map(r => `<b>${r.stability_pct}%</b>`),
    textposition: 'outside',
    textfont: { color: '#000000', size: 13 },
    xaxis: 'x2',
    yaxis: 'y2',
    cliponaxis: false,
  };

  const maxY1 = Math.max(...roleStats.map(r => r.avg_tenure), 100);
  const maxY2 = Math.max(...roleStats.map(r => r.stability_pct), 100);

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '🔒 Role Stability Analysis', font: { ...PLOTLY_THEME.title_font } },
    height: 380,
    margin: { t: 80 },
    grid: { rows: 1, columns: 2, pattern: 'independent' },
    xaxis: { domain: [0, 0.42], ...AXIS_STYLE },
    xaxis2: { domain: [0.55, 1], ...AXIS_STYLE },
    yaxis: { range: [0, maxY1 * 1.25], ...AXIS_STYLE },
    yaxis2: { range: [0, maxY2 * 1.25], anchor: 'x2', ...AXIS_STYLE },
    annotations: [
      { text: 'Avg Tenure per Role (days)', x: 0.21, y: 1.02, xref: 'paper', yref: 'paper', showarrow: false, font: { color: '#000000', weight: 'bold', size: 14 } },
      { text: 'Role Stability Score (%)', x: 0.78, y: 1.02, xref: 'paper', yref: 'paper', showarrow: false, font: { color: '#000000', weight: 'bold', size: 14 } },
    ],
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace1, trace2]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '380px' }}
  
      />
    </ChartContainer>
  );
};

export default RoleStability;
