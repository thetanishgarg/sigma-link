import React from 'react';
import styles from './SuggestedLinkCard.module.css';

/**
 * SuggestedLinkCard - Displays a suggested link that user can add
 * @param {object} link - Link object with title, url, icon, platformIcon
 * @param {boolean} isAdded - Whether link has been added
 * @param {function} onAdd - Handler when user clicks add
 */
const SuggestedLinkCard = ({ link, isAdded, onAdd }) => {
  return (
    <div className={styles.card}>
        <div className={styles.thumbnail}>
            {link.thumbnailUrl ? (
                <img src={link.thumbnailUrl} alt={link.title} className={styles.thumbnailImage} />
            ) : (
                <span style={{ fontSize: '1.5rem' }}>🔗</span>
            )}
            {link.platformIcon && (
                <div className={styles.platformBadge}>
                    {link.platformIcon}
                </div>
            )}
        </div>

        <div className={styles.content}>
            <div className={styles.title}>{link.title}</div>
            <div className={styles.url}>{link.url}</div>
        </div>

        <button 
            className={`${styles.addButton} ${isAdded ? styles.added : ''}`}
            onClick={() => onAdd(link)}
        >
            {isAdded ? '✓' : '+'}
        </button>
    </div>
  );
};

export default SuggestedLinkCard;
