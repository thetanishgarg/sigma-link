import React, { useState, useRef } from 'react';
import styles from './AddThumbnailModal.module.css';

const AddThumbnailModal = ({ isOpen, onClose, onUpload }) => {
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
            // Don't clear immediately to avoid flash during close
            setTimeout(handleClear, 300);
        }
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <header className={styles.header}>
                    <h2>Add Thumbnail</h2>
                    <button className={styles.closeBtn} onClick={onClose}>✕</button>
                </header>

                <div className={styles.modalBody}>
                    <p className={styles.introText}>Add a thumbnail or icon to this link</p>
                    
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
                                    <div className={styles.cropOverlay}>
                                        <div className={styles.cropBox}></div>
                                    </div>
                                </div>
                                <div className={styles.cropHint}>
                                    Drag the image to adjust
                                </div>
                            </div>
                        ) : (
                            <div className={styles.dropContent}>
                                <div className={styles.fileIcon}>📸</div>
                                <p>Upload your own thumbnail</p>
                                <span className={styles.fileHint}>(JPG or PNG)</span>
                            </div>
                        )}
                    </div>
                </div>

                <footer className={styles.footer}>
                    {previewUrl ? (
                        <div className={styles.footerActions}>
                            <button className={styles.changeBtn} onClick={() => fileInputRef.current.click()}>
                                Change thumbnail
                            </button>
                            <div className={styles.footerRight}>
                                <button className={styles.cancelBtn} onClick={handleClear}>
                                    Cancel
                                </button>
                                <button 
                                    className={styles.saveBtn} 
                                    onClick={handleUploadClick}
                                >
                                    Set Thumbnail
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

export default AddThumbnailModal;
