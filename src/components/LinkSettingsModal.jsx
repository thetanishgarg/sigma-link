import React, { useState } from 'react';
import styles from './LinkSettingsModal.module.css';

const LinkSettingsModal = ({ isOpen, onClose, link, onSave, onAddThumbnail }) => {
    const [activeTab, setActiveTab] = useState('settings');

    if (!isOpen || !link) return null;

    const handleBehaviorChange = (behavior) => {
        onSave({ ...link, behavior });
    };

    const handleLayoutChange = (layout) => {
        onSave({ ...link, layout });
    };

    const getIntegrationDescription = (platformId) => {
        switch (platformId) {
            case 'calendly':
                return 'Calendly lets visitors book appointments with you directly from your Sigma.Link.';
            case 'youtube':
                return 'YouTube lets visitors watch your videos directly on your Sigma.Link.';
            case 'instagram':
                return 'Instagram lets visitors see your latest posts on your Sigma.Link.';
            case 'spotify':
                return 'Spotify lets visitors listen to your music or podcasts on your Sigma.Link.';
            default:
                return 'This integration lets visitors interact with your content directly on your Sigma.Link.';
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <div className={styles.headerTop}>
                        <h2>Link Settings</h2>
                        <button className={styles.closeBtn} onClick={onClose}>✕</button>
                    </div>
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${activeTab === 'settings' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            Link Settings
                        </button>
                        <button
                            className={`${styles.tab} ${activeTab === 'layout' ? styles.activeTab : ''}`}
                            onClick={() => setActiveTab('layout')}
                        >
                            Layout <span className={styles.newBadge}>New</span>
                        </button>
                    </div>
                </header>

                <div className={styles.content}>
                    {activeTab === 'settings' ? (
                        <div className={styles.settingsView}>
                            <h3 className={styles.linkTitle}>{link.title}</h3>
                            <p className={styles.integrationDesc}>
                                {getIntegrationDescription(link.platformId || link.id)}
                            </p>

                            <div className={styles.section}>
                                <h4>How would you like the link to behave?</h4>
                                <p className={styles.sectionHint}>When a visitor selects this link:</p>

                                <div className={styles.optionsList}>
                                    <label className={`${styles.optionItem} ${link.behavior === 'direct' ? styles.selectedOption : ''}`}>
                                        <div className={styles.radioIndicator}>
                                            <input
                                                type="radio"
                                                name="behavior"
                                                value="direct"
                                                checked={link.behavior === 'direct'}
                                                onChange={() => handleBehaviorChange('direct')}
                                            />
                                            <div className={styles.customRadio}></div>
                                        </div>
                                        <div className={styles.optionText}>
                                            <span className={styles.radioLabel}>Go directly to URL</span>
                                        </div>
                                    </label>
                                    <label className={`${styles.optionItem} ${(link.behavior === 'embed' || !link.behavior) ? styles.selectedOption : ''}`}>
                                        <div className={styles.radioIndicator}>
                                            <input
                                                type="radio"
                                                name="behavior"
                                                value="embed"
                                                checked={link.behavior === 'embed' || !link.behavior}
                                                onChange={() => handleBehaviorChange('embed')}
                                            />
                                            <div className={styles.customRadio}></div>
                                        </div>
                                        <div className={styles.optionText}>
                                            <span className={styles.radioLabel}>Embed on your Sigma.Link</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.layoutView}>
                            <div className={styles.layoutHeader}>
                                <h3>Choose a layout for your link</h3>
                            </div>

                            <div className={styles.layoutOptions}>
                                <div
                                    className={`${styles.layoutCard} ${(!link.layout || link.layout === 'classic') ? styles.activeLayout : ''}`}
                                    onClick={() => handleLayoutChange('classic')}
                                >
                                    <div className={styles.layoutCardContent}>
                                        <div className={styles.layoutRadio}>
                                            <div className={styles.customRadio}></div>
                                        </div>
                                        <div className={styles.layoutText}>
                                            <strong>Classic</strong>
                                            <span>Compact, standard button style</span>
                                        </div>
                                    </div>
                                    <div className={styles.layoutVisualClassic}>
                                        <div className={styles.classicPill}></div>
                                    </div>
                                </div>

                                <div
                                    className={`${styles.layoutCard} ${link.layout === 'featured' ? styles.activeLayout : ''}`}
                                    onClick={() => handleLayoutChange('featured')}
                                >
                                    <div className={styles.layoutCardContent}>
                                        <div className={styles.layoutRadio}>
                                            <div className={styles.customRadio}></div>
                                        </div>
                                        <div className={styles.layoutText}>
                                            <strong>Featured</strong>
                                            <span>Larger card-style layout, includes thumbnail preview</span>
                                        </div>
                                    </div>

                                    <div className={styles.featuredArea}>
                                        <div className={styles.featuredPreview}>
                                            {link.thumbnail ? (
                                                <img src={link.thumbnail} alt="Thumbnail preview" />
                                            ) : (
                                                <div className={styles.placeholderIcon}>🖼️</div>
                                            )}
                                        </div>
                                        <button
                                            className={styles.addThumbnailBtn}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onAddThumbnail();
                                            }}
                                        >
                                            Add thumbnail
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LinkSettingsModal;
