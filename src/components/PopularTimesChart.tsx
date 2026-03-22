import { useRef, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { PopularTimesData } from '../types';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface PopularTimesChartProps {
  data: PopularTimesData;
}

export default function PopularTimesChart({ data }: PopularTimesChartProps) {
  const chartRef = useRef<any>(null);

  const barColors = useMemo(() =>
    data.slots.map((s) => {
      if (s.percentage <= 25) return 'rgba(34,197,94,0.65)';
      if (s.percentage <= 50) return 'rgba(74,222,128,0.65)';
      if (s.percentage <= 75) return 'rgba(234,179,8,0.65)';
      return 'rgba(249,115,22,0.75)';
    }), [data]);

  const borderColors = useMemo(() =>
    data.slots.map((s) => {
      if (s.percentage <= 25) return 'rgba(34,197,94,0.9)';
      if (s.percentage <= 50) return 'rgba(74,222,128,0.9)';
      if (s.percentage <= 75) return 'rgba(234,179,8,0.9)';
      return 'rgba(249,115,22,0.9)';
    }), [data]);

  const chartData = {
    labels: data.slots.map((s) => s.label),
    datasets: [{
      label: 'Crowd Level',
      data: data.slots.map((s) => s.percentage),
      backgroundColor: barColors,
      borderColor: borderColors,
      borderWidth: 1.5,
      borderRadius: 10,
      borderSkipped: false,
      barThickness: 32,
      maxBarThickness: 40,
    }],
  };

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1400,
      easing: 'easeOutQuart',
      delay: (ctx: any) => ctx.dataIndex * 120,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(6,18,11,0.95)',
        titleColor: '#f0d78c',
        bodyColor: '#eef2ef',
        borderColor: 'rgba(45,122,79,0.2)',
        borderWidth: 1,
        cornerRadius: 16,
        padding: 14,
        titleFont: { size: 13, weight: '600' },
        bodyFont: { size: 12 },
        callbacks: {
          title: (items: any[]) => {
            const slot = data.slots[items[0].dataIndex];
            return `${slot.icon} ${slot.label}`;
          },
          label: (item: any) => {
            const slot = data.slots[item.dataIndex];
            const labels: Record<string, string> = { low: '🟢 Quiet', medium: '🟡 Moderate', high: '🟠 Busy', very_high: '🔴 Very Busy' };
            return [`Crowd: ${slot.percentage}%`, `${labels[slot.level]}`, `${slot.count} visits`];
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: 'rgba(255,255,255,0.45)',
          font: { size: 10, family: "'Inter', sans-serif", weight: '500' },
          maxRotation: 0,
        },
        border: { display: false },
      },
      y: {
        min: 0, max: 100,
        grid: { color: 'rgba(45,122,79,0.06)' },
        ticks: {
          color: 'rgba(255,255,255,0.2)',
          font: { size: 9 },
          stepSize: 25,
          callback: (v: number) => `${v}%`,
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="rounded-3xl p-5 glass-strong" style={{
      borderColor: 'rgba(45,122,79,0.1)',
      boxShadow: '0 12px 48px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)',
    }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold flex items-center gap-2" style={{ color: '#eef2ef' }}>
            <span className="text-lg">📊</span> Popular Times
          </h3>
          <p className="text-[11px] mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Crowd levels by prayer time
          </p>
        </div>
        <div className="rounded-xl px-3 py-1.5 glass-gold" style={{ borderColor: 'rgba(212,168,67,0.1)' }}>
          <p className="text-[11px] font-medium" style={{ color: '#f0d78c' }}>
            {data.totalVisits} visits
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="chart-container rounded-2xl p-3" style={{
        height: '260px',
        background: 'rgba(6,18,11,0.3)',
        border: '1px solid rgba(45,122,79,0.06)',
      }}>
        <Bar ref={chartRef} data={chartData} options={options} />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-5 pt-4" style={{ borderTop: '1px solid rgba(45,122,79,0.08)' }}>
        {[
          { color: 'rgba(34,197,94,0.7)', label: 'Quiet' },
          { color: 'rgba(74,222,128,0.7)', label: 'Moderate' },
          { color: 'rgba(234,179,8,0.7)', label: 'Busy' },
          { color: 'rgba(249,115,22,0.8)', label: 'Very Busy' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
            <span className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.35)' }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
