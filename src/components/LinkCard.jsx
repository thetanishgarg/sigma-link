import React from 'react';
import styles from './LinkCard.module.css';
import { 
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon, 
    PinterestIcon, LinkIcon 
} from './Icons';

// Platform icon mapping
const PLATFORM_ICONS = {
    instagram: InstagramIcon,
    youtube: YouTubeIcon,
    tiktok: TikTokIcon,
    spotify: SpotifyIcon,
    pinterest: PinterestIcon,
    website: LinkIcon,
    customWebsite: LinkIcon,
};

/**
 * LinkCard - Individual link management card for dashboard
 * Displays link info with toggle, edit, and action buttons
 */
const LinkCard = ({ link, onToggle, onDelete, onEdit, onArchive, onMove, isFirst, isLast }) => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [showSettingsModal, setShowSettingsModal] = React.useState(false);
    const [cardSettings, setCardSettings] = React.useState({
        password: '',
        expiryDate: '',
        isProtected: false,
        isExpiring: false
    });
    const { id, title, url, enabled = true, clicks = 0, platformId, thumbnail, layout } = link;

    // Get platform icon if available
    const IconComponent = PLATFORM_ICONS[platformId] || PLATFORM_ICONS[id];

    return (
        <div className={`${styles.card} ${layout === 'featured' ? styles.featuredCard : ''}`} onClick={() => onEdit?.(link)}>
            <div className={styles.dragHandle} onClick={(e) => e.stopPropagation()}>
                <button 
                    className={styles.moveBtn} 
                    onClick={() => !isFirst && onMove('up')}
                    disabled={isFirst}
                >
                    ▲
                </button>
                <div className={styles.dots}>⠿</div>
                <button 
                    className={styles.moveBtn} 
                    onClick={() => !isLast && onMove('down')}
                    disabled={isLast}
                >
                    ▼
                </button>
            </div>

            <div className={styles.cardContent}>
                <div className={styles.infoSection}>
                    <div className={styles.titleRow}>
                        <span className={styles.label}>{title}</span>
                        {layout === 'featured' && <span className={styles.featuredBadge}>Featured</span>}
                    </div>
                    <div className={styles.urlRow}>
                        <span className={styles.urlText}>{url || 'Add URL'}</span>
                    </div>

                    <div className={styles.cardToolbar}>
                        <div className={styles.toolsList}>
                             {IconComponent && (
                                <div className={styles.toolItem}>
                                    <IconComponent width={16} height={16} />
                                </div>
                            )}
                            <div className={`${styles.toolItem} ${thumbnail ? styles.hasThumbnail : ''}`}>
                                {thumbnail ? '🖼️' : '🖼️'}
                            </div>
                            <div className={styles.toolItem} onClick={() => setShowSettingsModal(true)} style={{ color: cardSettings.isProtected ? '#8129d9' : 'inherit' }}>
                                {cardSettings.isProtected ? '🔒' : '✨'}
                            </div>
                            <div className={styles.toolItem} onClick={() => setShowSettingsModal(true)} style={{ color: cardSettings.isExpiring ? '#8129d9' : 'inherit' }}>
                                {cardSettings.isExpiring ? '🕒' : '📅'}
                            </div>
                            <div className={styles.toolItem}>📊</div>
                        </div>
                        <div className={styles.clicksCount}>
                             {clicks} clicks
                        </div>
                    </div>
                </div>

                <div className={styles.previewColumn}>
                    {thumbnail ? (
                        <div className={styles.thumbnailPreview}>
                            <img src={thumbnail} alt="Preview" />
                        </div>
                    ) : (
                        layout === 'featured' && (
                            <div className={styles.thumbnailPlaceholder}>
                                <span>No img</span>
                            </div>
                        )
                    )}
                </div>

                <div className={styles.actionsSection} onClick={(e) => e.stopPropagation()}>
                    <div className={styles.topRow}>
                        <div className={styles.menuWrapper}>
                            <button 
                                className={styles.moreActionsBtn}
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                            >
                                ⋯
                            </button>
                            {isMenuOpen && (
                                <div className={styles.contextMenu}>
                                    <button onClick={() => { onArchive(); setIsMenuOpen(false); }}>📦 Archive</button>
                                    <button onClick={() => { onDelete(id); setIsMenuOpen(false); }}>🗑️ Delete</button>
                                    <button onClick={() => { setShowSettingsModal(true); setIsMenuOpen(false); }}>⚙️ Smart Settings</button>
                                    <button onClick={() => setIsMenuOpen(false)}>📋 Copy Link</button>
                                </div>
                            )}
                        </div>
                        <div 
                            className={`${styles.toggleSwitch} ${enabled ? styles.toggleOn : ''}`}
                            onClick={() => onToggle?.(id)}
                        >
                            <div className={styles.toggleKnob}></div>
                        </div>
                    </div>
                    <div className={styles.footerActions}>
                        <button className={styles.archiveBtn} onClick={() => onArchive?.()}>
                            📂
                        </button>
                        <button className={styles.trashBtn} onClick={() => onDelete?.(id)}>
                            🗑️
                        </button>
                    </div>
                </div>

                {showSettingsModal && (
                    <div className={styles.settingsOverlay} onClick={() => setShowSettingsModal(false)}>
                        <div className={styles.settingsModal} onClick={(e) => e.stopPropagation()}>
                            <h3>Smart Link Settings</h3>
                            <div className={styles.settingField}>
                                <label>Password Protection</label>
                                <div className={styles.settingInputRow}>
                                    <input 
                                        type="password" 
                                        placeholder="Enter password" 
                                        value={cardSettings.password}
                                        onChange={(e) => setCardSettings({...cardSettings, password: e.target.value, isProtected: !!e.target.value})}
                                    />
                                    {cardSettings.isProtected && <span className={styles.activeLabel}>Secure</span>}
                                </div>
                            </div>
                            <div className={styles.settingField}>
                                <label>Link Expiry</label>
                                <div className={styles.settingInputRow}>
                                    <input 
                                        type="datetime-local" 
                                        value={cardSettings.expiryDate}
                                        onChange={(e) => setCardSettings({...cardSettings, expiryDate: e.target.value, isExpiring: !!e.target.value})}
                                    />
                                    {cardSettings.isExpiring && <span className={styles.activeLabel}>Expiring</span>}
                                </div>
                            </div>
                            <button className={styles.saveSettingsBtn} onClick={() => setShowSettingsModal(false)}>Save Settings</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LinkCard;
