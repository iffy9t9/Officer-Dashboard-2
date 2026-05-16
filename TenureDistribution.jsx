import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, PALETTE } from '../../utils/constants';
import { hexToRgba } from '../../utils/constants';

const TenureDistribution = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const roles = [...new Set(nonVacant.map(r => r.Role))];

  const traces = roles.map((role, i) => {
    const subset = nonVacant.filter(r => r.Role === role);
    const c = PALETTE[i % PALETTE.length];
    return {
      type: 'box',
      y: subset.map(r => r.Duration_Days),
      name: role,
      marker: { color: c, line: { color: c } },
      fillcolor: hexToRgba(c, 0.4),
      boxpoints: 'all',
      jitter: 0.4,
      pointpos: 0,
      hovertemplate: `<b>${role}</b><br>Officer: %{text}<br>Duration: %{y} days<extra></extra>`,
      text: subset.map(r => r.Officer_Name),
      line: { color: c }
    };
  });

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '📊 Tenure Duration Distribution', font: { ...PLOTLY_THEME.title_font } },
    height: 380,
    showlegend: false,
    margin: { l: 100 },
    yaxis: { title: 'Duration (Days)', ...AXIS_STYLE },
    xaxis: { title: '', ...AXIS_STYLE },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={traces}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '380px' }}
  
      />
    </ChartContainer>
  );
};

export default TenureDistribution;
