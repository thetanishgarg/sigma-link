import React, { useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area
} from 'recharts';
import styles from './AnalyticsChart.module.css';

/**
 * AnalyticsChart - Renders the performance graph using Rechcats.
 * Uses ComposeChart to mix bars (views) and lines (CTR/Clicks).
 */
const AnalyticsChart = ({ data = [], dateRange = '7 Days' }) => {
    // Use real data from props, or show empty state
    const chartData = useMemo(() => {
        if (data && data.length > 0) {
            return data;
        }
        // Fallback: show empty placeholder if no data
        return [
            { name: 'No Data', views: 0, uniqueViews: 0, clicks: 0, uniqueClicks: 0, ctr: 0 }
        ];
    }, [data]);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className={styles.customTooltip}>
                    <p className={styles.tooltipLabel}>{label}</p>
                    <div className={styles.tooltipItems}>
                        <div className={styles.tooltipItem}>
                            <span className={styles.dot} style={{ background: '#7ef6d6' }}></span>
                            <span className={styles.itemLabel}>Total Views</span>
                            <span className={styles.itemValue}>{payload.find(p => p.dataKey === 'views')?.value}</span>
                        </div>
                        <div className={styles.tooltipItem}>
                            <span className={styles.dot} style={{ background: '#28c76f' }}></span>
                            <span className={styles.itemLabel}>Unique Views</span>
                            <span className={styles.itemValue}>{payload[0].payload.uniqueViews}</span>
                        </div>
                        <div className={styles.tooltipItem}>
                            <span className={styles.dot} style={{ background: '#d1b3ff' }}></span>
                            <span className={styles.itemLabel}>Total Clicks</span>
                            <span className={styles.itemValue}>{payload[0].payload.clicks}</span>
                        </div>
                        <div className={styles.tooltipItem}>
                            <span className={styles.dot} style={{ background: '#7c3aed' }}></span>
                            <span className={styles.itemLabel}>Unique Clicks</span>
                            <span className={styles.itemValue}>{payload[0].payload.uniqueClicks}</span>
                        </div>
                        <div className={styles.tooltipItem}>
                            <span className={styles.line} style={{ background: '#2dc5c5' }}></span>
                            <span className={styles.itemLabel}>Click Through Rate</span>
                            <span className={styles.itemValue}>{payload.find(p => p.dataKey === 'ctr')?.value}%</span>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className={styles.chartWrapper}>
            <div className={styles.chartHeader}>
                <div className={styles.dateSelector}>
                    <span>Date Range:</span>
                    <select className={styles.select} value={dateRange} readOnly>
                        <option>{dateRange}</option>
                    </select>
                </div>
            </div>

            <div className={styles.responsiveContainer}>
                <ResponsiveContainer width="100%" height={300}>
                    <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorCtr" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2dc5c5" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#2dc5c5" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#999', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            yAxisId="left"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#999', fontSize: 12 }}
                            dx={-10}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#999', fontSize: 12 }}
                            dx={10}
                            unit="%"
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar yAxisId="left" dataKey="views" fill="#d1b3ff" radius={[4, 4, 0, 0]} barSize={20} />
                        <Area
                            yAxisId="right"
                            type="monotone"
                            dataKey="ctr"
                            stroke="none"
                            fill="url(#colorCtr)"
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="ctr"
                            stroke="#2dc5c5"
                            strokeWidth={3}
                            dot={{ r: 4, fill: '#2dc5c5', strokeWidth: 2, stroke: '#fff' }}
                            activeDot={{ r: 6 }}
                        />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>

            <div className={styles.legendContainer}>
                <div className={styles.legendItem}>
                    <span className={styles.dot} style={{ background: '#7ef6d6' }}></span>
                    <span>Total Views</span>
                </div>
                <div className={styles.legendItem}>
                    <span className={styles.dot} style={{ background: '#28c76f' }}></span>
                    <span>Unique Views</span>
                </div>
                <div className={styles.legendItem}>
                    <span className={styles.dot} style={{ background: '#d1b3ff' }}></span>
                    <span>Total Clicks</span>
                </div>
                <div className={styles.legendItem}>
                    <span className={styles.dot} style={{ background: '#7c3aed' }}></span>
                    <span>Unique Clicks</span>
                </div>
                <div className={styles.legendItem}>
                    <span className={styles.line} style={{ background: '#2dc5c5' }}></span>
                    <span>Click Through Rate</span>
                </div>
                <div className={styles.legendItem}>
                    <span className={styles.dot} style={{ background: '#000' }}></span>
                    <span>Notification Sent</span>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsChart;
