import React from 'react';
import styles from './LinkPerformanceCard.module.css';

/**
 * LinkPerformanceCard - Shows metrics for a specific link.
 */
const LinkPerformanceCard = ({ link }) => {
    const { title, url, clicks = 0, enabled = true } = link;

    return (
        <div className={styles.card}>
            <div className={styles.linkInfo}>
                <div className={styles.titleRow}>
                    <span className={styles.title}>{title}</span>
                    <span className={styles.editIcon}>✏️</span>
                </div>
                <div className={styles.urlRow}>
                    <span className={styles.url}>{url}</span>
                    <span className={styles.editIcon}>✏️</span>
                </div>
                <div className={styles.statsRow}>
                     <div className={styles.iconGroup}>
                        <span className={styles.icon}>🖼️</span>
                        <span className={styles.icon}>✨</span>
                        <span className={styles.icon}>📁</span>
                     </div>
                     <div className={styles.clicksInfo}>
                        <span className={styles.trend}>📉</span>
                        <span className={styles.clickCount}>{clicks} clicks</span>
                     </div>
                </div>
            </div>
            
            <div className={styles.cardActions}>
                 <div className={styles.actionIcons}>
                    <button className={styles.actionBtn}>📤</button>
                    <div className={`${styles.toggle} ${enabled ? styles.active : ''}`}>
                        <div className={styles.toggleKnob}></div>
                    </div>
                 </div>
                 <button className={styles.deleteBtn}>🗑️</button>
            </div>
        </div>
    );
};

export default LinkPerformanceCard;
