import React, { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import SharePanel from '../components/SharePanel';
import AIFloatingButton from '../components/AIFloatingButton';
import AIAssistantContent from '../components/AIAssistantContent';
import styles from './DashboardLayout.module.css';
import axiosClient from '../api/axiosClient';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const { userData } = useOnboarding();
    const [hub, setHub] = useState(null);
    const { username = 'user' } = userData;

    // Protect Dashboard Routes
    const { user, loading } = useAuth();

    // Always call hooks at the top level
    const location = useLocation();
    const [isShareOpen, setIsShareOpen] = useState(false);

    // Fetch hub to get real slug if missing
    React.useEffect(() => {
        const fetchHub = async () => {
            try {
                const res = await axiosClient.get('/hubs');
                if (res.data.data.length > 0) {
                    setHub(res.data.data[0]);
                }
            } catch (err) {
                console.error('Failed to fetch hub for layout:', err);
            }
        };
        fetchHub();
    }, []);

    if (loading) {
        return <div className={styles.loadingScreen}>Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Determine active tab based on pathname
    const getActiveTab = () => {
        const path = location.pathname;
        if (path === '/dashboard') return 'links';
        if (path === '/analytics' || path === '/analytics/details') return 'analytics';
        if (path === '/shouts') return 'shouts';
        if (path === '/monetization') return 'monetization';
        if (path === '/qr-code') return 'share'; // QR Code page is linked to share in my Sidebar update
        if (path === '/settings') return 'settings';
        if (path === '/audience') return 'audience';
        if (path === '/networking') return 'networking';
        if (path === '/agency') return 'agency';
        if (path === '/ai-settings') return 'ai-assistant';
        return path.split('/')[1] || 'links';
    };

    return (
        <div className={styles.layoutContainer}>
            <Sidebar
                activeTab={getActiveTab()}
                username={username}
            />

            <div className={styles.mainWrapper}>
                <header className={styles.headerFixed}>
                    <TopBar
                        username={hub?.slug || username}
                        onShareClick={() => setIsShareOpen(true)}
                    />
                </header>

                <main className={styles.contentArea}>
                    <Outlet />
                </main>
            </div>

            <SharePanel
                isOpen={isShareOpen}
                onClose={() => setIsShareOpen(false)}
                username={username}
            />

            <AIFloatingButton />
            <AIAssistantContent />
        </div>
    );
};

export default DashboardLayout;
