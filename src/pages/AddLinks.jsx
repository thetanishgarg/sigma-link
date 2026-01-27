import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddLinks.module.css';
import PlatformInput from '../components/PlatformInput';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, WhatsAppIcon,
    LinkIcon, AmazonIcon, SpotifyIcon, FacebookIcon,
    TwitterIcon, SoundCloudIcon, SnapchatIcon, PinterestIcon,
    ThreadsIcon
} from '../components/Icons';

// Platform configuration with placeholder text
const PLATFORM_CONFIG = {
    instagram: { name: 'Instagram', icon: <InstagramIcon width={28} height={28} />, placeholder: 'Instagram username' },
    youtube: { name: 'YouTube', icon: <YouTubeIcon width={28} height={28} />, placeholder: 'YouTube username' },
    tiktok: { name: 'TikTok', icon: <TikTokIcon width={28} height={28} />, placeholder: 'TikTok username' },
    whatsapp: { name: 'WhatsApp', icon: <WhatsAppIcon width={28} height={28} />, placeholder: 'WhatsApp number' },
    website: { name: 'Website', icon: <LinkIcon width={28} height={28} />, placeholder: 'Website URL' },
    amazon: { name: 'Amazon', icon: <AmazonIcon width={28} height={28} />, placeholder: 'Amazon store URL' },
    spotify: { name: 'Spotify', icon: <SpotifyIcon width={28} height={28} />, placeholder: 'Spotify URL' },
    facebook: { name: 'Facebook', icon: <FacebookIcon width={28} height={28} />, placeholder: 'Facebook username' },
    twitter: { name: 'X', icon: <TwitterIcon width={28} height={28} />, placeholder: 'X username' },
    soundcloud: { name: 'SoundCloud', icon: <SoundCloudIcon width={28} height={28} />, placeholder: 'SoundCloud URL' },
    snapchat: { name: 'Snapchat', icon: <SnapchatIcon width={28} height={28} />, placeholder: 'Snapchat username' },
    pinterest: { name: 'Pinterest', icon: <PinterestIcon width={28} height={28} />, placeholder: 'Pinterest username' },
    threads: { name: 'Threads', icon: <ThreadsIcon width={28} height={28} />, placeholder: 'Threads username' },
};

const AddLinks = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();

    // Initialize links state from context or empty
    const [links, setLinks] = useState(userData.links || {});
    const [customLink, setCustomLink] = useState('');

    // Get selected platforms from context
    const selectedPlatforms = userData.selectedPlatforms || [];

    const handleLinkChange = (platformId, value) => {
        setLinks(prev => ({
            ...prev,
            [platformId]: value
        }));
    };

    const handleContinue = () => {
        // Save all links including custom link
        const allLinks = { ...links };
        if (customLink.trim()) {
            allLinks.customWebsite = customLink.trim();
        }
        updateUserData('links', allLinks);
        navigate('/profile-details'); // Go directly to profile details
    };

    const handleSkip = () => {
        updateUserData('links', {});
        navigate('/profile-details'); // Go directly to profile details
    };

    const handleBack = () => {
        navigate('/select-platforms');
    };

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <button onClick={handleBack} className={styles.backButton}>Back</button>

                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBarFill}></div>
                </div>

                <button className={styles.skipButton} onClick={handleSkip}>Skip</button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Add your links</h1>
                <p className={styles.subtitle}>Complete the fields below to add your content to your new Sigma.Link.</p>

                {/* Dynamic Platform Inputs - Only show if platforms were selected */}
                {selectedPlatforms.length > 0 && (
                    <div className={styles.section}>
                        <h2 className={styles.sectionTitle}>Your selections</h2>
                        {selectedPlatforms.map(platformId => {
                            const config = PLATFORM_CONFIG[platformId];
                            if (!config) return null;
                            return (
                                <PlatformInput
                                    key={platformId}
                                    platform={{ id: platformId, ...config }}
                                    value={links[platformId] || ''}
                                    onChange={handleLinkChange}
                                    placeholder={config.placeholder}
                                />
                            );
                        })}
                    </div>
                )}

                {/* Custom Links Section - Always visible */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Add your own links</h2>
                    <PlatformInput
                        platform={{ id: 'customWebsite', name: 'Website', icon: <LinkIcon width={28} height={28} /> }}
                        value={customLink}
                        onChange={(id, val) => setCustomLink(val)}
                        placeholder="Website URL"
                    />
                </div>
            </main>

            <footer className={styles.footer}>
                <div className={styles.continueButtonWrapper}>
                    <Button
                        variant="primary"
                        onClick={handleContinue}
                        style={{ backgroundColor: '#7839EE', color: 'white' }}
                    >
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default AddLinks;
