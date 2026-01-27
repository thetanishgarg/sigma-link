import React, { useState } from 'react';
import styles from './BioInput.module.css';

const MAX_BIO_LENGTH = 80;

// Mock AI-generated bios
const AI_BIOS = [
    "Creator | Dreamer | Making the internet a little more colorful ✨",
    "Digital storyteller sharing moments that matter. Let's connect!",
    "Building something awesome. Links below for the full journey 🚀",
    "Product designer and all round creative",
];

const BioInput = ({ title, onTitleChange, bio, onBioChange }) => {
    // Track if bio was AI-generated (to show Rewrite vs Write)
    const [isAiGenerated, setIsAiGenerated] = useState(false);

    const handleBioChange = (e) => {
        const value = e.target.value;
        if (value.length <= MAX_BIO_LENGTH) {
            onBioChange(value);
        }
    };

    const handleAiGenerate = () => {
        // Pick a random AI bio
        const randomBio = AI_BIOS[Math.floor(Math.random() * AI_BIOS.length)];
        onBioChange(randomBio.substring(0, MAX_BIO_LENGTH));
        setIsAiGenerated(true);
    };

    const handleReset = () => {
        onBioChange('');
        setIsAiGenerated(false);
    };

    return (
        <div className={styles.bioContainer}>
            <div className={styles.inputGroup}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="Profile title"
                    value={title}
                    onChange={(e) => onTitleChange(e.target.value.trim())}
                />
            </div>

            <div className={styles.inputGroup}>
                <textarea
                    className={styles.textarea}
                    placeholder="Bio"
                    value={bio}
                    onChange={handleBioChange}
                />
                <div className={styles.charCount}>{bio.length}/{MAX_BIO_LENGTH}</div>
            </div>

            <div className={styles.aiButtonRow}>
                <button className={styles.aiButton} onClick={handleAiGenerate}>
                    ✨ {isAiGenerated ? 'Rewrite my bio' : 'Write my bio'}
                </button>
                <span className={styles.aiCaption}>Powered by AI</span>
            </div>

            {/* Reset button - only show after AI generation */}
            {isAiGenerated && (
                <div className={styles.resetRow}>
                    <button className={styles.resetButton} onClick={handleReset}>
                        ↺ Reset
                    </button>
                </div>
            )}
        </div>
    );
};

export default BioInput;
