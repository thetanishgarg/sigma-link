import React, { useEffect, useRef } from 'react';
import styles from './ProfileMenu.module.css';

/**
 * ProfileMenu - Dropdown menu for profile edit actions.
 */
const ProfileMenu = ({ isOpen, onClose, onEditImage, onEditProfile, onEditSocials, onLogout }) => {
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className={styles.menuWrapper} ref={menuRef}>
            <ul className={styles.menuList}>
                <li className={styles.menuItem} onClick={onEditImage}>
                    <span className={styles.menuIcon}>🖼️</span>
                    <span>Edit image</span>
                </li>
                <li className={styles.menuItem} onClick={onEditProfile}>
                    <span className={styles.menuIcon}>👤</span>
                    <span>Edit display name and bio</span>
                </li>
                <li className={styles.menuItem} onClick={onEditSocials}>
                    <span className={styles.menuIcon}>🔗</span>
                    <span>Edit social icons</span>
                </li>
                <hr className={styles.divider} style={{ margin: '8px 0', border: 'none', borderTop: '1px solid #eee' }} />
                <li className={styles.menuItem} onClick={onLogout} style={{ color: '#d93025' }}>
                    <span className={styles.menuIcon}>🚪</span>
                    <span>Log out</span>
                </li>
            </ul>
        </div>
    );
};

export default ProfileMenu;
