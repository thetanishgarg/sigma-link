import React, { useState, useEffect } from 'react';
import styles from './SocialIconsModal.module.css';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, LinkIcon,
    ThreadsIcon, WhatsAppIcon, SnapchatIcon, SoundCloudIcon, EmailIcon
} from './Icons';

// Available social platforms for adding
const SOCIAL_PLATFORMS = [
    { id: 'instagram', name: 'Instagram', Icon: InstagramIcon },
    { id: 'youtube', name: 'YouTube', Icon: YouTubeIcon },
    { id: 'tiktok', name: 'TikTok', Icon: TikTokIcon },
    { id: 'threads', name: 'Threads', Icon: ThreadsIcon },
    { id: 'email', name: 'Email', Icon: EmailIcon },
    { id: 'facebook', name: 'Facebook', Icon: FacebookIcon },
    { id: 'twitter', name: 'X', Icon: TwitterIcon },
    { id: 'whatsapp', name: 'WhatsApp', Icon: WhatsAppIcon },
    { id: 'snapchat', name: 'Snapchat', Icon: SnapchatIcon },
    { id: 'pinterest', name: 'Pinterest', Icon: PinterestIcon },
    { id: 'spotify', name: 'Spotify', Icon: SpotifyIcon },
    { id: 'soundcloud', name: 'SoundCloud', Icon: SoundCloudIcon },
    { id: 'website', name: 'Website', Icon: LinkIcon },
];

/**
 * SocialIconsModal - Modal for managing social icons.
 */
const SocialIconsModal = ({ isOpen, onClose, socialIcons = [], onSave, currentPosition = 'top' }) => {
    const [icons, setIcons] = useState([]);
    const [position, setPosition] = useState(currentPosition);
    const [draggedIndex, setDraggedIndex] = useState(null);
    const [editingIcon, setEditingIcon] = useState(null);
    const [showSelector, setShowSelector] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [setupPlatform, setSetupPlatform] = useState(null);
    const [platformUrl, setPlatformUrl] = useState('');

    useEffect(() => {
        if (isOpen) {
            // Initialize icons from props
            const activeIcons = socialIcons.map(id => {
                const platform = SOCIAL_PLATFORMS.find(p => p.id === id);
                return {
                    ...(platform || { id, name: id.charAt(0).toUpperCase() + id.slice(1), Icon: LinkIcon }),
                    enabled: true,
                    url: '', // Mock URL
                };
            });
            setIcons(activeIcons);
            setPosition(currentPosition);
        }
    }, [isOpen, socialIcons, currentPosition]);

    const handleToggle = (id) => {
        const updated = icons.filter(icon => icon.id !== id);
        // In a real app, 'toggle off' might just mean disabling, but here we'll remove from enabled list
        setIcons(updated);
        notifyUpdate(updated, position);
    };

    const notifyUpdate = (updatedIcons, pos) => {
        const enabledIds = updatedIcons.filter(i => i.enabled).map(i => i.id);
        onSave(enabledIds, pos);
    };

    const handlePositionChange = (pos) => {
        setPosition(pos);
        notifyUpdate(icons, pos);
    };

    // Drag and Drop Logic
    const onDragStart = (e, index) => {
        setDraggedIndex(index);
    };

    const onDragOver = (index) => {
        if (draggedIndex === null || draggedIndex === index) return;

        const newIcons = [...icons];
        const itemToMove = newIcons.splice(draggedIndex, 1)[0];
        newIcons.splice(index, 0, itemToMove);

        setDraggedIndex(index);
        setIcons(newIcons);
    };

    const onDragEnd = () => {
        setDraggedIndex(null);
        notifyUpdate(icons, position);
    };

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                if (setupPlatform) setSetupPlatform(null);
                else if (showSelector) setShowSelector(false);
                else onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose, setupPlatform, showSelector]);

    const handleAddClick = () => {
        setShowSelector(true);
        setSearchTerm('');
    };

    const handleSelectPlatform = (platform) => {
        setSetupPlatform(platform);
        setPlatformUrl('');
    };

    const handleSavePlatform = () => {
        if (!setupPlatform) return;

        const newIcon = { ...setupPlatform, enabled: true, url: platformUrl };
        const updated = [...icons, newIcon];
        setIcons(updated);
        setSetupPlatform(null);
        setShowSelector(false);
        notifyUpdate(updated, position);
    };

    const handleEditIcon = (icon) => {
        setEditingIcon(icon);
        setPlatformUrl(icon.url || '');
    };

    const handleSaveEdit = () => {
        if (!editingIcon) return;
        const updated = icons.map(i =>
            i.id === editingIcon.id ? { ...i, url: platformUrl } : i
        );
        setIcons(updated);
        setEditingIcon(null);
        notifyUpdate(updated, position);
    };

    if (!isOpen) return null;

    const filteredPlatforms = SOCIAL_PLATFORMS.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !icons.find(i => i.id === p.id)
    );

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <h2>Social icons</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>

                <div className={styles.scrollContent}>
                    <div className={styles.intro}>
                        <p>Add your social profiles, email and more as linked icons on your Sigma.Link.</p>
                    </div>

                    <div className={styles.iconsList}>
                        {icons.map((icon, index) => (
                            <div
                                key={icon.id}
                                className={`${styles.iconRow} ${draggedIndex === index ? styles.dragging : ''}`}
                                onDragOver={() => onDragOver(index)}
                            >
                                <span
                                    className={styles.dragHandle}
                                    draggable
                                    onDragStart={(e) => onDragStart(e, index)}
                                    onDragEnd={onDragEnd}
                                >
                                    <span className={styles.dots}>⠿</span>
                                </span>
                                <div className={styles.iconInfo}>
                                    <div className={styles.iconBox}>
                                        <icon.Icon width={20} height={20} />
                                    </div>
                                    <span className={styles.platformName}>{icon.name}</span>
                                </div>
                                <div className={styles.rowActions}>
                                    <button
                                        className={styles.editBtn}
                                        onClick={() => handleEditIcon(icon)}
                                    >
                                        ✏️
                                    </button>
                                    <label className={styles.toggle}>
                                        <input
                                            type="checkbox"
                                            checked={icon.enabled}
                                            onChange={() => handleToggle(icon.id)}
                                        />
                                        <span className={styles.slider}></span>
                                    </label>
                                </div>
                            </div>
                        ))}
                        {icons.length === 0 && (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>✨</div>
                                <p>No social icons added yet. Click below to start.</p>
                            </div>
                        )}
                    </div>

                    <div className={styles.divider}></div>

                    <div className={styles.positionSection}>
                        <h3>Social icon position</h3>
                        <div className={styles.positionSelector}>
                            <button
                                className={`${styles.posBtn} ${position === 'top' ? styles.active : ''}`}
                                onClick={() => handlePositionChange('top')}
                            >
                                <div className={styles.posIcon}>▤</div>
                                <span>Top</span>
                            </button>
                            <button
                                className={`${styles.posBtn} ${position === 'bottom' ? styles.active : ''}`}
                                onClick={() => handlePositionChange('bottom')}
                            >
                                <div className={styles.posIcon} style={{ transform: 'rotate(180deg)' }}>▤</div>
                                <span>Bottom</span>
                            </button>
                        </div>
                    </div>
                </div>

                <footer className={styles.footer}>
                    <button className={styles.analyticsBtn}>
                        See analytics
                    </button>
                    <button className={styles.addBtn} onClick={handleAddClick}>
                        + Add social icon
                    </button>
                </footer>

                {/* Platform Selector View */}
                {showSelector && (
                    <div className={styles.selectorOverlay}>
                        <div className={styles.selectorHeader}>
                            <button className={styles.backBtn} onClick={() => setShowSelector(false)}>←</button>
                            <h3>Add social icon</h3>
                            <button className={styles.closeBtnSmall} onClick={() => setShowSelector(false)}>✕</button>
                        </div>

                        <div className={styles.searchBox}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search"
                                className={styles.searchInput}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                autoFocus
                            />
                        </div>

                        <div className={styles.selectorList}>
                            {filteredPlatforms.map(platform => (
                                <div
                                    key={platform.id}
                                    className={styles.selectorItem}
                                    onClick={() => handleSelectPlatform(platform)}
                                >
                                    <div className={styles.selectorItemLeft}>
                                        <platform.Icon width={24} height={24} />
                                        <span>{platform.name}</span>
                                    </div>
                                    <span className={styles.arrowRight}>›</span>
                                </div>
                            ))}
                            {filteredPlatforms.length === 0 && (
                                <div className={styles.noResults}>No platforms found matching "{searchTerm}"</div>
                            )}
                        </div>
                    </div>
                )}

                {/* Setup / Edit URL View */}
                {(setupPlatform || editingIcon) && (
                    <div className={styles.selectorOverlay}>
                        <div className={styles.selectorHeader}>
                            <button
                                className={styles.backBtn}
                                onClick={() => setupPlatform ? setSetupPlatform(null) : setEditingIcon(null)}
                            >
                                ←
                            </button>
                            <h3>{(setupPlatform || editingIcon).name}</h3>
                            <button className={styles.closeBtnSmall} onClick={() => {
                                setSetupPlatform(null);
                                setEditingIcon(null);
                                if (setupPlatform) setShowSelector(false);
                            }}>✕</button>
                        </div>

                        <div className={styles.setupContent}>
                            <div className={styles.setupField}>
                                <label>{(setupPlatform || editingIcon).name} URL / Username</label>
                                <input
                                    type="text"
                                    placeholder={(setupPlatform || editingIcon).id === 'email' ? 'your@email.com' : `https://${(setupPlatform || editingIcon).id}.com/username`}
                                    className={styles.setupInput}
                                    value={platformUrl}
                                    onChange={(e) => setPlatformUrl(e.target.value)}
                                    autoFocus
                                />
                                <p className={styles.setupHint}>
                                    People will be directed to this URL when they click the icon.
                                </p>
                            </div>
                        </div>

                        <footer className={styles.setupFooter}>
                            <button
                                className={styles.saveBtnFull}
                                onClick={setupPlatform ? handleSavePlatform : handleSaveEdit}
                                disabled={!platformUrl.trim()}
                            >
                                Save
                            </button>
                        </footer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SocialIconsModal;
