import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Processing.module.css';
import Loader from '../components/Loader';
import ImageCollage from '../components/ImageCollage';
import { useOnboarding } from '../context/OnboardingContext';

/**
 * Processing Screen - Transition screen shown after Add Links.
 * Simulates async processing and auto-redirects to the next step.
 */
const Processing = () => {
    const navigate = useNavigate();
    const { userData } = useOnboarding();

    useEffect(() => {
        // Log onboarding data for debugging (simulating backend processing)
        console.log('Processing onboarding data:', userData);

        // Simulate async processing with a timeout
        // After 2.5 seconds, automatically navigate to profile details
        const timer = setTimeout(() => {
            navigate('/profile-details');
        }, 2500);

        // Cleanup timer on unmount
        return () => clearTimeout(timer);
    }, [navigate, userData]);

    return (
        <div className={styles.pageContainer}>
            {/* Progress bar at top */}
            <div className={styles.progressBarContainer}>
                <div className={styles.progressBarFill}></div>
            </div>

            <div className={styles.content}>
                {/* Loader with spinning animation */}
                <div className={styles.loaderWrapper}>
                    <Loader text="Finding your content..." />
                </div>

                {/* Decorative image collage */}
                <ImageCollage />
            </div>
        </div>
    );
};

export default Processing;
