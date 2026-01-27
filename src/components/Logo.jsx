import React from 'react';
import styles from './Logo.module.css';

const Logo = () => {
  return (
    <div className={styles.container}>
      {/* SVG for Sigma.Link Logo */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.icon}>
        {/* Simplified Tree Icon usually green */}
        <rect x="10" y="2" width="4" height="20" rx="1" fill="#43E55E" />
        <path d="M12 12L4 6" stroke="#43E55E" strokeWidth="4" strokeLinecap="round" />
        <path d="M12 12L20 6" stroke="#43E55E" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className={styles.text}>Sigma.Link</span>
    </div>
  );
};

export default Logo;
