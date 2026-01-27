import React from 'react';
import styles from './Button.module.css';

const Button = ({ children, onClick, disabled, variant = 'primary', icon, style }) => {
  return (
    <button 
      className={`${styles.button} ${styles[variant]}`} 
      onClick={onClick} 
      disabled={disabled}
      style={style}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
