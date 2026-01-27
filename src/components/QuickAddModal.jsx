import React from 'react';
import styles from './QuickAddModal.module.css';

/**
 * QuickAddModal - Modal for quick adding links, collections, and shouts.
 */
const QuickAddModal = ({ isOpen, onClose, onOptionSelect }) => {
    if (!isOpen) return null;

    const options = [
        { id: 'link', icon: '🔗', label: 'Add Link', sub: 'Add a new website or social link' },
        { id: 'collection', icon: '📁', label: 'Add Collection', sub: 'Group your links into folders' },
        { id: 'shout', icon: '📣', label: 'Add Shout', sub: 'Post a temporary update' }
    ];

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={styles.overlay} onClick={handleBackdropClick}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <h2>Quick Add</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>
                
                <div className={styles.optionsList}>
                    {options.map(option => (
                        <button 
                            key={option.id} 
                            className={styles.optionItem}
                            onClick={() => {
                                onOptionSelect(option.id);
                                onClose();
                            }}
                        >
                            <span className={styles.optionIcon}>{option.icon}</span>
                            <div className={styles.optionText}>
                                <div className={styles.optionLabel}>{option.label}</div>
                                <div className={styles.optionSub}>{option.sub}</div>
                            </div>
                            <span className={styles.arrowIcon}>→</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default QuickAddModal;
