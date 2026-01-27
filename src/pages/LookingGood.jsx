import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './LookingGood.module.css';
import MobilePreview from '../components/MobilePreview';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';

const LookingGood = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleContinueBuilding = async () => {
        setLoading(true);
        setError('');

        try {
            // 1. User is already registered
            if (userData.profileTitle || userData.username) {
                try {
                    await axiosClient.put('/auth/updatedetails', {
                        name: (userData.profileTitle || userData.username).trim()
                    });
                } catch (updateErr) {
                    console.warn('Failed to update user details:', updateErr);
                    // Continue anyway, this is not critical
                }
            }

            // 2. Create Hub (Profile)
            let hubId;
            const slug = userData.username || `user-${Date.now()}`;

            // Determine theme from template or defaults
            let themeConfig = {
                backgroundColor: userData.theme === 'air-black' ? '#000000' : '#FFFFFF',
                textColor: userData.theme === 'air-black' ? '#FFFFFF' : '#000000',
                accentColor: userData.accentColor || '#8129d9'
            };

            if (userData.selectedTemplate) {
                themeConfig = {
                    backgroundColor: userData.selectedTemplate.backgroundColor,
                    textColor: userData.selectedTemplate.textColor,
                    accentColor: userData.selectedTemplate.accentColor || themeConfig.accentColor,
                    // If template has specific ID or other props, we might want to save them
                    id: userData.selectedTemplate.theme || 'custom'
                };
            }

            try {
                const hubRes = await axiosClient.post('/hubs', {
                    title: userData.profileTitle || userData.username || 'My Hub',
                    description: userData.bio || '',
                    slug: slug,
                    theme: themeConfig
                });
                hubId = hubRes.data.data._id;
            } catch (hubErr) {
                // If hub already exists (duplicate slug), fetch it
                const errorString = hubErr.response?.data?.error || '';
                if (errorString.toLowerCase().includes('duplicate') || errorString.includes('E11000')) {
                    // Try to find the existing hub with this slug
                    try {
                        const hubsRes = await axiosClient.get('/hubs');
                        const existingHub = hubsRes.data.data.find(h => h.slug === slug);
                        if (existingHub) {
                            hubId = existingHub._id;
                        } else {
                            // If we can't find it by slug, maybe just take the first one?
                            // Or rethrow error
                            throw hubErr;
                        }
                    } catch (fetchErr) {
                        throw hubErr; // Throw original error if we can't recover
                    }
                } else {
                    throw hubErr;
                }
            }

            if (!hubId) throw new Error('Failed to create or retrieve Hub ID');

            // 3. Create Links
            const platforms = Object.keys(userData.links || {});
            for (const platform of platforms) {
                let url = userData.links[platform];
                if (url) {
                    if (!url.startsWith('http://') && !url.startsWith('https://')) {
                        if (!url.includes('.')) {
                            // Handle username-only inputs logic (kept same as before)
                            if (platform === 'instagram') url = `https://instagram.com/${url}`;
                            else if (platform === 'twitter') url = `https://twitter.com/${url}`;
                            else if (platform === 'tiktok') url = `https://tiktok.com/@${url}`;
                            else if (platform === 'youtube') url = `https://youtube.com/@${url}`;
                            else if (platform === 'github') url = `https://github.com/${url}`;
                            else if (platform === 'linkedin') url = `https://linkedin.com/in/${url}`;
                            else url = `https://${url}`;
                        } else {
                            url = `https://${url}`;
                        }
                    }

                    // Deriving proper title
                    let label = platform.charAt(0).toUpperCase() + platform.slice(1);
                    if (platform === 'customWebsite') {
                        try {
                            const hostname = new URL(url).hostname;
                            label = hostname.replace('www.', '').split('.')[0];
                            label = label.charAt(0).toUpperCase() + label.slice(1);
                        } catch (e) {
                            label = 'Website';
                        }
                    }

                    try {
                        await axiosClient.post(`/hubs/${hubId}/links`, {
                            label: label,
                            url: url
                        });
                    } catch (linkErr) {
                        console.warn(`Failed to add link for ${platform}:`, linkErr);
                        // Continue adding other links
                    }
                }
            }

            // 4. Create Suggested Links
            if (userData.suggestedLinks && Array.isArray(userData.suggestedLinks)) {
                for (const link of userData.suggestedLinks) {
                    try {
                        await axiosClient.post(`/hubs/${hubId}/links`, {
                            label: link.title,
                            url: link.url
                        });
                    } catch (linkErr) {
                        console.warn(`Failed to add suggested link ${link.title}:`, linkErr);
                    }
                }
            }

            // Mark onboarding as complete locally
            updateUserData('onboardingComplete', true);
            localStorage.setItem('onboardingComplete', 'true');

            // Redirect to success/verification screen
            navigate('/check-inbox');
        } catch (err) {
            console.error('Final onboarding step failed:', err);
            const errorMsg = err.response?.data?.error || err.message || 'Failed to save your profile. Please try again.';
            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.pageContainer}>
            <main className={styles.main}>
                <h1 className={styles.title}>Looking good!</h1>
                <p className={styles.subtitle}>
                    Your Sigma.Link is off to a great start.<br />
                    Continue building to make it even better.
                </p>

                {error && <p className={styles.errorText}>{error}</p>}

                <div className={styles.previewWrapper}>
                    <MobilePreview userData={userData} />
                </div>
            </main>

            <footer className={styles.footer}>
                <div className={styles.continueButtonWrapper}>
                    <Button
                        variant="primary"
                        onClick={handleContinueBuilding}
                        disabled={loading}
                        style={{ backgroundColor: '#7839EE', color: 'white' }}
                    >
                        {loading ? 'Saving...' : 'Continue building'}
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default LookingGood;
