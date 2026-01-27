import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SelectPlatforms.module.css';
import PlatformCard from '../components/PlatformCard';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';
import { 
    InstagramIcon, YouTubeIcon, TikTokIcon, WhatsAppIcon, 
    LinkIcon, AmazonIcon, SpotifyIcon, FacebookIcon, 
    TwitterIcon, SoundCloudIcon, SnapchatIcon, PinterestIcon, 
    ThreadsIcon 
} from '../components/Icons';

const PLATFORMS = [
  { id: 'instagram', name: 'Instagram', icon: <InstagramIcon width={32} height={32} /> },
  { id: 'youtube', name: 'YouTube', icon: <YouTubeIcon width={32} height={32} /> },
  { id: 'tiktok', name: 'TikTok', icon: <TikTokIcon width={32} height={32} /> },
  { id: 'whatsapp', name: 'WhatsApp', icon: <WhatsAppIcon width={32} height={32} /> },
  { id: 'website', name: 'Website', icon: <LinkIcon width={32} height={32} /> }, // Using generic Link icon for Website
  { id: 'amazon', name: 'Amazon', icon: <AmazonIcon width={32} height={32} /> },
  { id: 'spotify', name: 'Spotify', icon: <SpotifyIcon width={32} height={32} /> },
  { id: 'facebook', name: 'Facebook', icon: <FacebookIcon width={32} height={32} /> },
  { id: 'twitter', name: 'X', icon: <TwitterIcon width={32} height={32} /> },
  { id: 'soundcloud', name: 'SoundCloud', icon: <SoundCloudIcon width={32} height={32} /> },
  { id: 'snapchat', name: 'Snapchat', icon: <SnapchatIcon width={32} height={32} /> },
  { id: 'pinterest', name: 'Pinterest', icon: <PinterestIcon width={32} height={32} /> },
  { id: 'threads', name: 'Threads', icon: <ThreadsIcon width={32} height={32} /> },
];

const MAX_SELECTION = 5;

const SelectPlatforms = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const [selectedIds, setSelectedIds] = useState([]);

    useEffect(() => {
        if (userData.selectedPlatforms) {
            setSelectedIds(userData.selectedPlatforms);
        }
    }, [userData.selectedPlatforms]);

    const handleToggle = (platform) => {
        if (selectedIds.includes(platform.id)) {
            setSelectedIds(prev => prev.filter(id => id !== platform.id));
        } else {
            if (selectedIds.length < MAX_SELECTION) {
                setSelectedIds(prev => [...prev, platform.id]);
            }
        }
    };

    const handleContinue = () => {
        updateUserData('selectedPlatforms', selectedIds);
        navigate('/add-links');
    };

    const handleSkip = () => {
        updateUserData('selectedPlatforms', []);
        navigate('/add-links');
    };
    
    const handleBack = () => {
        navigate('/select-template');
    }

    const isMaxReached = selectedIds.length >= MAX_SELECTION;

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <button onClick={handleBack} className={styles.backButton}>Back</button>
                </div>

                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBarFill}></div>
                </div>
                
                <button className={styles.skipButton} onClick={handleSkip}>Skip</button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Which platforms are you on?</h1>
                <p className={styles.subtitle}>Pick up to five to get started. You can update at any time.</p>

                <div className={styles.grid}>
                    {PLATFORMS.map(platform => (
                        <PlatformCard 
                            key={platform.id} 
                            platform={platform} 
                            selected={selectedIds.includes(platform.id)}
                            onToggle={handleToggle}
                            disabled={isMaxReached && !selectedIds.includes(platform.id)}
                        />
                    ))}
                </div>
                
                <div className={styles.limitReachedText}>
                    {isMaxReached ? "Maximum 5 platforms selected" : ""}
                </div>
            </main>

            <footer className={styles.footer}>
                 <div className={styles.continueButtonWrapper}>
                    <Button 
                        variant="primary" 
                        disabled={selectedIds.length === 0}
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

export default SelectPlatforms;
