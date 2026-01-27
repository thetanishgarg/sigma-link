import React, { useState } from 'react';
import styles from './TopBar.module.css';

const TopBar = ({ username, onShareClick }) => {
    const [copied, setCopied] = useState(false);
    const domain = window.location.origin;
    const linktreeUrl = `${domain.replace(/^https?:\/\//, '')}/${username || 'user'}`;
    const fullUrl = `${domain}/${username || 'user'}`;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(fullUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <div className={styles.topBarWrapper}>
            <div className={styles.topBarContainer}>
                <div className={styles.liveStatus}>
                    <span>🔥</span>
                    <span>Your Sigma.Link is live:</span>
                    <a href={fullUrl} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
                        {linktreeUrl}
                    </a>
                </div>

                <div className={styles.actions}>
                    <button className={styles.copyButton} onClick={handleCopy}>
                        {copied ? '✓ Copied!' : 'Copy your Sigma.Link URL'}
                    </button>
                    <div className={styles.iconButtons}>
                        <button className={styles.iconButton}>
                            <span>📢</span>
                        </button>
                        <button className={styles.shareButton} onClick={onShareClick}>
                            <span>Share</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
