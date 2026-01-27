import React, { useState } from 'react';
import styles from './AddCollectionModal.module.css';

/**
 * AddCollectionModal - Modal for creating a new link collection.
 */
const AddCollectionModal = ({ isOpen, onClose, onAdd }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        onAdd({ name, description });
        setName('');
        setDescription('');
        onClose();
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <div className={styles.overlay} onClick={handleBackdropClick}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <h2>Create Collection</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>
                
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label>Collection Name</label>
                        <input 
                            type="text" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. My Projects"
                            required
                            autoFocus
                        />
                    </div>
                    
                    <div className={styles.inputGroup}>
                        <label>Description (Optional)</label>
                        <textarea 
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="What's this collection about?"
                            rows={3}
                        />
                    </div>
                    
                    <div className={styles.actions}>
                        <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
                        <button type="submit" className={styles.submitBtn}>Create Collection</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCollectionModal;
