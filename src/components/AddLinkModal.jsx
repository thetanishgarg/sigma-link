import React, { useState, useEffect } from 'react';
import styles from './AddLinkModal.module.css';

const AddLinkModal = ({ isOpen, onClose, onAdd }) => {
    const [showAllApps, setShowAllApps] = useState(false);
    const [urlInput, setUrlInput] = useState('');

    if (!isOpen) return null;

    const APP_LIST = [
        { id: 1, name: 'Threads', icon: '🧵' },
        { id: 2, name: 'WhatsApp', icon: '💬' },
        { id: 3, name: 'Snapchat', icon: '👻' },
        { id: 4, name: 'Facebook', icon: '📘' },
        { id: 5, name: 'X', icon: '𝕏' },
        { id: 6, name: 'Email', icon: '✉️' },
        { id: 7, name: 'Instagram', icon: '📸' },
        { id: 8, name: 'YouTube', icon: '▶️' },
        { id: 9, name: 'TikTok', icon: '🎵' },
        { id: 10, name: 'Spotify', icon: '🎧' },
        { id: 11, name: 'Pinterest', icon: '📌' },
        { id: 12, name: 'SoundCloud', icon: '☁️' },
        { id: 13, name: 'LinkedIn', icon: '💼' },
        { id: 14, name: 'Twitch', icon: '👾' },
        { id: 15, name: 'Discord', icon: '🎮' },
    ];

    const visibleApps = showAllApps ? APP_LIST : APP_LIST.slice(0, 6);

    const handleAddUrl = () => {
        if (!urlInput.trim()) return;
        onAdd({ title: 'Link', url: urlInput, type: 'url' });
        setUrlInput('');
        onClose();
    };

    const handleAddApp = (app) => {
        let prefix = 'https://';
        const name = app.name.toLowerCase();

        switch (name) {
            case 'whatsapp': prefix = 'https://wa.me/'; break;
            case 'threads': prefix = 'https://threads.net/@'; break;
            case 'instagram': prefix = 'https://instagram.com/'; break;
            case 'facebook': prefix = 'https://facebook.com/'; break;
            case 'x': prefix = 'https://x.com/'; break; // twitter handled as x
            case 'youtube': prefix = 'https://youtube.com/@'; break;
            case 'tiktok': prefix = 'https://tiktok.com/@'; break;
            case 'spotify': prefix = 'https://open.spotify.com/artist/'; break;
            case 'snapchat': prefix = 'https://snapchat.com/add/'; break;
            case 'linkedin': prefix = 'https://linkedin.com/in/'; break;
            case 'twitch': prefix = 'https://twitch.tv/'; break;
            case 'discord': prefix = 'https://discord.gg/'; break;
            case 'email': prefix = 'mailto:'; break;
            default: prefix = `https://${name}.com/`;
        }

        setUrlInput(prefix);
        // Optionally logic to focus the input could go here if we had a ref
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <h2>Enter URL or Browse Apps</h2>
                    <button className={styles.closeBtn} onClick={onClose}>✕</button>
                </header>

                <div className={styles.searchSection}>
                    <div className={styles.inputWrapper}>
                        <input
                            type="text"
                            placeholder="URL or App"
                            className={styles.searchInput}
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddUrl()}
                        />
                    </div>
                    <button className={styles.addBtn} onClick={handleAddUrl}>Add</button>
                </div>

                <div className={styles.modalBody}>
                    <div className={styles.realContent}>
                        <div className={styles.appsList}>
                            {visibleApps.map(app => (
                                <div key={app.id} className={styles.appItem} onClick={() => handleAddApp(app)} style={{ cursor: 'pointer' }}>
                                    <div className={styles.appIcon}>{app.icon}</div>
                                    <span>{app.name}</span>
                                </div>
                            ))}
                        </div>

                        {!showAllApps && (
                            <>
                                <h3 className={styles.sectionTitle}>New to try</h3>
                                <div className={styles.cardsGrid}>
                                    <div className={styles.appCard}>
                                        <div className={styles.appCardImage} style={{ background: '#f5f5f5' }}>🖼️</div>
                                        <div className={styles.appCardInfo}>
                                            <h4>Tip Jar</h4>
                                            <p>Collect payments</p>
                                        </div>
                                    </div>
                                    <div className={styles.appCard} onClick={() => { onAdd({ title: 'Join Newsletter', url: 'https://newsletter.com', type: 'lead_capture' }); onClose(); }}>
                                        <div className={styles.appCardImage} style={{ background: '#f5f5f5' }}>📧</div>
                                        <div className={styles.appCardInfo}>
                                            <h4>Newsletter</h4>
                                            <p>Collect emails</p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <footer className={styles.footer}>
                    <span
                        className={styles.viewAllLink}
                        onClick={() => setShowAllApps(!showAllApps)}
                        style={{ cursor: 'pointer' }}
                    >
                        {showAllApps ? 'View less' : 'View all apps →'}
                    </span>
                </footer>
            </div>
        </div>
    );
};

export default AddLinkModal;
