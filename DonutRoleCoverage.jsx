import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, PALETTE } from '../../utils/constants';

const DonutRoleCoverage = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const roleDays = {};
  nonVacant.forEach(row => {
    roleDays[row.Role] = (roleDays[row.Role] || 0) + row.Duration_Days;
  });

  const labels = Object.keys(roleDays);
  const values = Object.values(roleDays);

  const trace = {
    type: 'pie',
    labels: labels,
    values: values,
    hole: 0.58,
    marker: {
      colors: PALETTE.slice(0, labels.length),
      line: { color: 'rgba(255,255,255,0.7)', width: 2 }
    },
    textinfo: 'label+percent',
    textfont: { color: '#000000', size: 13, weight: 'bold' },
    insidetextorientation: 'radial',
    hovertemplate: 'Role: %{label}<br>Days: %{value}<br>Share: %{percent}<extra></extra>',
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '🍩 Role Coverage Share', font: { ...PLOTLY_THEME.title_font } },
    height: 360,
    annotations: [
      {
        text: 'Role<br>Coverage',
        x: 0.5,
        y: 0.5,
        showarrow: false,
        font: { color: '#000000', size: 14, weight: 'bold' }
      }
    ],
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

export default DonutRoleCoverage;
