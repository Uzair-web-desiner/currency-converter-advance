import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);

const TrendChart = ({ fromCurrency, toCurrency }) => {
    // MOCK DATA GENERATOR
    // In a real app, this would fetch historical rates
    const generateData = () => {
        const labels = [];
        const dataPoints = [];
        const baseRate = 0.92; // Approx USD -> EUR
        for (let i = 30; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString(undefined, { day: '2-digit', month: 'short' }));

            // Random fluctuation around baseRate
            const fluctuation = (Math.random() - 0.5) * 0.05;
            dataPoints.push(baseRate + fluctuation);
        }
        return { labels, dataPoints };
    };

    const { labels, dataPoints } = generateData();

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: '#112240',
                titleColor: '#FFD700',
                bodyColor: '#fff',
                borderColor: '#233554',
                borderWidth: 1,
            }
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    color: '#233554'
                },
                ticks: {
                    color: '#8892b0',
                    maxTicksLimit: 6,
                    maxRotation: 0
                }
            },
            y: {
                grid: {
                    color: '#233554',
                    borderDash: [5, 5]
                },
                ticks: {
                    color: '#8892b0'
                }
            }
        },
        interaction: {
            intersect: false,
        },
    };

    const data = {
        labels,
        datasets: [
            {
                label: `1 ${fromCurrency} to ${toCurrency}`,
                data: dataPoints,
                borderColor: '#FFD700', // Gold
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
                    gradient.addColorStop(0, 'rgba(255, 215, 0, 0.2)');
                    gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
                    return gradient;
                },
                fill: true,
                tension: 0.4, // Smooth curves
                pointRadius: 0,
                pointHoverRadius: 4,
                borderWidth: 2,
            },
        ],
    };

    return (
        <div style={{ marginTop: '2rem', padding: '1rem', background: '#0a192f', borderRadius: '8px', border: '1px solid #233554' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: '#8892b0' }}>
                30-Day Exchange Rate History
            </h3>
            <Line options={options} data={data} />
        </div>
    );
};

export default TrendChart;
