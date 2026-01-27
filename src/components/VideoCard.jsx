import React from 'react';
import styles from './VideoCard.module.css';
import { PlayIcon } from './Icons';

const VideoCard = () => {
  return (
    <div className={styles.card}>
       {/* Placeholder background image */}
       <div className={styles.thumbnail} style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544367563-12123d8965cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80)' }}></div>
       <div className={styles.playButton}>
          <PlayIcon className={styles.icon} />
       </div>
    </div>
  );
};

export default VideoCard;
