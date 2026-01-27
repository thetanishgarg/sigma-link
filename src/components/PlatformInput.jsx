import React from 'react';
import styles from './PlatformInput.module.css';

/**
 * PlatformInput renders a single input row for a platform.
 * @param {object} platform - Platform object with id, name, icon
 * @param {string} value - Current input value
 * @param {function} onChange - Handler for input change
 * @param {string} placeholder - Placeholder text for input
 */
const PlatformInput = ({ platform, value, onChange, placeholder }) => {
  return (
    <div className={styles.inputRow}>
        <div className={styles.iconWrapper}>
            {platform.icon}
        </div>
        <input 
            type="text"
            className={styles.input}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(platform.id, e.target.value.trim())}
        />
    </div>
  );
};

export default PlatformInput;
