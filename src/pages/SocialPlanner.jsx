import React, { useState } from 'react';
import styles from './SocialPlanner.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';

const SocialPlanner = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'
    const [scheduledItems, setScheduledItems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [isScheduling, setIsScheduling] = useState(false);
    const [newItem, setNewItem] = useState({ type: 'Shout', platform: 'Instagram', content: '', time: '' });

    // Fetch posts
    React.useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axiosClient.get('/planner');
                if (res.data.success) {
                    setScheduledItems(res.data.data || []);
                }
            } catch (err) {
                console.error("Failed to fetch planner posts", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, []);

    const handleSchedule = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...newItem,
                platform: newItem.platform.toLowerCase(),
                scheduledDate: newItem.time,
                status: 'scheduled'
            };
            const res = await axiosClient.post('/planner', payload);
            if (res.data.success) {
                setScheduledItems([...scheduledItems, res.data.data]);
                setIsScheduling(false);
                setNewItem({ type: 'Shout', platform: 'Instagram', content: '', time: '' });
                alert('Post scheduled successfully!');
            }
        } catch (err) {
            console.error("Failed to schedule post", err);
            alert('Failed to schedule post');
        }
    };

    return (
        <div className={styles.plannerLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.mainSection}>
                    <div className={styles.header}>
                        <div className={styles.titleArea}>
                            <h1>Social Planner</h1>
                            <p className={styles.subtitle}>Plan and schedule your presence across the web.</p>
                        </div>
                        <button className={styles.scheduleBtn} onClick={() => setIsScheduling(true)}>
                            + Schedule Item
                        </button>
                    </div>

                    <div className={styles.listHeader}>
                        <div className={styles.tabs}>
                            <button className={viewMode === 'list' ? styles.activeTab : ''} onClick={() => setViewMode('list')}>List View</button>
                            <button className={viewMode === 'calendar' ? styles.activeTab : ''} onClick={() => setViewMode('calendar')}>Calendar View</button>
                        </div>
                    </div>

                    {isScheduling && (
                        <div className={styles.overlay}>
                            <div className={styles.modal}>
                                <h2>Schedule New Item</h2>
                                <form onSubmit={handleSchedule} className={styles.plannerForm}>
                                    <div className={styles.inputGroup}>
                                        <label>Platform</label>
                                        <select value={newItem.platform} onChange={(e) => setNewItem({ ...newItem, platform: e.target.value })}>
                                            <option value="Instagram">Instagram</option>
                                            <option value="TikTok">TikTok</option>
                                            <option value="YouTube">YouTube</option>
                                            <option value="Twitter">Twitter</option>
                                            <option value="Facebook">Facebook</option>
                                        </select>
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Item Type</label>
                                        <select value={newItem.type} onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}>
                                            <option value="Shout">New Shout</option>
                                            <option value="Link">Profile Link Update</option>
                                        </select>
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Content</label>
                                        <textarea
                                            placeholder="What would you like to schedule?"
                                            value={newItem.content}
                                            onChange={(e) => setNewItem({ ...newItem, content: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Scheduled Date & Time</label>
                                        <input
                                            type="datetime-local"
                                            value={newItem.time}
                                            onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className={styles.modalActions}>
                                        <button type="button" className={styles.cancelBtn} onClick={() => setIsScheduling(false)}>Cancel</button>
                                        <button type="submit" className={styles.submitBtn}>Schedule</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    <div className={styles.contentArea}>
                        {viewMode === 'list' ? (
                            <div className={styles.itemList}>
                                {scheduledItems.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <div className={styles.emptyIcon}>📅</div>
                                        <h3>No upcoming posts</h3>
                                        <p>Schedule your first post to start growing your social presence.</p>
                                    </div>
                                ) : (
                                    scheduledItems.map(item => (
                                        <div key={item.id} className={styles.itemCard}>
                                            <div className={styles.itemPlatform}>
                                                <span className={styles.platformBadge}>{item.platform}</span>
                                                <span className={styles.itemType}>{item.type}</span>
                                            </div>
                                            <div className={styles.itemContent}>{item.content}</div>
                                            <div className={styles.itemFooter}>
                                                <div className={styles.itemTime}>
                                                    <span className={styles.timeIcon}>🕒</span>
                                                    {item.scheduledTime}
                                                </div>
                                                <div className={styles.itemStatus}>
                                                    <span className={styles.statusDot}></span>
                                                    {item.status}
                                                </div>
                                            </div>
                                            <div className={styles.itemActions}>
                                                <button className={styles.editBtn}>Edit</button>
                                                <button className={styles.deleteBtn}>Delete</button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        ) : (
                            <div className={styles.calendarWrapper}>
                                <div className={styles.calendarHeader}>
                                    <button className={styles.navBtn}>{"<"}</button>
                                    <h3>January 2026</h3>
                                    <button className={styles.navBtn}>{">"}</button>
                                </div>
                                <div className={styles.calendarWeekdays}>
                                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                        <div key={day} className={styles.weekday}>{day}</div>
                                    ))}
                                </div>
                                <div className={styles.calendarGrid}>
                                    {/* Empty cells for previous month padding if needed */}
                                    {Array.from({ length: 4 }).map((_, i) => <div key={`empty-${i}`} className={styles.emptyCell}></div>)}

                                    {/* Actual days */}
                                    {Array.from({ length: 31 }).map((_, i) => {
                                        const dayNum = i + 1;
                                        const dayString = `2026-01-${dayNum < 10 ? '0' + dayNum : dayNum}`;
                                        const itemsThisDay = scheduledItems.filter(item => item.scheduledTime.startsWith(dayString));

                                        return (
                                            <div key={i} className={styles.dayCell}>
                                                <span className={styles.dayNum}>{dayNum}</span>
                                                <div className={styles.dayIndicators}>
                                                    {itemsThisDay.map(it => (
                                                        <div key={it.id} className={styles.dayIndicator} title={it.content}></div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SocialPlanner;
