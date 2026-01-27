import React from 'react';
import styles from './SocialIcon.module.css';

const SocialIcon = ({ icon: Icon }) => {
  return (
    <div className={styles.wrapper}>
      <Icon className={styles.icon} />
    </div>
  );
};

export default SocialIcon;
