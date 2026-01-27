import React from 'react';
import styles from './AnalyticsSummary.module.css';

/**
 * AnalyticsSummary - Displays the top summary metrics for analytics.
 */
const AnalyticsSummary = ({ views = 0, clicks = 0, subscribers = 0 }) => {
    // CTR calculation: (clicks / views) * 100
    const ctr = views > 0 ? ((clicks / views) * 100).toFixed(2) : '0.00';

    const metrics = [
        { label: 'Total page views', value: views, icon: '👁️' },
        { label: 'Total link clicks', value: clicks, icon: '🖱️' },
        { label: 'CTR', value: `${ctr}%`, icon: '📈' },
        { label: 'Subscribers', value: subscribers, icon: '👥' },
    ];

    return (
        <div className={styles.summaryContainer}>
            <div className={styles.metricsGrid}>
                {metrics.map((m, idx) => (
                    <div key={m.label} className={styles.metricCard}>
                        <div className={styles.metricIcon}>{m.icon}</div>
                        <div className={styles.metricInfo}>
                            <span className={styles.metricValue}>{m.value}</span>
                            <span className={styles.metricLabel}>{m.label}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// Helper for reference colors
const getMetricColor = (index) => {
    const colors = ['#28c76f', '#7c3aed', '#00cfd5', '#ff9f43'];
    return colors[index % colors.length];
};

export default AnalyticsSummary;
