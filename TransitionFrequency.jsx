import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import { PLOTLY_THEME, AXIS_STYLE, VACANT_COLOR } from '../../utils/constants';

const TransitionFrequency = ({ df }) => {
  if (!df || df.length === 0) return null;

  const sorted = [...df].sort((a, b) => a.Start_Date - b.Start_Date);
  const changes = sorted.map((row, idx) => ({
    Start_Date: row.Start_Date,
    Role: row.Role,
    Officer_Name: row.Officer_Name,
    Is_Vacant: row.Is_Vacant,
    Change_Index: idx + 1
  }));

  const trace1 = {
    type: 'scatter',
    x: changes.map(c => c.Start_Date),
    y: changes.map(c => c.Change_Index),
    mode: 'lines+markers',
    line: { color: '#3b82f6', width: 3 },
    marker: {
      color: changes.map(c => c.Is_Vacant ? VACANT_COLOR : '#3b82f6'),
      size: 9,
      line: { color: '#ffffff', width: 2 }
    },
    fill: 'tozeroy',
    fillcolor: 'rgba(59,130,246,0.2)',
    name: 'Posting Events',
    hovertemplate: 'Date: %{x|%d %b %Y}<br>Cumulative: %{y}<extra></extra>',
  };

  const vac = changes.filter(c => c.Is_Vacant);
  const trace2 = {
    type: 'scatter',
    x: vac.map(c => c.Start_Date),
    y: vac.map(c => c.Change_Index),
    mode: 'markers',
    name: 'Vacant',
    marker: { color: VACANT_COLOR, symbol: 'x', size: 12, line: { width: 2, color: VACANT_COLOR } },
    hovertemplate: 'Date: %{x|%d %b %Y}<br>Vacant Event #: %{y}<extra></extra>',
  };

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '📈 Cumulative Officer Changes Over Time', font: { ...PLOTLY_THEME.title_font } },
    height: 360,
    xaxis: { title: 'Date', tickformat: '%b %Y', ...AXIS_STYLE },
    yaxis: { title: 'Cumulative Posting Events', ...AXIS_STYLE },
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

export default TransitionFrequency;
