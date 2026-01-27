import React from 'react';
import styles from './Loader.module.css';

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className={styles.loaderContainer}>
        <div className={styles.spinner}></div>
        <span className={styles.text}>{text}</span>
    </div>
  );
};

export default Loader;
