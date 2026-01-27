import React from 'react';
import styles from './PlatformCard.module.css';

const PlatformCard = ({ platform, selected, onToggle, disabled }) => {
  const handleClick = () => {
    if (disabled && !selected) return;
    onToggle(platform);
  };

  return (
    <div 
        className={`${styles.card} ${selected ? styles.selected : ''} ${disabled && !selected ? styles.disabled : ''}`}
        onClick={handleClick}
        role="button"
        aria-pressed={selected}
    >
        <div className={styles.iconWrapper}>
            {platform.icon}
        </div>
        <span className={styles.name}>{platform.name}</span>
    </div>
  );
};

export default PlatformCard;
