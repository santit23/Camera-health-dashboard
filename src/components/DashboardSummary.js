import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import './DashboardSummary.css';

const COLORS = {
  Healthy: '#4caf50',
  Warning: '#ff9800',
  Critical: '#f44336',
};

const DashboardSummary = ({ cameras }) => {
  // useMemo will prevent recalculating this on every render unless 'cameras' changes
  const summaryData = useMemo(() => {
    const counts = { Healthy: 0, Warning: 0, Critical: 0 };
    cameras.forEach((camera) => {
      if (counts[camera.status] !== undefined) {
        counts[camera.status]++;
      }
    });

    const chartData = Object.keys(counts).map((key) => ({
      name: key,
      value: counts[key],
    }));

    return { counts, chartData, total: cameras.length };
  }, [cameras]);

  return (
    <div className="summary-container">
      <div className="summary-stats">
        <div className="stat-item total-cameras">
          <span className="stat-value">{summaryData.total}</span>
          <span className="stat-label">Total Cameras</span>
        </div>
        <div className="stat-item healthy-cameras">
          <span className="stat-value">{summaryData.counts.Healthy}</span>
          <span className="stat-label">Healthy</span>
        </div>
        <div className="stat-item warning-cameras">
          <span className="stat-value">{summaryData.counts.Warning}</span>
          <span className="stat-label">Warning</span>
        </div>
        <div className="stat-item critical-cameras">
          <span className="stat-value">{summaryData.counts.Critical}</span>
          <span className="stat-label">Critical</span>
        </div>
      </div>
      <div className="summary-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={summaryData.chartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
            >
              {summaryData.chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Legend verticalAlign="middle" align="right" layout="vertical" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardSummary;