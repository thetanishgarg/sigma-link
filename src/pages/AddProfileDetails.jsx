import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddProfileDetails.module.css';
import AvatarPicker from '../components/AvatarPicker';
import BioInput from '../components/BioInput';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';

/**
 * AddProfileDetails - Final input screen of onboarding.
 * Allows user to select avatar, enter profile title, and write bio.
 */
const AddProfileDetails = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();

    // Initialize state from context or defaults
    const [selectedAvatar, setSelectedAvatar] = useState(userData.profileImage || 'avatar1');
    const [customImage, setCustomImage] = useState(null);
    const [profileTitle, setProfileTitle] = useState(userData.profileTitle || '');
    const [bio, setBio] = useState(userData.bio || '');

    const handleAvatarSelect = (avatarId) => {
        setSelectedAvatar(avatarId);
        setCustomImage(null); // Clear custom image when preset selected
    };

    const handleCustomUpload = (imageData) => {
        setCustomImage(imageData);
        setSelectedAvatar('custom');
    };

    const handleContinue = () => {
        // Save profile details to context
        updateUserData('profileImage', customImage || selectedAvatar);
        updateUserData('profileTitle', profileTitle);
        updateUserData('bio', bio);
        navigate('/looking-good');
    };

    const handleSkip = () => {
        // Save empty/default profile details
        updateUserData('profileImage', 'avatar1');
        updateUserData('profileTitle', '');
        updateUserData('bio', '');
        navigate('/looking-good');
    };

    const handleBack = () => {
        // Navigate back to add-links (not processing)
        navigate('/add-links');
    };

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <button onClick={handleBack} className={styles.backButton}>Back</button>

                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBarFill}></div>
                </div>

                <button className={styles.skipButton} onClick={handleSkip}>Skip</button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Add profile details</h1>

                {/* Avatar Selection Section */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Select a profile image</h2>
                    <AvatarPicker
                        selectedAvatar={selectedAvatar}
                        onSelect={handleAvatarSelect}
                        customImage={customImage}
                        onCustomUpload={handleCustomUpload}
                    />
                </div>

                {/* Title & Bio Section */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>Add title and bio</h2>
                    <BioInput
                        title={profileTitle}
                        onTitleChange={setProfileTitle}
                        bio={bio}
                        onBioChange={setBio}
                    />
                </div>
            </main>

            <footer className={styles.footer}>
                <div className={styles.continueButtonWrapper}>
                    <Button
                        variant="primary"
                        onClick={handleContinue}
                        style={{ backgroundColor: '#7839EE', color: 'white' }}
                    >
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default AddProfileDetails;
