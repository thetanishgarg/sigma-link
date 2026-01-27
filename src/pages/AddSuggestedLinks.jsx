import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddSuggestedLinks.module.css';
import SuggestedLinkCard from '../components/SuggestedLinkCard';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';
import { SnapchatIcon } from '../components/Icons';

/**
 * AddSuggestedLinks - Screen 8
 * Suggests additional links based on user's selected platforms and entered data.
 */
const AddSuggestedLinks = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const [addedLinks, setAddedLinks] = useState([]);

    // Generate suggested links based on user data
    const suggestedLinks = useMemo(() => {
        const suggestions = [];
        const platforms = userData.selectedPlatforms || [];
        const links = userData.links || {};

        // Generate suggestions based on selected platforms
        platforms.forEach(platformId => {
            const username = links[platformId];
            if (username) {
                // Create a mock "found" link for each platform with username
                if (platformId === 'snapchat') {
                    suggestions.push({
                        id: `suggested_${platformId}`,
                        title: 'Blackened',
                        url: `https://www.snapchat.com/add/${username}`,
                        platformIcon: <SnapchatIcon width={14} height={14} />,
                        platformId,
                    });
                }
            }
        });

        // If no suggestions from platforms, show nothing or specific fallback if needed
        if (suggestions.length === 0) {
            // Intentionally empty to avoid dummy data
        }

        return suggestions;
    }, [userData]);

    const handleAddLink = (link) => {
        if (addedLinks.includes(link.id)) {
            setAddedLinks(prev => prev.filter(id => id !== link.id));
        } else {
            setAddedLinks(prev => [...prev, link.id]);
        }
    };

    const handleBuildLinktree = () => {
        // Save added suggested links to context
        const selectedSuggestedLinks = suggestedLinks.filter(link =>
            addedLinks.includes(link.id)
        );
        updateUserData('suggestedLinks', selectedSuggestedLinks);
        navigate('/looking-good');
    };

    const handleSkip = () => {
        updateUserData('suggestedLinks', []);
        navigate('/looking-good');
    };

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBarFill}></div>
                </div>

                <button className={styles.skipButton} onClick={handleSkip}>Skip</button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Add suggested links</h1>
                <p className={styles.subtitle}>
                    We found a few more links across the web, based on your accounts
                </p>

                <div className={styles.linksList}>
                    {suggestedLinks.length > 0 ? (
                        suggestedLinks.map(link => (
                            <SuggestedLinkCard
                                key={link.id}
                                link={link}
                                isAdded={addedLinks.includes(link.id)}
                                onAdd={handleAddLink}
                            />
                        ))
                    ) : (
                        <div className={styles.emptyState}>
                            No additional links found
                        </div>
                    )}
                </div>
            </main>

            <footer className={styles.footer}>
                <div className={styles.continueButtonWrapper}>
                    <Button
                        variant="primary"
                        onClick={handleBuildLinktree}
                        style={{ backgroundColor: '#7839EE', color: 'white' }}
                    >
                        Build my Sigma.Link
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default AddSuggestedLinks;
