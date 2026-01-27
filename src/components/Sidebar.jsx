import React from 'react';
import styles from './Sidebar.module.css';
import { TreeIcon } from './Icons';
import { useNavigate } from 'react-router-dom';

const NAV_ITEMS = [
    { id: 'links', icon: '🔗', label: 'Links', path: '/dashboard' },
    { id: 'shouts', icon: '📣', label: 'Shouts', path: '/shouts' },
    { id: 'appearance', icon: '🎨', label: 'Appearance', path: '/appearance' },
    { id: 'planner', icon: '📅', label: 'Social Planner', path: '/planner' },
    { id: 'audience', icon: '👥', label: 'Audience', path: '/audience' },
    { id: 'analytics', icon: '📊', label: 'Analytics', path: '/analytics' },
    { id: 'ai-assistant', icon: '✨', label: 'AI Assistant', path: '/ai-settings' },
    { id: 'settings', icon: '⚙️', label: 'Settings', path: '/settings' },
    { id: 'monetization', icon: '💰', label: 'Monetization', path: '/monetization', comingSoon: true },
    { id: 'shop', icon: '🛍️', label: 'Shop', path: '/shop', comingSoon: true },
];

const Sidebar = ({ activeTab = 'links', onTabChange, username }) => {
    const navigate = useNavigate();

    const handleTabClick = (item) => {
        if (onTabChange) {
            onTabChange(item.id);
        }
        if (item.path) {
            navigate(item.path);
        }
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logo}>
                <TreeIcon color="#43E55E" />
            </div>

            <ul className={styles.navList}>
                {NAV_ITEMS.map(item => (
                    <li
                        key={item.id}
                        className={`${styles.navItem} ${activeTab === item.id ? styles.active : ''} ${item.comingSoon ? styles.comingSoon : ''}`}
                        onClick={() => handleTabClick(item)}
                    >
                        <span className={styles.navIcon}>{item.icon}</span>
                        <span>{item.label}</span>
                        {item.comingSoon && <span className={styles.comingSoonBadge}>Soon</span>}
                    </li>
                ))}
            </ul>

            <div className={styles.premiumSection}>
                <button className={styles.premiumBtn} onClick={() => navigate('/upgrade')}>
                    💎 Go Premium
                </button>
            </div>

            <div className={styles.userSection}>
                <div className={styles.userAvatar}></div>
                <span className={styles.userName}>@{username || 'user'}</span>
            </div>
        </aside>
    );
};

export default Sidebar;
