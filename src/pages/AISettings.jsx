import React, { useState } from 'react';
import styles from './AISettings.module.css';
import axiosClient from '../api/axiosClient';
import { useAI } from '../context/AIContext';

/**
 * AISettings - Creators can configure their AI Agent's personality and behavior.
 */
const AISettings = () => {
    const { aiPersona, setAiPersona } = useAI();
    const [isLoading, setIsLoading] = useState(true);
    const [hub, setHub] = useState(null);
    const [settings, setSettings] = useState({
        enableAI: true,
        leadCapture: true,
        salesAggressiveness: 'medium', // low, medium, high
        tone: aiPersona,
        language: 'English'
    });

    React.useEffect(() => {
        const fetchHub = async () => {
            try {
                const res = await axiosClient.get('/hubs');
                if (res.data.data.length > 0) {
                    const currentHub = res.data.data[0];
                    setHub(currentHub);
                    setSettings(prev => ({
                        ...prev,
                        enableAI: currentHub.aiAssistantEnabled !== undefined ? currentHub.aiAssistantEnabled : true
                    }));
                }
            } catch (err) {
                console.error('Failed to fetch settings:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchHub();
    }, []);

    const handleSave = async () => {
        if (!hub) return;
        try {
            await axiosClient.put(`/hubs/${hub._id}`, {
                aiAssistantEnabled: settings.enableAI
            });
            setAiPersona(settings.tone);
            alert('AI Settings saved successfully! ✨');
        } catch (err) {
            console.error('Failed to save AI settings:', err);
            alert('Failed to save settings.');
        }
    };

    return (
        <div className={styles.settingsLayout}>
            <div className={styles.contentWrapper}>
                <header className={styles.header}>
                    <h1>AI Agent Settings</h1>
                    <p>Configure how your digital manager interacts with your visitors.</p>
                </header>

                <div className={styles.settingsGrid}>
                    <section className={styles.card}>
                        <h3>Global Controls</h3>
                        <div className={styles.settingRow}>
                            <div className={styles.settingInfo}>
                                <label>Enable AI Agent</label>
                                <span>Turn the AI chat bubble on or off on your profile.</span>
                            </div>
                            <div className={`${styles.toggle} ${settings.enableAI ? styles.on : ''}`} onClick={() => setSettings({...settings, enableAI: !settings.enableAI})}>
                                <div className={styles.knob}></div>
                            </div>
                        </div>
                        <div className={styles.settingRow}>
                            <div className={styles.settingInfo}>
                                <label>Lead Capture</label>
                                <span>AI will automatically ask for emails to generate leads.</span>
                            </div>
                            <div className={`${styles.toggle} ${settings.leadCapture ? styles.on : ''}`} onClick={() => setSettings({...settings, leadCapture: !settings.leadCapture})}>
                                <div className={styles.knob}></div>
                            </div>
                        </div>
                    </section>

                    <section className={styles.card}>
                        <h3>AI Personality</h3>
                        <div className={styles.settingRow}>
                            <label>Agent Tone</label>
                            <select 
                                value={settings.tone} 
                                onChange={(e) => setSettings({...settings, tone: e.target.value})}
                            >
                                <option value="friendly">Friendly & Helpful</option>
                                <option value="professional">Professional & Direct</option>
                                <option value="sales">Sales-Focused & Assertive</option>
                            </select>
                        </div>
                        <div className={styles.settingRow}>
                            <label>Sales Aggressiveness</label>
                            <div className={styles.radioGroup}>
                                {['low', 'medium', 'high'].map(level => (
                                    <button 
                                        key={level}
                                        className={settings.salesAggressiveness === level ? styles.activeRadio : ''}
                                        onClick={() => setSettings({...settings, salesAggressiveness: level})}
                                    >
                                        {level.charAt(0).toUpperCase() + level.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className={styles.card}>
                        <h3>Language & Limits</h3>
                        <div className={styles.settingRow}>
                            <label>Primary Language</label>
                            <select value={settings.language} onChange={(e) => setSettings({...settings, language: e.target.value})}>
                                <option value="English">English</option>
                                <option value="Spanish">Spanish</option>
                                <option value="French">French</option>
                                <option value="German">German</option>
                            </select>
                        </div>
                    </section>
                </div>

                <footer className={styles.footer}>
                    <button className={styles.saveBtn} onClick={handleSave}>Save Changes</button>
                </footer>
            </div>
        </div>
    );
};

export default AISettings;
