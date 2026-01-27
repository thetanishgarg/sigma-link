import React from 'react';
import styles from './ImageCollage.module.css';

// Using placeholder images for the collage effect
const COLLAGE_IMAGES = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=150&fit=crop', // Mountains
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=150&h=200&fit=crop', // Music
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200&h=200&fit=crop', // Concert
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop', // Portrait
    'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=150&h=150&fit=crop', // Dog
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=180&h=180&fit=crop', // Retro
    'https://images.unsplash.com/photo-1484807352052-23338990c6c6?w=150&h=150&fit=crop', // Tech
];

const ImageCollage = () => {
  return (
    <div className={styles.collageContainer}>
        {COLLAGE_IMAGES.map((src, index) => (
            <div key={index} className={`${styles.collageItem} ${styles[`item${index + 1}`]}`}>
                <img src={src} alt={`Collage item ${index + 1}`} loading="lazy" />
            </div>
        ))}
    </div>
  );
};

export default ImageCollage;
