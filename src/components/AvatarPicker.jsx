import React, { useState } from 'react';
import styles from './AvatarPicker.module.css';
import UploadProfileImageModal from './UploadProfileImageModal';

// Predefined colorful avatar placeholders (using gradient backgrounds)
const PRESET_AVATARS = [
    { id: 'avatar1', gradient: 'linear-gradient(135deg, #00CED1, #1E90FF)' },
    { id: 'avatar2', gradient: 'linear-gradient(135deg, #DC143C, #FF1493)' },
    { id: 'avatar3', gradient: 'linear-gradient(135deg, #32CD32, #FFD700)' },
];

const AvatarPicker = ({ selectedAvatar, onSelect, customImage, onCustomUpload }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleUpload = (imageData) => {
        onCustomUpload(imageData);
    };

    return (
        <div className={styles.pickerContainer}>
            <div className={styles.avatarRow}>
                {/* Preset colorful avatars */}
                {PRESET_AVATARS.map((avatar) => (
                    <div
                        key={avatar.id}
                        className={`${styles.avatarOption} ${selectedAvatar === avatar.id ? styles.selected : ''}`}
                        style={{ background: avatar.gradient }}
                        onClick={() => onSelect(avatar.id)}
                    />
                ))}

                {/* Custom upload button - Opens Modal */}
                <button 
                    className={`${styles.uploadButton} ${selectedAvatar === 'custom' ? styles.selected : ''}`}
                    onClick={() => setIsModalOpen(true)}
                    style={customImage ? { background: `url(${customImage}) center/cover` } : {}}
                >
                    {!customImage && '+'}
                </button>
            </div>

            {/* Upload Profile Image Modal */}
            <UploadProfileImageModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onUpload={handleUpload}
            />
        </div>
    );
};

export default AvatarPicker;
