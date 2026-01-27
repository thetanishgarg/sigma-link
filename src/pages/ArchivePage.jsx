import React from 'react';
import styles from './ArchivePage.module.css';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';

const ArchivePage = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const { archive = [] } = userData;

    const handleRestore = (item) => {
        // Logic to move item back to dashboard
        if (item.type === 'link') {
            const currentLinks = userData.links || {};
            const newLinks = { ...currentLinks, [item.platformId || item.id]: item.url };
            updateUserData('links', newLinks);
            
            const currentPlatforms = userData.selectedPlatforms || [];
            if (item.platformId && !currentPlatforms.includes(item.platformId)) {
                updateUserData('selectedPlatforms', [...currentPlatforms, item.platformId]);
            }
        } else if (item.type === 'collection') {
            const currentCollections = userData.collections || [];
            updateUserData('collections', [...currentCollections, item]);
        }

        // Remove from archive
        const newArchive = archive.filter(a => a.id !== item.id);
        updateUserData('archive', newArchive);
    };

    const handleDeletePermanent = (id) => {
        const newArchive = archive.filter(a => a.id !== id);
        updateUserData('archive', newArchive);
    };

    return (
        <div className={styles.archiveLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.header}>
                    <button className={styles.backBtn} onClick={() => navigate('/dashboard')}>
                        ← Back to Dashboard
                    </button>
                    <h1>Archive</h1>
                    <p className={styles.subtitle}>View, restore, or permanently delete items you've archived.</p>
                </div>

                <div className={styles.archiveList}>
                    {archive.length === 0 ? (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIcon}>📂</div>
                            <h3>Your archive is empty</h3>
                            <p>Items you archive from your dashboard will appear here.</p>
                            <button className={styles.returnBtn} onClick={() => navigate('/dashboard')}>
                                Go to Dashboard
                            </button>
                        </div>
                    ) : (
                        archive.map(item => (
                            <div key={item.id} className={styles.archiveCard}>
                                <div className={styles.itemIcon}>
                                    {item.type === 'link' ? '🔗' : '📁'}
                                </div>
                                <div className={styles.itemInfo}>
                                    <h4 className={styles.itemName}>{item.title || item.name}</h4>
                                    <span className={styles.itemType}>{item.type}</span>
                                </div>
                                <div className={styles.actions}>
                                    <button className={styles.restoreBtn} onClick={() => handleRestore(item)}>Restore</button>
                                    <button className={styles.deleteBtn} onClick={() => handleDeletePermanent(item.id)}>Delete Permanently</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArchivePage;
