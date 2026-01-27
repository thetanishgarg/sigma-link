import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './Dashboard.module.css';
import LinkCard from '../components/LinkCard';
import EmptyState from '../components/EmptyState';
import MobilePreview from '../components/MobilePreview';
import ShareLinktreeModal from '../components/ShareLinktreeModal';
import ProfileMenu from '../components/ProfileMenu';
import UploadProfileImageModal from '../components/UploadProfileImageModal';
import EditProfileModal from '../components/EditProfileModal';
import SocialIconsModal from '../components/SocialIconsModal';
import LinkSettingsModal from '../components/LinkSettingsModal';
import AddThumbnailModal from '../components/AddThumbnailModal';
import AddLinkModal from '../components/AddLinkModal';
import QuickAddModal from '../components/QuickAddModal';
import AddCollectionModal from '../components/AddCollectionModal';
import AIOnboardingWizard from '../components/AIOnboardingWizard';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';
import axiosClient from '../api/axiosClient';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, LinkIcon,
    WhatsAppIcon, SnapchatIcon, SoundCloudIcon, ThreadsIcon, EmailIcon
} from '../components/Icons';

// Avatar gradient presets
const AVATAR_GRADIENTS = {
    avatar1: 'linear-gradient(135deg, #00CED1, #1E90FF)',
    avatar2: 'linear-gradient(135deg, #DC143C, #FF1493)',
    avatar3: 'linear-gradient(135deg, #32CD32, #FFD700)',
    default: 'linear-gradient(135deg, #FFB6C1, #FFD700, #87CEEB)',
};

// Platform icons mapping
const PLATFORM_ICONS = {
    instagram: InstagramIcon,
    youtube: YouTubeIcon,
    tiktok: TikTokIcon,
    spotify: SpotifyIcon,
    pinterest: PinterestIcon,
    facebook: FacebookIcon,
    twitter: TwitterIcon,
    website: LinkIcon,
    email: EmailIcon,
    newsletter: EmailIcon,
    'join newsletter': EmailIcon,
};

/**
 * Dashboard - Main product screen after onboarding
 * Users manage their Sigma.Link links here.
 */
// LinkItem Component defined outside to prevent re-renders
const LinkItem = ({ link, onUpdate, onDelete, onEdit }) => {
    const [title, setTitle] = React.useState(link.title);
    const [url, setUrl] = React.useState(link.url);

    // Sync state if prop changes externaly
    React.useEffect(() => {
        setTitle(link.title);
        setUrl(link.url);
    }, [link.title, link.url]);

    const handleBlur = () => {
        if (title !== link.title || url !== link.url) {
            onUpdate(link._id, { title, url });
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={styles.linkItem}
        >
            <div className={styles.linkContent}>
                <div className={styles.dragHandle} title="Reorder">⋮⋮</div>

                <div className={styles.linkInputs}>
                    <input
                        className={styles.linkTitleInput}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        onBlur={handleBlur}
                        placeholder="Link Title"
                    />
                    {link.type !== 'lead_capture' && link.url !== 'https://newsletter.com' && link.url !== 'lead_capture' ? (
                        <input
                            className={styles.linkUrlInput}
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            onBlur={handleBlur}
                            placeholder="https://example.com"
                        />
                    ) : (
                        <div style={{ padding: '0 1rem', fontSize: '0.85rem', color: '#666', fontStyle: 'italic', display: 'flex', alignItems: 'center' }}>
                            Newsletter Form (Active)
                        </div>
                    )}
                </div>

                <div className={styles.linkControls}>
                    <label className={styles.toggleSwitch}>
                        <input
                            type="checkbox"
                            checked={link.enabled}
                            onChange={(e) => onUpdate(link._id, { enabled: e.target.checked })}
                        />
                        <span className={styles.slider}></span>
                    </label>
                </div>
            </div>

            <div className={styles.linkStatsRow}>
                <div className={styles.statsIcons}>
                    <button className={styles.iconBtn} onClick={() => onEdit(link)} title="Add Thumbnail">🖼️</button>
                    <button className={styles.iconBtn} title="Prioritize">⭐</button>
                    <button className={styles.iconBtn} title="Schedule">📅</button>
                    <button className={styles.iconBtn} title="Analytics">📊</button>
                </div>

                <span className={styles.clickCount}>{link.clicks || 0} clicks</span>

                <button
                    className={`${styles.iconBtn} ${styles.trashBtn}`}
                    onClick={() => onDelete(link._id)}
                    title="Delete"
                >
                    🗑️
                </button>
            </div>
        </motion.div>
    );
};



const Dashboard = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const { user, updateProfile, logout } = useAuth();
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
    const [isSocialIconsModalOpen, setIsSocialIconsModalOpen] = useState(false);
    const [isAddLinkModalOpen, setIsAddLinkModalOpen] = useState(false);
    const [isLinkSettingsOpen, setIsLinkSettingsOpen] = useState(false);
    const [isAddThumbnailModalOpen, setIsAddThumbnailModalOpen] = useState(false);
    const [isQuickAddModalOpen, setIsQuickAddModalOpen] = useState(false);
    const [isAddCollectionModalOpen, setIsAddCollectionModalOpen] = useState(false);
    const [isAIWizardOpen, setIsAIWizardOpen] = useState(false);
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [editingLink, setEditingLink] = useState(null);
    const [showMobilePreview, setShowMobilePreview] = useState(false);

    // Destructure needed values from userData to avoid ReferenceErrors
    const {
        username = '',
        profileImage = 'avatar1',
        bio = '',
        selectedPlatforms = [],
        socialIconPosition = 'bottom'
    } = userData;
    const [hubs, setHubs] = useState([]);
    const [currentHub, setCurrentHub] = useState(null);
    const [localLinks, setLocalLinks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Helper to detect platform from URL
    const detectPlatform = (url = '', label = '') => {
        const lowerUrl = url.toLowerCase();
        const lowerLabel = label.toLowerCase();
        if (lowerUrl.includes('instagram.com') || lowerLabel === 'instagram') return 'instagram';
        if (lowerUrl.includes('youtube.com') || lowerLabel === 'youtube') return 'youtube';
        if (lowerUrl.includes('tiktok.com') || lowerLabel === 'tiktok') return 'tiktok';
        if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com') || lowerLabel === 'twitter' || lowerLabel === 'x') return 'twitter';
        if (lowerUrl.includes('wa.me') || lowerUrl.includes('whatsapp.com') || lowerLabel === 'whatsapp') return 'whatsapp';
        if (lowerUrl.includes('spotify.com') || lowerLabel === 'spotify') return 'spotify';
        if (lowerUrl.includes('threads.net') || lowerLabel === 'threads') return 'threads';
        if (lowerUrl.includes('snapchat.com') || lowerLabel === 'snapchat') return 'snapchat';
        if (lowerUrl.includes('linkedin.com') || lowerLabel === 'linkedin') return 'linkedin';
        return null;
    };

    // Derive active platforms from links for the social icons
    const activePlatforms = useMemo(() => {
        return localLinks
            .filter(l => l.enabled)
            .map(l => detectPlatform(l.url, l.label))
            .filter(Boolean);
    }, [localLinks]);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const hubsRes = await axiosClient.get('/hubs');
            setHubs(hubsRes.data.data);

            if (hubsRes.data.data.length > 0) {
                const hub = hubsRes.data.data[0]; // Take first hub for now
                setCurrentHub(hub);

                const linksRes = await axiosClient.get(`/hubs/${hub._id}/links`);
                // Adapt backend links to frontend structure
                const adaptedLinks = linksRes.data.data.map(link => ({
                    id: link._id,
                    title: link.label,
                    url: link.url,
                    enabled: link.isActive,
                    clicks: link.stats?.clicks || 0,
                    ...link
                }));

                // Fetch Collections
                const collectionsRes = await axiosClient.get(`/hubs/${hub._id}/collections`);
                const adaptedCollections = collectionsRes.data.data.map(col => ({
                    id: col._id,
                    type: 'collection',
                    title: col.title,
                    description: col.description,
                    enabled: col.isActive,
                    links: col.links,
                    ...col
                }));

                setLocalLinks([...adaptedLinks, ...adaptedCollections]);
            }
        } catch (err) {
            console.error('Failed to fetch dashboard data:', err);
            setError('Failed to load your dashboard. Please try refreshing.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);



    const handleToggle = async (linkId) => {
        const link = localLinks.find(l => l.id === linkId);
        if (!link) return;

        const newStatus = !link.enabled;
        // Optimistic update
        setLocalLinks(prev => prev.map(l =>
            l.id === linkId ? { ...l, enabled: newStatus } : l
        ));

        try {
            await axiosClient.put(`/links/${linkId}`, { isActive: newStatus });
        } catch (err) {
            console.error('Failed to toggle link:', err);
            // Revert on error
            setLocalLinks(prev => prev.map(l =>
                l.id === linkId ? { ...l, enabled: !newStatus } : l
            ));
        }
    };

    const handleDelete = async (linkId) => {
        if (!window.confirm('Are you sure you want to delete this link?')) return;

        // Optimistic update
        const previousLinks = [...localLinks];
        setLocalLinks(prev => prev.filter(link => link.id !== linkId));

        try {
            await axiosClient.delete(`/links/${linkId}`);
        } catch (err) {
            console.error('Failed to delete link:', err);
            setLocalLinks(previousLinks);
        }
    };

    const handleEditLink = (link) => {
        setEditingLink(link);
        setIsLinkSettingsOpen(true);
    };

    const handleUpdateLink = async (arg1, arg2) => {
        let linkId, updates;

        // Handle inconsistent function signatures
        if (typeof arg1 === 'string') {
            linkId = arg1;
            updates = arg2;
        } else {
            linkId = arg1.id || arg1._id;
            updates = arg1;
        }

        const currentLink = localLinks.find(l => l.id === linkId);
        if (!currentLink) return;

        const mergedLink = { ...currentLink, ...updates };

        // Optimistic Update
        setLocalLinks(prev => prev.map(l =>
            l.id === linkId ? mergedLink : l
        ));

        if (editingLink?.id === linkId) {
            setEditingLink(mergedLink);
        }

        // Only close modal if we received a full object (likely from modal save)
        if (typeof arg1 !== 'string') {
            setIsLinkSettingsOpen(false);
        }

        try {
            await axiosClient.put(`/links/${linkId}`, {
                label: mergedLink.title,
                url: mergedLink.url,
                isActive: mergedLink.enabled
            });
        } catch (err) {
            console.error('Failed to update link:', err);
            alert('Failed to save link changes.');
            // Revert optimistic update
            setLocalLinks(prev => prev.map(l => l.id === linkId ? currentLink : l));
        }
    };

    const handleAddLink = () => {
        setIsAddLinkModalOpen(true);
    };

    const handleConfirmAddLink = async (newLinkData) => {
        if (!currentHub) return;

        // Auto-detect title from URL if empty
        let title = newLinkData.title;
        if (!title && newLinkData.url) {
            const platform = detectPlatform(newLinkData.url);
            if (platform) {
                title = platform.charAt(0).toUpperCase() + platform.slice(1);
            } else {
                try {
                    const hostname = new URL(newLinkData.url.startsWith('http') ? newLinkData.url : `https://${newLinkData.url}`).hostname;
                    title = hostname.replace('www.', '').split('.')[0];
                    title = title.charAt(0).toUpperCase() + title.slice(1);
                } catch (e) {
                    title = 'Link';
                }
            }
        }

        try {
            const res = await axiosClient.post(`/hubs/${currentHub._id}/links`, {
                label: title || 'New Link',
                url: newLinkData.url || 'https://'
            });

            const newLink = {
                id: res.data.data._id,
                title: res.data.data.label,
                url: res.data.data.url,
                enabled: res.data.data.isActive,
                clicks: 0,
                ...res.data.data
            };

            setLocalLinks(prev => [newLink, ...prev]);
            setIsAddLinkModalOpen(false);
        } catch (err) {
            console.error('Failed to add link:', err);
            alert('Failed to add link. Please check the URL.');
        }
    };

    const handleEditProfile = () => {
        setIsProfileMenuOpen(false);
        setIsEditProfileModalOpen(true);
    };

    const handleEditImage = () => {
        setIsProfileMenuOpen(false);
        setIsImageModalOpen(true);
    };

    const handleEditSocials = () => {
        setIsProfileMenuOpen(false);
        setIsSocialIconsModalOpen(true);
    };

    const handleImageUpload = (imageData) => {
        updateUserData('profileImage', imageData);
    };

    const handleOptimize = () => {
        setIsOptimizing(true);
        // Simulate AI analyzing clicks and reordering for conversion
        setTimeout(() => {
            setLocalLinks(prev => [...prev].sort((a, b) => b.clicks - a.clicks));
            setIsOptimizing(false);
        }, 1500);
    };

    // Auto-open AI wizard if bio is missing AND not seen before
    React.useEffect(() => {
        const hasSeenWizard = localStorage.getItem('hasSeenAIWizard');
        if (!bio && !isAIWizardOpen && !hasSeenWizard) {
            setIsAIWizardOpen(true);
        }
    }, [bio]);

    const closeAIWizard = () => {
        localStorage.setItem('hasSeenAIWizard', 'true');
        setIsAIWizardOpen(false);
    };

    const handleQuickAddOption = (optionId) => {
        if (optionId === 'link') setIsAddLinkModalOpen(true);
        else if (optionId === 'collection') setIsAddCollectionModalOpen(true);
        else if (optionId === 'shout') navigate('/shouts');
    };

    const handleConfirmAddCollection = async (data) => {
        if (!currentHub) return;

        try {
            const res = await axiosClient.post(`/hubs/${currentHub._id}/collections`, {
                title: data.name,
                description: data.description
            });

            const newCollection = {
                id: res.data.data._id,
                type: 'collection',
                title: res.data.data.title,
                description: res.data.data.description,
                enabled: res.data.data.isActive,
                links: [],
                ...res.data.data
            };

            setLocalLinks(prev => [newCollection, ...prev]);
            setIsAddCollectionModalOpen(false);
        } catch (err) {
            console.error('Failed to create collection:', err);
            alert('Failed to create collection.');
        }
    };

    const handleArchiveItem = (itemId) => {
        const itemToArchive = localLinks.find(l => l.id === itemId);
        if (!itemToArchive) return;

        const currentArchive = userData.archive || [];
        updateUserData('archive', [itemToArchive, ...currentArchive]);
        setLocalLinks(prev => prev.filter(l => l.id !== itemId));

        // Also update selectedPlatforms if it's a platform link
        if (itemToArchive.platformId) {
            updateUserData('selectedPlatforms', selectedPlatforms.filter(p => p !== itemToArchive.platformId));
        }
    };

    const handleMoveLink = async (index, direction) => {
        const newLinks = [...localLinks];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= newLinks.length) return;

        [newLinks[index], newLinks[targetIndex]] = [newLinks[targetIndex], newLinks[index]];
        // Optimistic update
        setLocalLinks(newLinks);

        try {
            const linkIds = newLinks.map(l => l.id);
            await axiosClient.put('/links/reorder', { linkIds });
        } catch (err) {
            console.error('Failed to reorder links:', err);
            // Optionally fetch data again to revert
            fetchData();
        }
    };

    // Avatar display logic
    const isCustomImage = profileImage && profileImage.startsWith('data:');
    const avatarStyle = isCustomImage
        ? {}
        : { background: AVATAR_GRADIENTS[profileImage] || AVATAR_GRADIENTS.default };

    return (
        <div className={styles.dashboardPage}>
            <div className={styles.contentWrapper}>
                <div className={styles.linksSection}>
                    {/* Profile Header Box */}
                    <div className={styles.profileHeaderBox}>
                        <div className={styles.profileHeader}>
                            <div className={styles.avatarWrapper}>
                                <div className={styles.profileAvatar} style={avatarStyle}>
                                    {isCustomImage ? (
                                        <img src={currentHub?.avatar || user?.avatar || profileImage} alt="Profile" className={styles.profileAvatarImage} />
                                    ) : (
                                        <span>{(currentHub?.title || user?.name || 'U').charAt(0).toUpperCase()}</span>
                                    )}
                                </div>
                                <button className={styles.editAvatarBtn} onClick={handleEditImage}>✏️</button>
                            </div>
                            <div className={styles.profileInfo}>
                                <h1 className={styles.profileName}>{currentHub?.title || user?.name || username}</h1>
                                <p className={styles.profileBio}>
                                    <span className={styles.bioIcon}>🖋</span> {(currentHub?.description || user?.bio || bio || '').replace(/Linktree/gi, 'page') || 'Welcome to my page'}
                                </p>
                                <div className={styles.socialIconsRow}>
                                    {localLinks.filter(l => l.isActive).slice(0, 5).map(link => {
                                        // This is a bit of a hack to show icons based on labels or if we add platformId to link model
                                        const platformId = link.label?.toLowerCase();
                                        const IconComponent = PLATFORM_ICONS[platformId] || LinkIcon;
                                        return (
                                            <div key={link.id} className={styles.socialIcon}>
                                                <IconComponent width={18} height={18} />
                                            </div>
                                        );
                                    })}
                                    <div className={styles.addSocialIcon} onClick={handleEditSocials}>+</div>
                                </div>
                            </div>
                            <div className={styles.optionsWrapper}>
                                <button
                                    className={styles.optionsButton}
                                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                                >
                                    ⋯
                                </button>
                                <ProfileMenu
                                    isOpen={isProfileMenuOpen}
                                    onClose={() => setIsProfileMenuOpen(false)}
                                    onEditImage={handleEditImage}
                                    onEditProfile={handleEditProfile}
                                    onEditSocials={handleEditSocials}
                                    onLogout={() => {
                                        logout();
                                        navigate('/login');
                                    }}
                                />
                            </div>
                        </div>

                        <div className={styles.addSection}>
                            {/* Primary Add Button */}
                            <button className={styles.primaryAddButton} onClick={handleAddLink}>
                                <span className={styles.plusSign}>+</span> Add link
                            </button>

                            {/* Secondary Quick Actions */}
                            <div className={styles.profileQuickAdd}>
                                <button className={styles.quickAddBtn} onClick={() => setIsQuickAddModalOpen(true)} title="Quick Add">
                                    ⚡
                                </button>
                                <button className={styles.editProfileBtn} onClick={handleEditProfile} title="Edit Profile">
                                    ⚙️
                                </button>
                            </div>
                            <button
                                className={`${styles.aiOptimizeBtn} ${isOptimizing ? styles.shimmer : ''}`}
                                onClick={handleOptimize}
                                disabled={isOptimizing}
                            >
                                {isOptimizing ? 'Optimizing...' : '✨ Optimize with AI'}
                            </button>
                        </div>

                        {/* Secondary Actions */}
                        <div className={styles.actionsRow}>
                            <button className={styles.actionBtn} onClick={() => setIsAddCollectionModalOpen(true)}>
                                <span className={styles.btnIcon}>📁</span> Add collection
                            </button>
                            <button className={styles.actionBtn} onClick={() => navigate('/archive')}>
                                <span className={styles.btnIcon}>📂</span> View archive <span className={styles.arrowIcon}>→</span>
                            </button>
                        </div>
                    </div>

                    {/* Links List */}
                    <div className={styles.linksList}>
                        <AnimatePresence mode='popLayout'>
                            {localLinks.length === 0 ? (
                                <EmptyState key="empty" onAddLink={handleAddLink} />
                            ) : (
                                localLinks.map((link, index) => (
                                    <LinkItem
                                        key={link.id || link._id}
                                        link={link}
                                        onUpdate={handleUpdateLink}
                                        onDelete={handleDelete}
                                        onEdit={(l) => {
                                            setEditingLink(l);
                                            setIsAddThumbnailModalOpen(true);
                                        }}
                                    />
                                ))
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Preview Section - hidden on mobile by CSS, but we can toggle it */}
                <div className={`${styles.previewSection} ${showMobilePreview ? styles.showMobile : ''}`}>
                    <div className={styles.mobileHeader}>
                        <h3>Live Preview</h3>
                        <button onClick={() => setShowMobilePreview(false)}>✕</button>
                    </div>
                    <MobilePreview userData={{
                        ...userData,
                        profileTitle: currentHub?.title || user?.name || userData.profileTitle,
                        bio: currentHub?.description || user?.bio || userData.bio,
                        profileImage: currentHub?.avatar || user?.avatar || userData.profileImage,
                        accentColor: currentHub?.theme?.accentColor || userData.accentColor,
                        hubId: currentHub?._id,
                        selectedPlatforms: activePlatforms,
                        displayLinks: localLinks.filter(l => l.enabled),
                    }} />
                </div>

                {/* Mobile Preview Toggle Fab */}
                <button
                    className={styles.mobilePreviewToggle}
                    onClick={() => setShowMobilePreview(true)}
                >
                    👁️ Preview
                </button>
            </div>

            <ShareLinktreeModal
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                userData={userData}
            />

            <UploadProfileImageModal
                isOpen={isImageModalOpen}
                onClose={() => setIsImageModalOpen(false)}
                onUpload={handleImageUpload}
            />

            <EditProfileModal
                isOpen={isEditProfileModalOpen}
                onClose={() => setIsEditProfileModalOpen(false)}
                userData={{
                    profileTitle: currentHub?.title || user?.name,
                    bio: currentHub?.description || user?.bio
                }}
                onSave={async (data) => {
                    try {
                        // Update User Model (Global info)
                        await updateProfile({ name: data.profileTitle, bio: data.bio });

                        // Update Hub Model (Specific hub info)
                        if (currentHub) {
                            const res = await axiosClient.put(`/hubs/${currentHub._id}`, {
                                title: data.profileTitle,
                                description: data.bio
                            });
                            setCurrentHub(res.data.data);
                        }
                        setIsEditProfileModalOpen(false);
                    } catch (err) {
                        console.error('Failed to update profile:', err);
                        alert('Failed to update profile.');
                    }
                }}
            />

            <SocialIconsModal
                isOpen={isSocialIconsModalOpen}
                onClose={() => setIsSocialIconsModalOpen(false)}
                socialIcons={selectedPlatforms}
                currentPosition={socialIconPosition}
                onSave={(enabledIds, position) => {
                    updateUserData('selectedPlatforms', enabledIds);
                    updateUserData('socialIconPosition', position);
                }}
            />

            <AddLinkModal
                isOpen={isAddLinkModalOpen}
                onClose={() => setIsAddLinkModalOpen(false)}
                onAdd={handleConfirmAddLink}
            />

            <LinkSettingsModal
                isOpen={isLinkSettingsOpen}
                onClose={() => setIsLinkSettingsOpen(false)}
                link={editingLink}
                onSave={handleUpdateLink}
                onAddThumbnail={() => setIsAddThumbnailModalOpen(true)}
            />

            <AddThumbnailModal
                isOpen={isAddThumbnailModalOpen}
                onClose={() => setIsAddThumbnailModalOpen(false)}
                onUpload={(thumbnail) => {
                    handleUpdateLink({ ...editingLink, thumbnail });
                }}
            />

            <QuickAddModal
                isOpen={isQuickAddModalOpen}
                onClose={() => setIsQuickAddModalOpen(false)}
                onOptionSelect={handleQuickAddOption}
            />

            <AddCollectionModal
                isOpen={isAddCollectionModalOpen}
                onClose={() => setIsAddCollectionModalOpen(false)}
                onAdd={handleConfirmAddCollection}
            />

            <AIOnboardingWizard
                isOpen={isAIWizardOpen}
                onClose={closeAIWizard}
            />
        </div>
    );
};

export default Dashboard;
