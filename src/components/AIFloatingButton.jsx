import React from 'react';
import styles from './AIFloatingButton.module.css';
import { useAI } from '../context/AIContext';

/**
 * AIFloatingButton - A premium, animated button that triggers the AIAssistant.
 * Includes a subtle pulse animation to feel proactive.
 */
const AIFloatingButton = () => {
    const { toggleAIPanel, isAIPanelOpen } = useAI();

    return (
        <div className={styles.container}>
            <button 
                className={`${styles.aiButton} ${isAIPanelOpen ? styles.active : ''}`}
                onClick={toggleAIPanel}
                title="AI Assistant"
            >
                <div className={styles.aiOrb}>
                    <div className={styles.orbInner}></div>
                    <div className={styles.orbPulse}></div>
                </div>
                <span className={styles.label}>Ask AI</span>
            </button>
        </div>
    );
};

export default AIFloatingButton;
