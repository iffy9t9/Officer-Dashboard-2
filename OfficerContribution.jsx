import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, PALETTE } from '../../utils/constants';

const OfficerContribution = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const totalDays = nonVacant.reduce((sum, r) => sum + r.Duration_Days, 0) || 1;

  const contribMap = {};
  nonVacant.forEach(row => {
    contribMap[row.Officer_Name] = (contribMap[row.Officer_Name] || 0) + row.Duration_Days;
  });

  const sorted = Object.entries(contribMap)
    .sort((a, b) => a[1] - b[1]);

  const names = sorted.map(([name]) => name);
  const values = sorted.map(([, val]) => val);
  const pcts = values.map(v => Math.round((v / totalDays) * 1000) / 10);
  const colors = values.map((_, i) => PALETTE[i % PALETTE.length]);
  const textLabels = values.map((d, i) => `<b>${Math.round(d)}d (${pcts[i]}%)</b>`);

  const trace = {
    type: 'bar',
    x: pcts,
    y: names,
    orientation: 'h',
    marker: { color: colors, line: { width: 0 } },
    text: textLabels,
    textposition: 'outside',
    textfont: { color: '#000000', size: 13, weight: 'bold' },
    hovertemplate: 'Officer: %{y}<br>Contribution: %{x:.1f}%<extra></extra>',
    cliponaxis: false,
  };

  const maxVal = Math.max(...pcts, 100);

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '👤 % Contribution Time by Officer', font: { ...PLOTLY_THEME.title_font } },
    height: Math.max(300, 40 * names.length + 80),
    showlegend: false,
    margin: { l: 180, r: 100 },
    xaxis: { range: [0, maxVal * 1.3], title: '% of Total Officer-Days', ...AXIS_STYLE },
    yaxis: { ...AXIS_STYLE, gridcolor: 'rgba(0,0,0,0)' },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: `${Math.max(300, 40 * names.length + 80)}px` }}
  
      />
    </ChartContainer>
  );
};

export default OfficerContribution;
