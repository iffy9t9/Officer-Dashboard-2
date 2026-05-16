import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE } from '../../utils/constants';

const TenureHistogram = ({ df }) => {
  if (!df || df.length === 0) return null;

  const nonVacant = df.filter(r => !r.Is_Vacant);
  const durations = nonVacant.map(r => r.Duration_Days);
  const meanVal = durations.length > 0 ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;

  const trace = {
    type: 'histogram',
    x: durations,
    nbinsx: 20,
    marker: { color: '#3b82f6', opacity: 0.85, line: { color: 'rgba(255,255,255,0.7)', width: 1.5 } },
    name: 'Tenure Length',
    hovertemplate: 'Duration: %{x} days<br>Count: %{y}<extra></extra>',
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '📉 Distribution of Tenure Lengths', font: { ...PLOTLY_THEME.title_font } },
    height: 320,
    showlegend: false,
    xaxis: { title: 'Duration (Days)', ...AXIS_STYLE },
    yaxis: { title: 'Count', ...AXIS_STYLE },
    shapes: [{
      type: 'line',
      x0: meanVal,
      x1: meanVal,
      y0: 0,
      y1: 1,
      yref: 'paper',
      line: { dash: 'dash', color: '#f59e0b', width: 2 },
    }],
    annotations: [{
      x: meanVal,
      y: 1.05,
      yref: 'paper',
      text: `Mean: ${Math.round(meanVal)}d`,
      showarrow: false,
      font: { color: '#000000', size: 12, weight: 'bold' },
    }],
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <ChartContainer>
      <Plot
        data={[trace]}
        layout={layout}
        config={{ displayModeBar: false, responsive: true }}
        style={{ width: '100%', height: '320px' }}
  
      />
    </ChartContainer>
  );
};

export default TenureHistogram;
