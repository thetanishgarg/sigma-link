import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Analytics.module.css';
import AnalyticsSummary from '../components/AnalyticsSummary';
import AnalyticsChart from '../components/AnalyticsChart';
import LinkPerformanceCard from '../components/LinkPerformanceCard';
import MobilePreview from '../components/MobilePreview';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, LinkIcon
} from '../components/Icons';

// Reuse icon mapping from Dashboard
const PLATFORM_ICONS = {
    instagram: InstagramIcon,
    youtube: YouTubeIcon,
    tiktok: TikTokIcon,
    spotify: SpotifyIcon,
    pinterest: PinterestIcon,
    facebook: FacebookIcon,
    twitter: TwitterIcon,
    website: LinkIcon,
};

// Reuse gradients
const AVATAR_GRADIENTS = {
    avatar1: 'linear-gradient(135deg, #FF9B9B, #FEB47B, #FFD93D, #6BCB77, #4D96FF, #B983FF)',
    avatar2: 'linear-gradient(135deg, #DC143C, #FF1493)',
    avatar3: 'linear-gradient(135deg, #32CD32, #FFD700)',
    default: 'linear-gradient(135deg, #FFB6C1, #FFD700, #87CEEB)',
};

// Helper to detect platform from URL
const detectPlatform = (url = '', label = '') => {
    const lowerUrl = url.toLowerCase();
    const lowerLabel = label.toLowerCase();
    if (lowerUrl.includes('instagram.com') || lowerLabel === 'instagram') return 'instagram';
    if (lowerUrl.includes('youtube.com') || lowerLabel === 'youtube') return 'youtube';
    if (lowerUrl.includes('tiktok.com') || lowerLabel === 'tiktok') return 'tiktok';
    if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com') || lowerLabel === 'twitter' || lowerLabel === 'x') return 'twitter';
    if (lowerUrl.includes('wa.me') || lowerUrl.includes('whatsapp.com') || lowerLabel === 'whatsapp') return 'whatsapp';
    if (lowerUrl.includes('spotify.com') || lowerLabel === 'spotify') return 'spotify';
    if (lowerUrl.includes('threads.net') || lowerLabel === 'threads') return 'threads';
    if (lowerUrl.includes('snapchat.com') || lowerLabel === 'snapchat') return 'snapchat';
    if (lowerUrl.includes('linkedin.com') || lowerLabel === 'linkedin') return 'linkedin';
    if (lowerUrl.includes('pinterest.com') || lowerLabel === 'pinterest') return 'pinterest';
    return null;
};

/**
 * Analytics Page - Shows data-driven performance metrics.
 */
const Analytics = () => {
    const navigate = useNavigate();
    const { userData } = useOnboarding();
    const { user } = useAuth();
    const [dateRange, setDateRange] = useState('7 Days');
    const [isExplainingAI, setIsExplainingAI] = useState(false);
    const [aiInsights, setAiInsights] = useState(null);

    // Backend state
    const [hub, setHub] = useState(null);
    const [analytics, setAnalytics] = useState({ stats: [], deviceStats: [] });
    const [linksData, setLinksData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchAnalytics = useCallback(async () => {
        setIsLoading(true);
        try {
            const hubsRes = await axiosClient.get('/hubs');
            if (hubsRes.data.data.length > 0) {
                const currentHub = hubsRes.data.data[0];
                setHub(currentHub);

                const [analyticsRes, linksRes] = await Promise.all([
                    axiosClient.get(`/analytics/hub/${currentHub._id}`),
                    axiosClient.get(`/hubs/${currentHub._id}/links`)
                ]);

                setAnalytics(analyticsRes.data.data);
                setLinksData(linksRes.data.data);
            }
        } catch (err) {
            console.error('Failed to fetch analytics:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    const {
        username = '',
        profileImage = 'avatar1',
        profileTitle = '',
        bio = '',
        selectedPlatforms = [],
        links = {},
    } = userData;

    // Build links list from backend data
    const localLinks = useMemo(() => {
        return linksData.map(link => ({
            id: link._id,
            title: link.label,
            url: link.url,
            enabled: link.isActive,
            clicks: link.stats?.clicks || 0,
        }));
    }, [linksData]);

    // Aggregate metrics
    const totalClicks = localLinks.reduce((sum, link) => sum + link.clicks, 0);
    const visits = analytics.stats.find(s => s._id === 'visit')?.count || 0;
    const totalViews = Math.max(visits, totalClicks);

    // Derive active platforms for social icons in preview
    const activePlatforms = useMemo(() => {
        return localLinks
            .filter(l => l.enabled)
            .map(l => detectPlatform(l.url, l.title))
            .filter(Boolean);
    }, [localLinks]);

    const handleEditProfile = () => {
        navigate('/profile-details');
    };

    const handleExplainAI = async () => {
        setIsExplainingAI(true);
        try {
            const conversionRate = ((totalClicks / totalViews) * 100).toFixed(1);
            const prompt = `My profile has ${totalViews} views and ${totalClicks} clicks (${conversionRate}% CTR). What should I do next?`;

            const res = await axiosClient.post('/ai/ask', { prompt });

            setAiInsights({
                summary: `Your profile has a ${conversionRate}% click-through rate this week.`,
                advice: res.data.data.reply,
                action: totalClicks < 10 ? "Optimize link titles" : "Analyze top performing content"
            });
        } catch (err) {
            console.error('AI Explain failed:', err);
            setAiInsights({
                summary: "Couldn't get AI insights.",
                advice: "Try again in a moment.",
                action: "Retry"
            });
        } finally {
            setIsExplainingAI(false);
        }
    };

    const isCustomImage = profileImage && profileImage.startsWith('data:');
    const avatarStyle = isCustomImage
        ? {}
        : { background: AVATAR_GRADIENTS[profileImage] || AVATAR_GRADIENTS.default };

    return (
        <div className={styles.analyticsLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.scrollArea}>
                    {/* Analytics Header Section */}
                    <div className={styles.analyticsSection}>
                        <div className={styles.sectionHeader}>
                            <h2>Analytics</h2>
                            <button
                                className={`${styles.aiExplainBtn} ${isExplainingAI ? styles.shimmer : ''}`}
                                onClick={handleExplainAI}
                                disabled={isExplainingAI}
                            >
                                {isExplainingAI ? 'Analyzing...' : '✨ Explain with AI'}
                            </button>
                            <span className={styles.infoIcon}>ⓘ</span>
                        </div>

                        {aiInsights && (
                            <div className={styles.aiInsightBox}>
                                <div className={styles.insightHeader}>
                                    <span className={styles.aiBadge}>AI INSIGHT</span>
                                    <button className={styles.closeInsight} onClick={() => setAiInsights(null)}>×</button>
                                </div>
                                <p className={styles.insightSummary}>{aiInsights.summary}</p>
                                <p className={styles.insightAdvice}>{aiInsights.advice}</p>
                                <button className={styles.insightAction}>{aiInsights.action} <span>→</span></button>
                            </div>
                        )}

                        <AnalyticsSummary
                            views={totalViews}
                            clicks={totalClicks}
                            subscribers={0}
                        />

                        <AnalyticsChart data={analytics.chartData || []} dateRange={dateRange} />

                        <div
                            className={styles.seeMoreBtn}
                            onClick={() => navigate('/analytics/details')}
                        >
                            See more Analytics <span>→</span>
                        </div>

                        <button className={styles.exportBtn} onClick={() => {
                            const csv = "Link,Clicks,CTR\n" + localLinks.map(l => `${l.title},${l.clicks},${((l.clicks / totalViews) * 100).toFixed(1)}%`).join("\n");
                            const blob = new Blob([csv], { type: 'text/csv' });
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = 'analytics.csv';
                            a.click();
                        }}>
                            📥 Export CSV
                        </button>
                    </div>

                    {/* Traffic Sources */}
                    <div className={styles.analyticsSection}>
                        <h3>Traffic Sources</h3>
                        <div className={styles.sourcesGrid}>
                            {analytics.deviceStats && analytics.deviceStats.length > 0 ? (
                                analytics.deviceStats.slice(0, 4).map((device, idx) => {
                                    const totalDeviceVisits = analytics.deviceStats.reduce((sum, d) => sum + d.count, 0);
                                    const percentage = totalDeviceVisits > 0 ? ((device.count / totalDeviceVisits) * 100).toFixed(0) : 0;
                                    const label = device._id ? (device._id.includes('Mobile') ? 'Mobile' : device._id.includes('Chrome') ? 'Chrome' : device._id.includes('Safari') ? 'Safari' : 'Other') : 'Direct';
                                    return (
                                        <div key={idx} className={styles.sourceItem}>
                                            <span className={styles.sLabel}>{label}</span>
                                            <div className={styles.sBarContainer}>
                                                <div className={styles.sBar} style={{ width: `${percentage}%` }}></div>
                                            </div>
                                            <span className={styles.sValue}>{percentage}%</span>
                                        </div>
                                    );
                                })
                            ) : (
                                <p style={{ color: '#999', fontSize: '0.9rem' }}>No traffic data yet. Share your profile to start collecting analytics!</p>
                            )}
                        </div>
                    </div>


                    {/* Profile Preview Section in Analytics */}
                    <div className={styles.profileBox}>
                        <div className={styles.headerRow}>
                            <div className={styles.avatarWrapper}>
                                <div className={styles.avatar} style={avatarStyle}>
                                    {isCustomImage ? (
                                        <img src={profileImage} alt="Profile" className={styles.avatarImg} />
                                    ) : (
                                        <span>{profileTitle ? profileTitle.charAt(0).toUpperCase() : 'U'}</span>
                                    )}
                                </div>
                            </div>
                            <div className={styles.profileText}>
                                <h3>{hub?.title || user?.name || username}</h3>
                                <p>{hub?.description || user?.bio || bio}</p>
                                <div className={styles.iconsRow}>
                                    {localLinks.slice(0, 5).map(link => (
                                        <span key={link.id} className={styles.socialIcon}>
                                            <LinkIcon width={14} height={14} />
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <button
                                className={styles.moreBtn}
                                onClick={handleEditProfile}
                            >
                                ⋯
                            </button>
                        </div>

                        <button className={styles.addBtn}>+ Add</button>

                        <div className={styles.secondaryActions}>
                            <button className={styles.pillBtn}>📁 Add collection</button>
                            <button className={styles.linkText}>View archive →</button>
                        </div>
                    </div>

                    {/* Link Performance List */}
                    <div className={styles.performanceList}>
                        {localLinks.map(link => (
                            <LinkPerformanceCard key={link.id} link={link} />
                        ))}
                    </div>
                </div>

                <div className={styles.previewContainer}>
                    <MobilePreview userData={{
                        ...userData,
                        profileTitle: hub?.title || user?.name || userData.profileTitle,
                        bio: hub?.description || user?.bio || userData.bio,
                        profileImage: hub?.avatar || user?.avatar || userData.profileImage,
                        accentColor: hub?.theme?.accentColor || userData.accentColor,
                        hubId: hub?._id,
                        selectedPlatforms: activePlatforms,
                        displayLinks: localLinks.filter(l => l.enabled),
                    }} />
                </div>
            </div>
        </div>
    );
};

export default Analytics;
