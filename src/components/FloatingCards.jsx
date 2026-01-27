import React from 'react';
import styles from './FloatingCards.module.css';
import ProfileCard from './ProfileCard';
import NotificationCard from './NotificationCard';
import VideoCard from './VideoCard';

const FloatingCards = () => {
  return (
    <div className={styles.visualContainer}>
      <div className={styles.profileCardWrapper}>
          <ProfileCard />
      </div>

      <div className={styles.notificationWrapper}>
          <NotificationCard />
      </div>

      <div className={styles.videoWrapper}>
          <VideoCard />
      </div>
    </div>
  );
};

export default FloatingCards;
