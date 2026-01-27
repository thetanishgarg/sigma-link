import React, { useState } from 'react';
import styles from './LinkButton.module.css';

const LinkButton = ({ text }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.container} onClick={() => setIsOpen(!isOpen)}>
      <span className={styles.text}>{text}</span>
      <div className={styles.icon}>
        {/* Simple chevron */}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </div>
  );
};

export default LinkButton;
