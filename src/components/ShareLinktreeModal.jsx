import React, { useState, useEffect } from 'react';
import styles from './ShareLinktreeModal.module.css';

// Social share options
const SHARE_OPTIONS = [
    { id: 'copy', icon: '🔗', label: 'Copy Sigma.Link' },
    { id: 'twitter', icon: '𝕏', label: 'X' },
    { id: 'facebook', icon: 'f', label: 'Facebook', color: '#1877F2' },
    { id: 'whatsapp', icon: '📱', label: 'WhatsApp', color: '#25D366' },
    { id: 'linkedin', icon: 'in', label: 'LinkedIn', color: '#0077B5' },
    { id: 'messenger', icon: '💬', label: 'Messenger', color: '#0099FF' },
    { id: 'snapchat', icon: '👻', label: 'Snap', color: '#FFFC00' },
];

// Avatar gradients
const AVATAR_GRADIENTS = {
    avatar1: 'linear-gradient(135deg, #00CED1, #1E90FF)',
    avatar2: 'linear-gradient(135deg, #DC143C, #FF1493)',
    avatar3: 'linear-gradient(135deg, #32CD32, #FFD700)',
    default: 'linear-gradient(135deg, #FFB6C1, #FFD700, #87CEEB)',
};

/**
 * ShareLinktreeModal - Centered modal for sharing a Sigma.Link profile.
 */
const ShareLinktreeModal = ({ isOpen, onClose, userData }) => {
    const [copied, setCopied] = useState(false);

    const {
        username = 'user',
        profileTitle = 'User',
        profileImage = 'avatar1',
    } = userData || {};

    const linktreeUrl = `https://linktr.ee/${username}`;

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(linktreeUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleShare = (platform) => {
        const encodedUrl = encodeURIComponent(linktreeUrl);
        const text = encodeURIComponent(`Check out ${profileTitle}'s Sigma.Link!`);

        const shareUrls = {
            twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
            whatsapp: `https://wa.me/?text=${text}%20${encodedUrl}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            messenger: `https://www.facebook.com/dialog/send?link=${encodedUrl}&app_id=291494419107518`,
            snapchat: `https://www.snapchat.com/scan?attachmentUrl=${encodedUrl}`,
        };

        if (platform === 'copy') {
            handleCopy();
        } else if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        }
    };

    if (!isOpen) return null;

    const isCustomImage = profileImage && profileImage.startsWith('data:');
    const avatarStyle = isCustomImage
        ? { backgroundImage: `url(${profileImage})`, backgroundSize: 'cover' }
        : { background: AVATAR_GRADIENTS[profileImage] || AVATAR_GRADIENTS.default };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <span></span>
                    <h2>Share Sigma.Link</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>

                {/* Profile Card */}
                <div className={styles.profileCard}>
                    <div className={styles.profileAvatar} style={avatarStyle}>
                        {!isCustomImage && <span>{profileTitle.charAt(0).toUpperCase()}</span>}
                    </div>
                    <h3 className={styles.profileName}>{profileTitle}</h3>
                    <p className={styles.profileHandle}>✳ /{username}</p>
                </div>

                {/* Share Options */}
                <div className={styles.shareOptions}>
                    {SHARE_OPTIONS.map(option => (
                        <button
                            key={option.id}
                            className={styles.shareBtn}
                            onClick={() => handleShare(option.id)}
                        >
                            <div
                                className={styles.shareIcon}
                                style={option.color ? { background: option.color } : {}}
                            >
                                {option.id === 'copy' && copied ? '✓' : option.icon}
                            </div>
                            <span className={styles.shareLabel}>
                                {option.id === 'copy' && copied ? 'Copied!' : option.label}
                            </span>
                        </button>
                    ))}
                </div>

                <div className={styles.divider}></div>

                {/* Promo Section */}
                <div className={styles.promoSection}>
                    <h4>Join {username} on Sigma.Link</h4>
                    <p>Get your own free Sigma.Link. The only link in bio trusted by 50M+ people.</p>

                    <div className={styles.ctaButtons}>
                        <button className={styles.primaryBtn}>Sign up free</button>
                        <button className={styles.secondaryBtn}>Find out more</button>
                    </div>
                </div>

                {/* Footer */}
                <div className={styles.footer}>
                    <button className={styles.reportBtn}>🚩 Report Sigma.Link</button>
                </div>
            </div>
        </div>
    );
};

export default ShareLinktreeModal;
