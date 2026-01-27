import React from 'react';
import styles from './NotificationCard.module.css';
import { TreeIcon } from './Icons';

const NotificationCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar}>
           <img src="https://i.pravatar.cc/150?img=5" alt="user" />
        </div>
        <div className={styles.lines}>
            <div className={styles.lineLong}></div>
            <div className={styles.lineShort}></div>
        </div>
        <div className={styles.icon}>
            {/* Instagram-ish icon */}
             <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="6" stroke="white" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2"/>
                <circle cx="18" cy="6" r="1.5" fill="white"/>
             </svg>
        </div>
      </div>
      <div className={styles.linkPill}>
        <TreeIcon className={styles.linkIcon} color="#000" />
        <span className={styles.linkText}>/shapeshft3rs</span>
      </div>
    </div>
  );
};

export default NotificationCard;
