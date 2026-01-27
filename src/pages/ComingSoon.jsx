import React from 'react';
import styles from './ComingSoon.module.css';
import { useOnboarding } from '../context/OnboardingContext';

const ComingSoon = ({ title }) => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;

    return (
        <div className={styles.comingSoonLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.comingSoonCard}>
                    <div className={styles.emoji}>✨</div>
                    <h1>{title || 'Feature'} is Coming Soon</h1>
                    <p>We're working hard to bring this feature to your LinkMe dashboard. Stay tuned!</p>
                    <button className={styles.notifyBtn}>Notify Me</button>
                </div>
            </div>
        </div>
    );
};

export default ComingSoon;
