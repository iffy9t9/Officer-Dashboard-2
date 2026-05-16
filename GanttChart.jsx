import React from 'react';
import Plot from 'react-plotly.js';
import ChartContainer from '../common/ChartContainer';
import SectionHeader from '../common/SectionHeader';
import { 
  PLOTLY_THEME, AXIS_STYLE, PALETTE, 
  PHASE_COLORS, ONGOING_COLOR, VACANT_COLOR, MILESTONE_EVENTS 
} from '../../utils/constants';

const GanttChart = ({ df }) => {
  if (!df || df.length === 0) return null;

  const traces = [];
  const shapes = [];

  // ─── ADD SMART SCALED MILESTONES AS SEPARATE ROW AT THE TOP ───
  MILESTONE_EVENTS.forEach(event => {
    const actualDuration = event.end - event.start;
    const midpoint = new Date(event.start.getTime() + actualDuration / 2);

    const minVisualDays = 210 * 24 * 60 * 60 * 1000;
    const actualDurationMs = actualDuration;
    const visualDuration = actualDurationMs < minVisualDays ? minVisualDays : actualDurationMs;
    const visualStart = new Date(midpoint.getTime() - visualDuration / 2);

    const startStr = event.start.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const endStr = event.end.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const labelText = `<b>${event.icon} ${event.name}</b><br><b style="font-size:14px">${event.duration}</b><br><sub style="font-size:11px">${startStr} → ${endStr}</sub>`;

    traces.push({
      type: 'bar',
      x: [visualDuration],
      y: ['  '],
      base: [visualStart],
      orientation: 'h',
      marker: { 
        color: event.color, 
        opacity: 0.9, 
        line: { width: 3, color: 'rgba(255,255,255,1)' } 
      },
      width: 0.75,
      name: event.name,
      text: labelText,
      textposition: 'inside',
      insidetextanchor: 'middle',
      insidetextfont: { color: 'white', size: 13, weight: 'bold', family: 'Inter' },
      hovertemplate: `<b style="font-size:15px">${event.icon} ${event.name}</b><br><b style="font-size:13px; color:${event.color}">━━━━━━━━━━━━━━━━━</b><br>📅 <b>Actual Duration: ${event.duration}</b><br>📌 <b>From:</b> ${event.start.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}<br>📌 <b>To:</b> ${event.end.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}<br><i style="font-size:11px">${event.description}</i><extra></extra>`,
      showlegend: false,
    });

    // Dashed lines at actual start/end
    shapes.push(
      {
        type: 'line',
        x0: event.start,
        x1: event.start,
        y0: 0,
        y1: 1,
        yref: 'paper',
        line: { dash: 'dash', color: event.color, width: 2.5 },
        opacity: 0.85,
        layer: 'below'
      },
      {
        type: 'line',
        x0: event.end,
        x1: event.end,
        y0: 0,
        y1: 1,
        yref: 'paper',
        line: { dash: 'dash', color: event.color, width: 2.5 },
        opacity: 0.85,
        layer: 'below'
      }
    );
  });

  // Add posting bars
  df.forEach(row => {
    const name = row.Officer_Name;
    let color;
    if (row.Is_Vacant) {
      color = VACANT_COLOR;
    } else if (row.Status === 'Ongoing') {
      color = ONGOING_COLOR;
    } else {
      color = PHASE_COLORS[row.Posting_Order] || '#6366f1';
    }

    const months = Math.round((row.Duration_Days / 30.44) * 10) / 10;
    const statusIcon = row.Status === 'Ongoing' ? '🟢 Ongoing' : '✅ Completed';
    const vacantTag = row.Is_Vacant ? '⚠️  VACANT PERIOD' : `👤  ${name}`;

    const hover = (
      `<b>${vacantTag}</b><br>` +
      `──────────────────────<br>` +
      `🏷️  Role      : ${row.Role}<br>` +
      `🗓️  Served    : ${row.Start_Date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} to ${row.End_Date?.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}<br>` +
      `⏳  Duration  : ${row.Duration_Days} days (${months} mo)<br>` +
      `📈  Coverage  : <b>${row.Role_Percent}%</b> of total role timeframe<br>` +
      `📌  Status    : ${statusIcon}`
    );

    const durationMs = (row.End_Date - row.Start_Date);

    traces.push({
      type: 'bar',
      x: [durationMs],
      y: [row.Role],
      base: [row.Start_Date],
      orientation: 'h',
      marker: { 
        color: color, 
        opacity: 0.95, 
        line: { width: 1, color: 'rgba(255,255,255,0.5)' } 
      },
      width: 0.72,
      name: name,
      text: row.Duration_Days >= 90 ? `<b>${name}</b>` : '',
      textposition: 'inside',
      insidetextanchor: 'middle',
      insidetextfont: { color: 'white', size: 13, weight: 'bold' },
      hovertemplate: hover + '<extra></extra>',
      showlegend: false,
    });
  });

  // Legend items
  const legendItems = {
    'Phase 1': PHASE_COLORS[1],
    'Phase 2': PHASE_COLORS[2],
    'Phase 3': PHASE_COLORS[3],
    'Present / Ongoing': ONGOING_COLOR,
    'Vacant': VACANT_COLOR
  };

  Object.entries(legendItems).forEach(([label, col]) => {
    traces.push({
      type: 'scatter',
      x: [null],
      y: [null],
      mode: 'markers',
      marker: { color: col, size: 12, symbol: 'square', line: { width: 1.5, color: 'white' } },
      name: label,
      showlegend: true,
      hoverinfo: 'skip'
    });
  });

  const dateEnd = df.reduce((max, row) => row.End_Date > max ? row.End_Date : max, df[0]?.End_Date);
  const dateStart = df.reduce((min, row) => row.Start_Date < min ? row.Start_Date : min, df[0]?.Start_Date);

  const orderedRoles = ['  '].concat([...new Set(df.map(r => r.Role))]);

  const layout = {
    ...PLOTLY_THEME,
    title: { text: '📅 Complete Officer Timeline', font: { ...PLOTLY_THEME.title_font } },
    barmode: 'overlay',
    height: 720,
    bargap: 0.25,
    margin: { l: 180, r: 120, t: 120, b: 80 },
    hoverlabel: { 
      bgcolor: 'rgba(255,255,255,0.98)', 
      bordercolor: '#3b82f6', 
      font: { color: '#000000', size: 13, family: 'Inter' } 
    },
    legend: {
      orientation: 'v',
      x: 1.01,
      y: 0.5,
      xanchor: 'left',
      yanchor: 'middle',
      bgcolor: 'rgba(255,255,255,0.8)',
      bordercolor: 'rgba(0,0,0,0.15)',
      borderwidth: 2,
      font: { color: '#000000', size: 11, weight: 'bold' },
      tracegroupgap: 6,
    },
    xaxis: {
      type: 'date',
      tickformat: '%b %Y',
      showgrid: true,
      gridwidth: 1,
      range: [
        new Date(dateStart.getTime() - 20 * 24 * 60 * 60 * 1000),
        new Date(dateEnd.getTime() + 40 * 24 * 60 * 60 * 1000)
      ],
      ...AXIS_STYLE
    },
    yaxis: {
      categoryorder: 'array',
      categoryarray: orderedRoles,
      autorange: 'reversed',
      ...AXIS_STYLE
    },
    shapes: shapes,
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(255,255,255,0.5)',
  };

  return (
    <div>
      <SectionHeader title="📅 Complete Officer Timeline with Milestones" badge="GANTT VIEW" />
      <ChartContainer>
        <Plot
          data={traces}
          layout={layout}
          config={{ displayModeBar: false, responsive: true }}
          style={{ width: '100%', height: '720px' }}

        />
      </ChartContainer>
    </div>
  );
};

export default GanttChart;
