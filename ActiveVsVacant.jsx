import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, VACANT_COLOR } from '../../utils/constants';

const ActiveVsVacant = ({ df }) => {
  if (!df || df.length === 0) return null;

  const roles = [...new Set(df.map(r => r.Role))];
  const data = roles.map(role => {
    const sub = df.filter(r => r.Role === role);
    const total = sub.reduce((sum, r) => sum + r.Duration_Days, 0) || 1;
    const vac = sub.filter(r => r.Is_Vacant).reduce((sum, r) => sum + r.Duration_Days, 0);
    const act = total - vac;
    return { Role: role, Active_Pct: (act / total) * 100, Vacant_Pct: (vac / total) * 100 };
  }).sort((a, b) => b.Vacant_Pct - a.Vacant_Pct);

  const trace1 = {
    type: 'bar',
    name: 'Active',
    x: data.map(d => d.Role),
    y: data.map(d => Math.round(d.Active_Pct * 10) / 10),
    marker: { color: '#10b981' },
    text: data.map(d => `<b>${Math.round(d.Active_Pct * 10) / 10}%</b>`),
    textposition: 'inside',
    textfont: { color: 'white', size: 13 },
  };

  const trace2 = {
    type: 'bar',
    name: 'Vacant',
    x: data.map(d => d.Role),
    y: data.map(d => Math.round(d.Vacant_Pct * 10) / 10),
    marker: { color: VACANT_COLOR },
    text: data.map(d => `<b>${Math.round(d.Vacant_Pct * 10) / 10}%</b>`),
    textposition: 'inside',
    textfont: { color: 'white', size: 13 },
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '🟢 Active vs Vacant Time by Role (%)', font: { ...PLOTLY_THEME.title_font } },
    barmode: 'stack',
    height: 360,
    margin: { l: 100 },
    xaxis: { ...AXIS_STYLE },
    yaxis: { ...AXIS_STYLE },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace1, trace2]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '360px' }}
  
      />
    </ChartContainer>
  );
};

export default ActiveVsVacant;
