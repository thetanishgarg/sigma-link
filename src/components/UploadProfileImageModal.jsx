import React, { useState, useRef } from 'react';
import styles from './UploadProfileImageModal.module.css';

/**
 * UploadProfileImageModal - High-fidelity modal for profile image upload.
 */
const UploadProfileImageModal = ({ isOpen, onClose, onUpload }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleClear = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleUploadClick = () => {
        if (previewUrl) {
            onUpload(previewUrl);
            onClose();
            handleClear();
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <h2>Upload Profile Image</h2>
                    <button className={styles.closeBtn} onClick={onClose}>×</button>
                </header>

                <div className={styles.modalBody}>
                    <div 
                        className={`${styles.uploadArea} ${previewUrl ? styles.hasPreview : ''}`} 
                        onClick={() => !previewUrl && fileInputRef.current.click()}
                    >
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            style={{ display: 'none' }} 
                            accept="image/jpeg, image/png"
                            onChange={handleFileChange}
                        />
                        
                        {previewUrl ? (
                            <div className={styles.previewContainer}>
                                <div className={styles.cropWrapper}>
                                    <img src={previewUrl} alt="Preview" className={styles.previewImg} />
                                    <div className={styles.circularCropOverlay}>
                                        <div className={styles.cropCircle}></div>
                                    </div>
                                </div>
                                <div className={styles.cropHint}>
                                    Drag the image to adjust (Visual representation)
                                </div>
                            </div>
                        ) : (
                            <div className={styles.dropContent}>
                                <div className={styles.fileIcon}>📸</div>
                                <p>Click to upload or drag and drop</p>
                                <span className={styles.fileHint}>(JPG or PNG)</span>
                            </div>
                        )}
                    </div>
                </div>

                <footer className={styles.footer}>
                    {previewUrl ? (
                        <div className={styles.footerActions}>
                            <button className={styles.changeBtn} onClick={() => fileInputRef.current.click()}>
                                Change image
                            </button>
                            <div className={styles.footerRight}>
                                <button className={styles.cancelBtn} onClick={handleClear}>
                                    Cancel
                                </button>
                                <button 
                                    className={styles.saveBtn} 
                                    onClick={handleUploadClick}
                                >
                                    Save image
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className={styles.footerRight}>
                            <button className={styles.cancelBtn} onClick={onClose}>
                                Close
                            </button>
                        </div>
                    )}
                </footer>
            </div>
        </div>
    );
};

export default UploadProfileImageModal;
