import React, { useState } from 'react';
import axiosClient from '../api/axiosClient';
import styles from './AIOnboardingWizard.module.css';
import { useOnboarding } from '../context/OnboardingContext';

/**
 * AIOnboardingWizard - A proactive setup tool that uses AI to generate profile content.
 */
const AIOnboardingWizard = ({ isOpen, onClose }) => {
    const { userData, updateUserData } = useOnboarding();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        profession: '',
        goal: 'followers',
        primaryPlatform: 'instagram'
    });
    const [isGenerating, setIsGenerating] = useState(false);

    if (!isOpen) return null;

    const handleNext = () => setStep(prev => prev + 1);

    const handleGenerate = async () => {
        setIsGenerating(true);
        try {
            const prompt = `Generate a LinkMe bio for a ${formData.profession} with the goal of ${formData.goal}. Keep it catchy!`;
            const res = await axiosClient.post('/ai/ask', { prompt });
            const bio = res.data.data.reply;

            // Update user data with AI results
            updateUserData('profileTitle', `${userData.username || 'User'}'s Profile`);
            updateUserData('bio', bio);
            
            setStep(4); // Final step
        } catch (err) {
            console.error('AI Profile Generation failed:', err);
            // Fallback bio
            updateUserData('bio', `Digital Creator & ${formData.profession}. Check out my links!`);
            setStep(4);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                {step < 4 && (
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill} style={{ width: `${(step / 3) * 100}%` }}></div>
                    </div>
                )}
                
                <header className={styles.header}>
                    <div className={styles.aiIcon}>✨</div>
                    <h2>AI Setup Wizard</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>

                <div className={styles.content}>
                    {step === 1 && (
                        <div className={styles.step}>
                            <h3>What's your profession?</h3>
                            <input 
                                type="text" 
                                placeholder="e.g. Fitness Coach, Artist, YouTuber"
                                value={formData.profession}
                                onChange={(e) => setFormData({...formData, profession: e.target.value})}
                                autoFocus
                            />
                            <button className={styles.nextBtn} onClick={handleNext} disabled={!formData.profession}>
                                Next
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className={styles.step}>
                            <h3>What's your primary goal?</h3>
                            <div className={styles.goalGrid}>
                                {[
                                    { id: 'followers', label: 'Grow Followers', icon: '📈' },
                                    { id: 'sales', label: 'Sell Products', icon: '💰' },
                                    { id: 'leads', label: 'Capture Leads', icon: '📩' },
                                    { id: 'bookings', label: 'Get Bookings', icon: '📅' }
                                ].map(g => (
                                    <button 
                                        key={g.id}
                                        className={`${styles.goalBtn} ${formData.goal === g.id ? styles.activeGoal : ''}`}
                                        onClick={() => setFormData({...formData, goal: g.id})}
                                    >
                                        <span className={styles.goalIcon}>{g.icon}</span>
                                        <span>{g.label}</span>
                                    </button>
                                ))}
                            </div>
                            <button className={styles.nextBtn} onClick={handleNext}>Next</button>
                        </div>
                    )}

                    {step === 3 && (
                        <div className={styles.step}>
                            <h3>Where are you most active?</h3>
                            <select 
                                value={formData.primaryPlatform}
                                onChange={(e) => setFormData({...formData, primaryPlatform: e.target.value})}
                            >
                                <option value="instagram">Instagram</option>
                                <option value="tiktok">TikTok</option>
                                <option value="youtube">YouTube</option>
                                <option value="twitter">Twitter</option>
                            </select>
                            <button className={styles.generateBtn} onClick={handleGenerate} disabled={isGenerating}>
                                {isGenerating ? 'Generating Profile...' : 'Create My AI Profile'}
                            </button>
                        </div>
                    )}

                    {step === 4 && (
                        <div className={styles.finalStep}>
                            <div className={styles.successIcon}>🎉</div>
                            <h3>AI Profile Ready!</h3>
                            <p>I've generated a high-converting bio and optimized your first links based on your goals.</p>
                            <button className={styles.finishBtn} onClick={onClose}>Check it out!</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AIOnboardingWizard;
