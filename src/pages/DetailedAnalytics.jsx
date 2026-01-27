import React, { useState, useEffect, useCallback } from 'react';
import AnalyticsSummary from '../components/AnalyticsSummary';
import AnalyticsChart from '../components/AnalyticsChart';
import styles from './DetailedAnalytics.module.css';
import axiosClient from '../api/axiosClient';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#43E55E', '#7c3aed', '#00cfd5', '#ff9f43', '#ff49db'];

const DetailedAnalytics = () => {
    const [timeRange, setTimeRange] = useState('7 days');
    const [hub, setHub] = useState(null);
    const [analyticsData, setAnalyticsData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Map UI time range to API parameter
    const getApiRange = (uiRange) => {
        switch (uiRange) {
            case 'Today': return 'today';
            case '7 days': return '7days';
            case '30 days': return '30days';
            default: return '7days';
        }
    };

    const fetchDetailedAnalytics = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // First get the user's hub
            const hubsRes = await axiosClient.get('/hubs');
            if (hubsRes.data.data.length > 0) {
                const currentHub = hubsRes.data.data[0];
                setHub(currentHub);

                // Fetch detailed analytics with time range
                const range = getApiRange(timeRange);
                const analyticsRes = await axiosClient.get(
                    `/analytics/hub/${currentHub._id}/detailed?range=${range}`
                );
                setAnalyticsData(analyticsRes.data.data);
            } else {
                setError('No hub found. Please create a profile first.');
            }
        } catch (err) {
            console.error('Failed to fetch detailed analytics:', err);
            setError('Failed to load analytics data. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [timeRange]);

    useEffect(() => {
        fetchDetailedAnalytics();
    }, [fetchDetailedAnalytics]);

    // Show loading state
    if (isLoading) {
        return (
            <div className={styles.detailedAnalyticsLayout}>
                <div className={styles.scrollArea}>
                    <div className={styles.header}>
                        <h1>Advanced Analytics</h1>
                    </div>
                    <div className={styles.loadingState}>
                        <div className={styles.spinner}></div>
                        <p>Loading analytics data...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Show error state
    if (error) {
        return (
            <div className={styles.detailedAnalyticsLayout}>
                <div className={styles.scrollArea}>
                    <div className={styles.header}>
                        <h1>Advanced Analytics</h1>
                    </div>
                    <div className={styles.errorState}>
                        <span className={styles.errorIcon}>⚠️</span>
                        <p>{error}</p>
                        <button onClick={fetchDetailedAnalytics} className={styles.retryBtn}>
                            Retry
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const { summary, deviceData, trafficData, countryData, chartData } = analyticsData || {};

    // Check if there's any data
    const hasData = (summary?.views > 0) || (deviceData?.length > 0);

    return (
        <div className={styles.detailedAnalyticsLayout}>
            <div className={styles.scrollArea}>
                <div className={styles.header}>
                    <h1>Advanced Analytics</h1>
                    <div className={styles.timeSelector}>
                        {['Today', '7 days', '30 days'].map(range => (
                            <button
                                key={range}
                                className={`${styles.rangeBtn} ${timeRange === range ? styles.active : ''}`}
                                onClick={() => setTimeRange(range)}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.section}>
                    <AnalyticsSummary
                        views={summary?.views || 0}
                        clicks={summary?.clicks || 0}
                        subscribers={0}
                    />
                </div>

                {hasData ? (
                    <>
                        <div className={styles.chartSection}>
                            <h3>Engagement Over Time</h3>
                            <AnalyticsChart data={chartData || []} dateRange={timeRange} />
                        </div>

                        <div className={styles.grid}>
                            <div className={styles.card}>
                                <h3>Device Breakdown</h3>
                                {deviceData && deviceData.length > 0 ? (
                                    <>
                                        <div className={styles.chartContainer}>
                                            <ResponsiveContainer width="100%" height={250}>
                                                <PieChart>
                                                    <Pie
                                                        data={deviceData}
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {deviceData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip formatter={(value) => `${value}%`} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className={styles.legend}>
                                            {deviceData.map((d, i) => (
                                                <div key={d.name} className={styles.legendItem}>
                                                    <span style={{ background: COLORS[i % COLORS.length] }}></span>
                                                    {d.name}: {d.value}% ({d.count || 0})
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <div className={styles.noData}>
                                        <p>No device data available yet</p>
                                    </div>
                                )}
                            </div>

                            <div className={styles.card}>
                                <h3>Traffic Sources</h3>
                                {trafficData && trafficData.length > 0 ? (
                                    <div className={styles.chartContainer}>
                                        <ResponsiveContainer width="100%" height={250}>
                                            <BarChart data={trafficData} layout="vertical">
                                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                                <XAxis type="number" hide />
                                                <YAxis dataKey="name" type="category" width={80} />
                                                <Tooltip formatter={(value) => `${value}%`} />
                                                <Bar dataKey="value" fill="#43E55E" radius={[0, 4, 4, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                ) : (
                                    <div className={styles.noData}>
                                        <p>No traffic source data available yet</p>
                                    </div>
                                )}
                            </div>

                            <div className={styles.card}>
                                <h3>Top Locations</h3>
                                {countryData && countryData.length > 0 ? (
                                    <>
                                        <div className={styles.chartContainer}>
                                            <ResponsiveContainer width="100%" height={250}>
                                                <PieChart>
                                                    <Pie
                                                        data={countryData}
                                                        innerRadius={60}
                                                        outerRadius={80}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {countryData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip formatter={(value) => `${value}%`} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className={styles.legend}>
                                            {countryData.map((d, i) => (
                                                <div key={d.name} className={styles.legendItem}>
                                                    <span style={{ background: COLORS[i % COLORS.length] }}></span>
                                                    {d.name}: {d.value}% ({d.count || 0})
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    <div className={styles.noData}>
                                        <p>No location data available yet</p>
                                        <span className={styles.noDataHint}>Location tracking requires visitor consent</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>📊</div>
                        <h3>No Analytics Data Yet</h3>
                        <p>Share your profile link to start collecting analytics!</p>
                        <p className={styles.emptyHint}>
                            When visitors view your profile and click your links, you'll see detailed insights here.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DetailedAnalytics;
