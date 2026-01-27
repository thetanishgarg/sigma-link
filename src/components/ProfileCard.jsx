import React from 'react';
import styles from './ProfileCard.module.css';
import LinkButton from './LinkButton';
import SocialIcon from './SocialIcon';
import { TwitterIcon, YouTubeIcon, TikTokIcon } from './Icons';

const ProfileCard = () => {
  return (
    <div className={styles.phoneContainer}>
      {/* Phone Bezel/Header */}
      <div className={styles.notch}></div>
      
      {/* Content */}
      <div className={styles.content}>
          <div className={styles.profileSection}>
              <div className={styles.avatarWrapper}>
                <img src="https://i.pravatar.cc/150?img=9" alt="Nikole" className={styles.avatar} />
              </div>
              <h3 className={styles.name}>Nikole Brake</h3>
              <p className={styles.role}>Founder of Shape Shifters</p>
          </div>

          <div className={styles.linksSection}>
              <LinkButton text="Slow flow" />
              <LinkButton text="Online courses" />
              <LinkButton text="Wellness retreats" />
          </div>

          <div className={styles.socialSection}>
              <SocialIcon icon={TwitterIcon} />
              <SocialIcon icon={YouTubeIcon} />
              <SocialIcon icon={TikTokIcon} />
          </div>
      </div>
    </div>
  );
};

export default ProfileCard;
