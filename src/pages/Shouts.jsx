import React, { useState, useEffect, useCallback } from 'react';
import styles from './Shouts.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

const Shouts = () => {
    const { userData } = useOnboarding();
    const { user } = useAuth();
    const { username = 'user' } = userData;
    const [shoutType, setShoutType] = useState('text');
    const [shoutContent, setShoutContent] = useState('');
    const [expiry, setExpiry] = useState('24h');
    const [visibility, setVisibility] = useState('Public');
    const [isGeneratingAI, setIsGeneratingAI] = useState(false);
    const [shouts, setShouts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchShouts = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await axiosClient.get('/shouts');
            setShouts(res.data.data);
        } catch (err) {
            console.error('Failed to fetch shouts:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchShouts();
    }, [fetchShouts]);

    const handleCreateShout = async (e) => {
        e.preventDefault();
        if (!shoutContent.trim()) return;

        try {
            const res = await axiosClient.post('/shouts', {
                content: shoutContent,
                mediaType: shoutType === 'text' ? 'none' : shoutType
            });

            setShouts([res.data.data, ...shouts]);
            setShoutContent('');
            fetchShouts(); // Refresh to get populated user data if needed
        } catch (err) {
            console.error('Failed to create shout:', err);
            alert('Failed to shout. Please try again.');
        }
    };

    const handleLike = async (shoutId) => {
        try {
            await axiosClient.put(`/shouts/${shoutId}/like`);
            setShouts(prev => prev.map(s =>
                s._id === shoutId ? { ...s, likes: [...new Set([...(s.likes || []), user?._id])] } : s
            ));
        } catch (err) {
            console.error('Failed to like shout:', err);
        }
    };

    const handleBoost = async (shoutId) => {
        try {
            await axiosClient.put(`/shouts/${shoutId}/boost`);
            setShouts(prev => prev.map(s =>
                s._id === shoutId ? { ...s, boosts: [...new Set([...(s.boosts || []), user?._id])] } : s
            ));
        } catch (err) {
            console.error('Failed to boost shout:', err);
        }
    };

    const handleAIGenerate = async (mode) => {
        setIsGeneratingAI(true);
        try {
            const res = await axiosClient.post('/ai/generate-shout', {
                mode,
                userContext: {
                    profession: userData.profession || 'creator',
                    bio: userData.bio
                }
            });
            setShoutContent(res.data.data.content);
        } catch (err) {
            console.error('AI Generation failed:', err);
            // Check for specific error about model to give better feedback
            if (err.response?.data?.error?.includes('model')) {
                alert('AI Model is currently overloaded. Please try again in a moment.');
            } else {
                alert('Failed to generate shout. Please try again.');
            }
        } finally {
            setIsGeneratingAI(false);
        }
    };

    return (
        <div className={styles.shoutsLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.creationSection}>
                    <div className={styles.creationHeader}>
                        <h2>Create a Shout</h2>
                        <div className={styles.aiGeneration}>
                            <span className={styles.aiLabel}>Generate with AI:</span>
                            <div className={styles.aiModes}>
                                <button type="button" onClick={() => handleAIGenerate('promotional')} disabled={isGeneratingAI}>
                                    {isGeneratingAI ? '...' : 'Pro'}
                                </button>
                                <button type="button" onClick={() => handleAIGenerate('educational')} disabled={isGeneratingAI}>
                                    {isGeneratingAI ? '...' : 'Edu'}
                                </button>
                                <button type="button" onClick={() => handleAIGenerate('viral')} disabled={isGeneratingAI}>
                                    {isGeneratingAI ? '...' : 'Viral'}
                                </button>
                            </div>
                        </div>
                    </div>
                    <form className={styles.shoutForm} onSubmit={handleCreateShout}>
                        <div className={styles.typeSelector}>
                            <button
                                type="button"
                                className={shoutType === 'text' ? styles.active : ''}
                                onClick={() => setShoutType('text')}
                            >
                                📝 Text
                            </button>
                            <button
                                type="button"
                                className={shoutType === 'image' ? styles.active : ''}
                                onClick={() => setShoutType('image')}
                            >
                                🖼️ Image
                            </button>
                            <button
                                type="button"
                                className={shoutType === 'video' ? styles.active : ''}
                                onClick={() => setShoutType('video')}
                            >
                                🎥 Video
                            </button>
                        </div>

                        <textarea
                            placeholder="What's happening?"
                            value={shoutContent}
                            onChange={(e) => setShoutContent(e.target.value)}
                            className={styles.shoutInput}
                        />

                        <div className={styles.shoutOptions}>
                            <div className={styles.option}>
                                <label>Expiry</label>
                                <select value={expiry} onChange={(e) => setExpiry(e.target.value)}>
                                    <option value="1h">1 Hour</option>
                                    <option value="3h">3 Hours</option>
                                    <option value="24h">24 Hours</option>
                                    <option value="Permanent">Permanent</option>
                                </select>
                            </div>
                            <div className={styles.option}>
                                <label>Visibility</label>
                                <select value={visibility} onChange={(e) => setVisibility(e.target.value)}>
                                    <option value="Public">Public</option>
                                    <option value="Followers">Followers Only</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className={styles.shoutBtn}>Shout it!</button>
                    </form>
                </div>

                <div className={styles.feedSection}>
                    <div className={styles.feedHeader}>
                        <h2>Global Feed</h2>
                        <div className={styles.feedTabs}>
                            <button className={styles.active}>Recent</button>
                            <button>Trending</button>
                        </div>
                    </div>

                    <div className={styles.shoutList}>
                        {isLoading ? (
                            <p>Loading feed...</p>
                        ) : shouts.length === 0 ? (
                            <p>No shouts yet. Be the first!</p>
                        ) : (
                            shouts.map(shout => (
                                <div key={shout._id} className={styles.shoutCard}>
                                    <div className={styles.shoutHeader}>
                                        <span className={styles.shoutUser}>@{shout.user?.name || 'anonymous'}</span>
                                        <span className={styles.shoutTime}>{new Date(shout.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <p className={styles.shoutText}>{shout.content}</p>
                                    <div className={styles.shoutFooter}>
                                        <button className={styles.actionBtn} onClick={() => handleLike(shout._id)}>❤️ {shout.likes?.length || 0}</button>
                                        <button className={styles.actionBtn} onClick={() => handleBoost(shout._id)}>🚀 {shout.boosts?.length || 0} Boost</button>
                                        <button className={styles.actionBtn}>💬 Comment</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shouts;
