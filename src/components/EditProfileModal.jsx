import React, { useState, useEffect } from 'react';
import styles from './EditProfileModal.module.css';
import axiosClient from '../api/axiosClient';

/**
 * EditProfileModal - Modal for editing display name and bio.
 */
const EditProfileModal = ({ isOpen, onClose, userData, onSave }) => {
    const [displayName, setDisplayName] = useState('');
    const [bio, setBio] = useState('');
    const [isRewriting, setIsRewriting] = useState(false);

    useEffect(() => {
        if (isOpen && userData) {
            setDisplayName(userData.profileTitle || '');
            setBio(userData.bio || '');
        }
    }, [isOpen, userData]);

    const handleSave = () => {
        onSave({ profileTitle: displayName, bio });
        onClose();
    };

    const handleRewriteBio = async () => {
        if (!bio) return;
        setIsRewriting(true);
        try {
            const res = await axiosClient.post('/ai/rewrite-bio', { bio });
            setBio(res.data.data);
        } catch (err) {
            console.error("Avg Rewrite failed", err);
            alert("Failed to rewrite bio. Please try again.");
        } finally {
            setIsRewriting(false);
        }
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose();
    };

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={handleBackdropClick}>
            <div className={styles.modal}>
                <header className={styles.header}>
                    <h2>Edit Profile</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>

                <div className={styles.content}>
                    <div className={styles.field}>
                        <label className={styles.fieldLabel}>Display Name</label>
                        <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            placeholder="Your display name"
                            className={styles.textInput}
                            autoFocus
                        />
                        <div className={styles.fieldHint}>This will be displayed on your profile.</div>
                    </div>

                    <div className={styles.field}>
                        <div className={styles.labelRow} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <label className={styles.fieldLabel} style={{ marginBottom: 0 }}>Bio</label>
                            <button
                                className={styles.aiBtn}
                                onClick={handleRewriteBio}
                                disabled={isRewriting || !bio}
                                style={{
                                    fontSize: '0.8rem',
                                    padding: '4px 8px',
                                    background: 'linear-gradient(90deg, #7839ee, #a855f7)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    opacity: (!bio || isRewriting) ? 0.6 : 1
                                }}
                            >
                                {isRewriting ? '✨ Rewriting...' : '✨ Rewrite with AI'}
                            </button>
                        </div>
                        <textarea
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="Write something about yourself..."
                            rows={3}
                            className={styles.textarea}
                        />
                        <div className={styles.charCount}>{bio.length}/80</div>
                    </div>
                </div>

                <footer className={styles.footer}>
                    <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
                    <button className={styles.saveBtn} onClick={handleSave}>Save Changes</button>
                </footer>
            </div>
        </div>
    );
};

export default EditProfileModal;
