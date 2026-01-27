import React, { useState, useEffect } from 'react';
import styles from './LeadsDashboard.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';

const LeadsDashboard = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;
    const [leads, setLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                const res = await axiosClient.get('/leads');
                setLeads(res.data.data);
            } catch (err) {
                console.error('Failed to fetch leads:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchLeads();
    }, []);

    const exportCSV = () => {
        if (leads.length === 0) return;

        const headers = ['Email', 'Name', 'Date', 'Source'];
        const csvContent = [
            headers.join(','),
            ...leads.map(l => `${l.email},${l.name || ''},${new Date(l.createdAt).toLocaleDateString()},${l.source}`)
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `leads-${username}.csv`);
        link.click();
    };

    return (
        <div className={styles.leadsLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.header}>
                    <h1>Lead Capture</h1>
                    <p className={styles.subtitle}>View and export the leads you've collected.</p>
                    <button className={styles.exportBtn} onClick={exportCSV} disabled={leads.length === 0}>Export CSV</button>
                </div>

                <div className={styles.statsRow}>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>Total Leads</span>
                        <span className={styles.statValue}>{leads.length}</span>
                    </div>
                    {/* Conversion rate would need visit data which we might not have easily here yet. 
                        For now, removing or keeping static is tricky. Let's hide it or make it "--" until we have real data link.
                    */}
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>Conversion Rate</span>
                        <span className={styles.statValue}>--</span>
                    </div>
                </div>

                <div className={styles.leadsTableContainer}>
                    <div className={styles.tableHeader}>
                        <span>Email</span>
                        <span>Name</span>
                        <span>Date</span>
                        <span>Source</span>
                    </div>
                    <div className={styles.tableBody}>
                        {isLoading ? (
                            <div className={styles.tableRow}><span style={{ gridColumn: '1/-1', textAlign: 'center' }}>Loading...</span></div>
                        ) : leads.length === 0 ? (
                            <div className={styles.tableRow}><span style={{ gridColumn: '1/-1', textAlign: 'center' }}>No leads yet. Share your profile!</span></div>
                        ) : (
                            leads.map(lead => (
                                <div key={lead._id} className={styles.tableRow}>
                                    <span className={styles.leadEmail}>{lead.email}</span>
                                    <span className={styles.leadName}>{lead.name || '-'}</span>
                                    <span className={styles.leadDate}>{new Date(lead.createdAt).toLocaleDateString()}</span>
                                    <span className={styles.leadSource}>{lead.source}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeadsDashboard;
