import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import styles from './OnboardingLayout.module.css';
import FloatingCards from '../components/FloatingCards';

const OnboardingLayout = () => {
  const location = useLocation();
  const isFullWidth = ['/select-template', '/select-platforms', '/add-links', '/processing', '/profile-details', '/suggested-links', '/looking-good', '/check-inbox'].includes(location.pathname);

  return (
    <div className={`${styles.container} ${isFullWidth ? styles.fullWidthContainer : ''}`}>
      {/* Left Section: Renders the current route */}
      <div className={`${styles.leftSection} ${isFullWidth ? styles.fullWidthContent : ''}`}>
        <div className={styles.leftContent}>
            <Outlet />
        </div>
      </div>

      {/* Right Section: Constant across screens, hidden on full width */}
      {!isFullWidth && (
        <div className={styles.rightSection}>
            <FloatingCards />
        </div>
      )}
    </div>
  );
};

export default OnboardingLayout;
