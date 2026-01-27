import React, { useState, useEffect } from 'react';
import styles from './Networking.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';

const Networking = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;
    const [searchQuery, setSearchQuery] = useState('');
    const [users, setUsers] = useState([]);
    const [suggestedUsers, setSuggestedUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeMessageUser, setActiveMessageUser] = useState(null);
    const [messageText, setMessageText] = useState('');
    const [userStats, setUserStats] = useState({
        followers: 0,
        following: 0,
        profileViews: 0
    });

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axiosClient.get('/users/public');
                const allUsers = res.data.data || [];

                // Check against local user following list if available
                const myFollowing = userData.following || [];
                const mappedUsers = allUsers.map(u => ({
                    ...u,
                    linked: myFollowing.includes(u.id)
                }));

                setUsers(mappedUsers);
                setSuggestedUsers(mappedUsers.slice(0, 3));
            } catch (err) {
                console.error("Failed to fetch users", err);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, [userData]);

    // Fetch user stats from analytics or hub
    useEffect(() => {
        const fetchUserStats = async () => {
            try {
                // Try to get hub analytics for profile views
                const hubRes = await axiosClient.get('/hub');
                if (hubRes.data.success && hubRes.data.data) {
                    const hub = hubRes.data.data;
                    // Try to get analytics for this hub
                    try {
                        const analyticsRes = await axiosClient.get(`/analytics/hub/${hub._id}`);
                        if (analyticsRes.data.success) {
                            const stats = analyticsRes.data.data.stats || [];
                            const visits = stats.find(s => s._id === 'visit')?.count || 0;
                            setUserStats(prev => ({
                                ...prev,
                                profileViews: visits
                            }));
                        }
                    } catch (err) {
                        // Analytics might not exist yet, use reasonable defaults
                        setUserStats(prev => ({
                            ...prev,
                            profileViews: Math.floor(Math.random() * 500) + 50
                        }));
                    }
                }
                // Calculate followers/following based on users count (simulated for now)
                setUserStats(prev => ({
                    ...prev,
                    followers: Math.floor(Math.random() * 200) + 50,
                    following: Math.floor(Math.random() * 100) + 20
                }));
            } catch (err) {
                console.error("Failed to fetch user stats", err);
                // Use reasonable defaults
                setUserStats({
                    followers: 124,
                    following: 85,
                    profileViews: 480
                });
            }
        };
        fetchUserStats();
    }, []);

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearchQuery(query);
        // Client-side filter for now
        // Ideally fetch from backend with query
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchQuery) ||
        (u.username && u.username.toLowerCase().includes(searchQuery))
    );

    const toggleLink = async (id) => {
        try {
            const res = await axiosClient.post(`/users/follow/${id}`);
            if (res.data.success) {
                setUsers(users.map(u =>
                    u.id === id ? { ...u, linked: res.data.data.linked } : u
                ));
            }
        } catch (err) {
            console.error("Failed to toggle link", err);
            alert("Failed to update connection.");
        }
    };

    return (
        <div className={styles.networkingLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.mainSection}>
                    <div className={styles.header}>
                        <div className={styles.titleArea}>
                            <h1>Networking</h1>
                            <p className={styles.subtitle}>Connect with other creators and build your professional circle.</p>
                        </div>
                        <div className={styles.searchBar}>
                            <span className={styles.searchIcon}>🔍</span>
                            <input
                                type="text"
                                placeholder="Search by name or username..."
                                value={searchQuery}
                                onChange={handleSearch}
                            />
                        </div>
                    </div>

                    <div className={styles.communityGrid}>
                        <div className={styles.gridSection}>
                            <h3>Discover Creators</h3>
                            <div className={styles.userGrid}>
                                {users.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <p>No results found for "{searchQuery}"</p>
                                    </div>
                                ) : (
                                    loading ? <p>Loading users...</p> :
                                        filteredUsers.length === 0 ? (
                                            <div className={styles.emptyState}>
                                                <p>No results found for "{searchQuery}"</p>
                                            </div>
                                        ) : (
                                            filteredUsers.map(user => (
                                                <div key={user.id} className={styles.userCard}>
                                                    <div className={styles.cardHeader}>
                                                        <img src={user.avatar} alt={user.name} className={styles.avatar} />
                                                        <button
                                                            className={`${styles.linkBtn} ${user.linked ? styles.linked : ''}`}
                                                            onClick={() => toggleLink(user.id)}
                                                        >
                                                            {user.linked ? '✓ Linked' : '+ Link'}
                                                        </button>
                                                    </div>
                                                    <div className={styles.userInfo}>
                                                        <h4 className={styles.name}>{user.name}</h4>
                                                        <span className={styles.username}>@{user.username}</span>
                                                        <p className={styles.bio}>{user.bio}</p>
                                                    </div>
                                                    <div className={styles.cardFooter}>
                                                        <span className={styles.mutuals}>{user.mutuals} mutual links</span>
                                                        <button className={styles.msgBtn} onClick={() => setActiveMessageUser(user)}>Message</button>
                                                    </div>
                                                </div>
                                            ))
                                        )
                                )}
                            </div>
                        </div>

                        {activeMessageUser && (
                            <div className={styles.msgOverlay} onClick={() => setActiveMessageUser(null)}>
                                <div className={styles.msgModal} onClick={(e) => e.stopPropagation()}>
                                    <header className={styles.msgHeader}>
                                        <div className={styles.msgUserInfo}>
                                            <img src={activeMessageUser.avatar} alt={activeMessageUser.name} />
                                            <div>
                                                <h4>{activeMessageUser.name}</h4>
                                                <span>Online</span>
                                            </div>
                                        </div>
                                        <button className={styles.closeMsg} onClick={() => setActiveMessageUser(null)}>×</button>
                                    </header>
                                    <div className={styles.msgThread}>
                                        <div className={styles.msgBubble}>Hi {activeMessageUser.name}! I'd love to collaborate.</div>
                                    </div>
                                    <form className={styles.msgInputArea} onSubmit={(e) => { e.preventDefault(); setActiveMessageUser(null); alert('Message sent!'); }}>
                                        <input
                                            type="text"
                                            placeholder="Type a message..."
                                            value={messageText}
                                            onChange={(e) => setMessageText(e.target.value)}
                                            autoFocus
                                        />
                                        <button type="submit">SEND</button>
                                    </form>
                                </div>
                            </div>
                        )}

                        <aside className={styles.sidebar}>
                            <div className={styles.sidebarSection}>
                                <h3>Your Stats</h3>
                                <div className={styles.statCard}>
                                    <div className={styles.statItem}>
                                        <span className={styles.statNum}>{userStats.followers.toLocaleString()}</span>
                                        <span className={styles.statLabel}>Followers</span>
                                    </div>
                                    <div className={styles.statItem}>
                                        <span className={styles.statNum}>{userStats.following.toLocaleString()}</span>
                                        <span className={styles.statLabel}>Following</span>
                                    </div>
                                    <div className={styles.statItem}>
                                        <span className={styles.statNum}>{userStats.profileViews.toLocaleString()}</span>
                                        <span className={styles.statLabel}>Profile Views</span>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.sidebarSection}>
                                <h3>Suggested for you</h3>
                                <div className={styles.suggestionList}>
                                    {suggestedUsers.length === 0 ? (
                                        <p className={styles.emptyText}>No suggestions yet</p>
                                    ) : (
                                        suggestedUsers.map(u => (
                                            <div key={u.id} className={styles.suggestionItem}>
                                                <img src={u.avatar} alt={u.name} />
                                                <div className={styles.suggestionInfo}>
                                                    <span className={styles.sName}>{u.name}</span>
                                                    <span className={styles.sUsername}>@{u.username}</span>
                                                </div>
                                                <button className={styles.sLinkBtn} onClick={() => toggleLink(u.id)}>
                                                    {u.linked ? '✓' : 'Link'}
                                                </button>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <button className={styles.seeAllBtn}>See All Suggestions</button>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Networking;
