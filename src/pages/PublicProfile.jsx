import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from '../api/axiosClient';
import styles from './PublicProfile.module.css';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, LinkIcon,
    WhatsAppIcon, SnapchatIcon, EmailIcon
} from '../components/Icons';

// Platform icon mapping with colors
const PLATFORM_CONFIG = {
    youtube: { Icon: YouTubeIcon, color: '#FF0000', bg: '#FF0000' },
    instagram: { Icon: InstagramIcon, color: '#E4405F', bg: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' },
    snapchat: { Icon: SnapchatIcon, color: '#FFFC00', bg: '#FFFC00' },
    facebook: { Icon: FacebookIcon, color: '#1877F2', bg: '#1877F2' },
    twitter: { Icon: TwitterIcon, color: '#000', bg: '#000' },
    tiktok: { Icon: TikTokIcon, color: '#000', bg: '#000' },
    spotify: { Icon: SpotifyIcon, color: '#1DB954', bg: '#1DB954' },
    pinterest: { Icon: PinterestIcon, color: '#E60023', bg: '#E60023' },
    whatsapp: { Icon: WhatsAppIcon, color: '#25D366', bg: '#25D366' },
    email: { Icon: EmailIcon, color: '#EA4335', bg: '#EA4335' },
    newsletter: { Icon: EmailIcon, color: '#F4B400', bg: '#F4B400' },
    default: { Icon: LinkIcon, color: '#8B5CF6', bg: '#8B5CF6' },
};

// Theme definitions - must match Appearance.jsx
const THEMES = {
    'air-white': { background: '#ffffff', color: '#000000', cardBg: 'rgba(0,0,0,0.05)', cardBorder: 'rgba(0,0,0,0.1)' },
    'snow': { background: '#fafafa', color: '#1a1a1a', cardBg: 'rgba(0,0,0,0.04)', cardBorder: 'rgba(0,0,0,0.08)' },
    'cream': { background: '#fdf6e3', color: '#5c4a32', cardBg: 'rgba(92,74,50,0.08)', cardBorder: 'rgba(92,74,50,0.15)' },
    'mint': { background: '#e0f2f1', color: '#004d40', cardBg: 'rgba(0,77,64,0.08)', cardBorder: 'rgba(0,77,64,0.15)' },
    'sky': { background: '#e3f2fd', color: '#0d47a1', cardBg: 'rgba(13,71,161,0.08)', cardBorder: 'rgba(13,71,161,0.15)' },
    'lavender': { background: '#f3e5f5', color: '#4a148c', cardBg: 'rgba(74,20,140,0.08)', cardBorder: 'rgba(74,20,140,0.15)' },
    'peach': { background: '#fff3e0', color: '#e65100', cardBg: 'rgba(230,81,0,0.08)', cardBorder: 'rgba(230,81,0,0.15)' },
    'rose': { background: '#fce4ec', color: '#880e4f', cardBg: 'rgba(136,14,79,0.08)', cardBorder: 'rgba(136,14,79,0.15)' },
    'air-black': { background: '#000000', color: '#ffffff', cardBg: 'rgba(255,255,255,0.1)', cardBorder: 'rgba(255,255,255,0.15)' },
    'carbon': { background: '#131313', color: '#ffffff', cardBg: 'rgba(255,255,255,0.08)', cardBorder: 'rgba(255,255,255,0.12)' },
    'midnight': { background: '#0f0f23', color: '#e0e0ff', cardBg: 'rgba(224,224,255,0.08)', cardBorder: 'rgba(224,224,255,0.12)' },
    'forest': { background: '#1b2d1b', color: '#c8e6c9', cardBg: 'rgba(200,230,201,0.08)', cardBorder: 'rgba(200,230,201,0.12)' },
    'ocean': { background: '#0d1b2a', color: '#e0f7fa', cardBg: 'rgba(224,247,250,0.08)', cardBorder: 'rgba(224,247,250,0.12)' },
    'wine': { background: '#2d1b1b', color: '#ffcdd2', cardBg: 'rgba(255,205,210,0.08)', cardBorder: 'rgba(255,205,210,0.12)' },
    'space': { background: '#1a1a2e', color: '#eaeaea', cardBg: 'rgba(234,234,234,0.08)', cardBorder: 'rgba(234,234,234,0.12)' },
};

// Font definitions
const FONTS = {
    inter: "'Inter', sans-serif",
    poppins: "'Poppins', sans-serif",
    roboto: "'Roboto', sans-serif",
    outfit: "'Outfit', sans-serif",
    montserrat: "'Montserrat', sans-serif",
    playfair: "'Playfair Display', serif",
    'space-grotesk': "'Space Grotesk', sans-serif",
    'dm-sans': "'DM Sans', sans-serif",
    nunito: "'Nunito', sans-serif",
    raleway: "'Raleway', sans-serif",
};

// Detect platform from URL
const detectPlatform = (url = '', label = '') => {
    const lowerUrl = url.toLowerCase();
    const lowerLabel = label.toLowerCase();
    if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be') || lowerLabel.includes('youtube')) return 'youtube';
    if (lowerUrl.includes('instagram.com') || lowerLabel === 'instagram') return 'instagram';
    if (lowerUrl.includes('tiktok.com') || lowerLabel === 'tiktok') return 'tiktok';
    if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com') || lowerLabel === 'twitter' || lowerLabel === 'x') return 'twitter';
    if (lowerUrl.includes('snapchat.com') || lowerLabel === 'snapchat') return 'snapchat';
    if (lowerUrl.includes('facebook.com') || lowerLabel === 'facebook') return 'facebook';
    if (lowerUrl.includes('spotify.com') || lowerLabel === 'spotify') return 'spotify';
    if (lowerUrl.includes('pinterest.com') || lowerLabel === 'pinterest') return 'pinterest';
    if (lowerUrl.includes('wa.me') || lowerUrl.includes('whatsapp.com') || lowerLabel === 'whatsapp') return 'whatsapp';
    if (lowerUrl.includes('newsletter.com') || lowerLabel.includes('newsletter') || lowerLabel.includes('email')) return 'newsletter';
    return 'default';
};

// Extract YouTube video ID
const getYouTubeThumb = (url) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg` : null;
};

/**
 * PublicProfile - Link.me style immersive profile page with full customization support
 */
const PublicProfile = () => {
    const { slug } = useParams();
    const [profileData, setProfileData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [subscribedLinks, setSubscribedLinks] = useState(new Set());

    useEffect(() => {
        const fetchProfile = async () => {
            setIsLoading(true);
            try {
                const res = await axiosClient.get(`/public/hubs/${slug}`);
                if (res.data.success) {
                    const { hub, links, shouts } = res.data.data;
                    setProfileData({
                        ...hub,
                        shouts, // Store shouts
                        links: links.map(l => ({
                            id: l._id,
                            title: l.label,
                            url: l.url,
                            enabled: l.isActive,
                            platform: detectPlatform(l.url, l.label),
                            thumbnail: getYouTubeThumb(l.url),
                            type: l.type
                        })).filter(l => l.enabled)
                    });
                }
            } catch (err) {
                console.error('Failed to resolve profile:', err);
                setError('Profile not found.');
            } finally {
                setIsLoading(false);
            }
        };

        if (slug) fetchProfile();
    }, [slug]);

    const handleLinkClick = async (link) => {
        if (link.type === 'lead_capture' || link.url === 'https://newsletter.com' || link.url === 'lead_capture') return;

        try {
            await axiosClient.post(`/public/links/${link.id}/click`);
        } catch (err) {
            console.error('Failed to track click:', err);
        }
        window.open(link.url, '_blank', 'noopener,noreferrer');
    };

    const handleSendChat = async () => {
        if (!chatInput.trim() || isSending) return;

        const userMessage = chatInput.trim();
        setChatMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setChatInput('');
        setIsSending(true);

        try {
            const res = await axiosClient.post('/ai/chat', {
                hubId: profileData._id,
                message: userMessage
            });
            setChatMessages(prev => [...prev, { role: 'assistant', content: res.data.data.reply }]);
        } catch (err) {
            setChatMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble responding right now. Please try again!" }]);
        } finally {
            setIsSending(false);
        }
    };

    const handleSubscribe = async (e, linkId, email) => {
        e.preventDefault();
        if (!email) return;

        try {
            await axiosClient.post('/public/leads', {
                email,
                hubId: profileData._id
            });
            setSubscribedLinks(prev => new Set(prev).add(linkId));
        } catch (err) {
            console.error('Failed to subscribe:', err);
            alert('Failed to subscribe. Please try again.');
        }
    };

    if (isLoading) {
        return (
            <div className={styles.loadingScreen}>
                <div className={styles.spinner}></div>
                <p>Loading profile...</p>
            </div>
        );
    }

    if (error || !profileData) {
        return (
            <div className={styles.errorScreen}>
                <h1>404</h1>
                <p>{error || "We couldn't find that profile."}</p>
                <a href="/signup" className={styles.ctaLink}>Create your own LinkMe →</a>
            </div>
        );
    }

    const {
        title,
        description,
        avatar,
        slug: profileSlug,
        links,
        aiAssistantEnabled,
        selectedPlatforms = [],
        // Customization fields - theme can be object or string
        theme,
        font = 'inter',
        buttonStyle = 'fill-rounded',
        showBranding = true,
        backgroundGradient = { enabled: false, colors: [], direction: '135deg' },
        backgroundPattern = { type: 'none', opacity: 0.1 },
        buttonConfig = { color: '#000000', textColor: '#ffffff', shadow: false, glow: false },
        avatarConfig = { borderColor: 'transparent', borderWidth: 0, shadow: false, shape: 'circle' },
        socialIconStyle = 'filled',
        spacing = { vertical: 16, horizontal: 20 },
    } = profileData;

    // Compute theme - handle both object and string formats
    const themeId = typeof theme === 'object' ? (theme?.id || 'air-black') : (theme || 'air-black');
    const themeConfig = THEMES[themeId] || THEMES['air-black'];

    // Get colors from theme object or fallback to theme config
    const backgroundColor = (typeof theme === 'object' && theme?.backgroundColor) || themeConfig.background;
    const textColor = (typeof theme === 'object' && theme?.textColor) || themeConfig.color;
    const cardBg = themeConfig.cardBg;
    const cardBorder = themeConfig.cardBorder;

    const selectedFont = FONTS[font] || FONTS.inter;
    const isDarkTheme = ['air-black', 'carbon', 'midnight', 'forest', 'ocean', 'wine', 'space'].includes(themeId);

    // Compute background style
    let backgroundStyle = { background: backgroundColor };
    if (backgroundGradient?.enabled && backgroundGradient.colors?.length > 0) {
        backgroundStyle.background = `linear-gradient(${backgroundGradient.direction || '135deg'}, ${backgroundGradient.colors.join(', ')})`;
    }

    // Compute button style based on selection
    const isOutline = buttonStyle.includes('outline');
    const isShadow = buttonStyle.includes('shadow');
    const isGlow = buttonStyle.includes('glow');
    const isSoft = buttonStyle.includes('soft');
    const isSquare = buttonStyle.includes('square');

    const baseBorderRadius = isSquare ? '8px' : (isSoft ? '16px' : '50px');

    const computedButtonStyle = {
        borderRadius: baseBorderRadius,
        background: isOutline ? 'transparent' : (buttonConfig.color || (isDarkTheme ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.05)')),
        color: isOutline ? textColor : (buttonConfig.textColor || textColor),
        border: isOutline ? `2px solid ${textColor}` : `1px solid ${cardBorder}`,
        boxShadow: isShadow || buttonConfig.shadow
            ? '0 8px 32px rgba(0,0,0,0.2)'
            : (isGlow || buttonConfig.glow
                ? `0 0 30px ${buttonConfig.color || '#8B5CF6'}50`
                : '0 4px 20px rgba(0,0,0,0.1)'),
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
    };

    // Avatar styles
    const avatarShape = avatarConfig.shape === 'square' ? '16px' : (avatarConfig.shape === 'rounded-square' ? '25%' : '50%');
    const avatarStyle = {
        borderRadius: avatarShape,
        border: avatarConfig.borderWidth > 0
            ? `${avatarConfig.borderWidth}px solid ${avatarConfig.borderColor}`
            : `4px solid ${isDarkTheme ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
        boxShadow: avatarConfig.shadow ? '0 16px 48px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.15)',
    };

    // Use avatar as hero image if it's a custom image
    const isCustomImage = avatar && (avatar.startsWith('data:') || avatar.startsWith('http'));

    // Get social platforms for the icon row
    const socialPlatforms = selectedPlatforms.length > 0
        ? selectedPlatforms
        : [...new Set(links.map(l => l.platform).filter(p => p !== 'default'))];

    return (
        <div
            className={styles.publicProfilePage}
            style={{
                ...backgroundStyle,
                fontFamily: selectedFont,
                color: textColor,
            }}
        >
            {/* Pattern Overlay */}
            {backgroundPattern?.type !== 'none' && (
                <div
                    className={styles.patternOverlay}
                    style={{
                        opacity: backgroundPattern.opacity || 0.1,
                        backgroundImage: backgroundPattern.type === 'dots'
                            ? `radial-gradient(${textColor}15 1px, transparent 1px)`
                            : backgroundPattern.type === 'grid'
                                ? `linear-gradient(${textColor}08 1px, transparent 1px), linear-gradient(90deg, ${textColor}08 1px, transparent 1px)`
                                : backgroundPattern.type === 'lines'
                                    ? `repeating-linear-gradient(0deg, ${textColor}05, ${textColor}05 1px, transparent 1px, transparent 20px)`
                                    : 'none',
                        backgroundSize: backgroundPattern.type === 'dots' ? '20px 20px' : '25px 25px',
                    }}
                />
            )}

            {/* Main Content */}
            <div className={styles.profileContent}>
                <motion.div
                    className={styles.profileContainer}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ padding: `40px ${spacing.horizontal}px` }}
                >
                    {/* Profile Header */}
                    <div className={styles.profileHeader}>
                        <motion.div
                            className={styles.avatarWrapper}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            style={avatarStyle}
                        >
                            {isCustomImage ? (
                                <img src={avatar} alt={title} className={styles.avatarImage} style={{ borderRadius: avatarShape }} />
                            ) : (
                                <div
                                    className={styles.avatarFallback}
                                    style={{
                                        borderRadius: avatarShape,
                                        background: `linear-gradient(135deg, ${isDarkTheme ? '#667eea' : '#8B5CF6'}, ${isDarkTheme ? '#764ba2' : '#EC4899'})`,
                                    }}
                                >
                                    {title ? title.charAt(0).toUpperCase() : 'U'}
                                </div>
                            )}
                        </motion.div>

                        <motion.h1
                            className={styles.profileName}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25, duration: 0.5 }}
                            style={{ color: textColor }}
                        >
                            {title || slug}
                            <span className={styles.verifiedBadge}>✓</span>
                        </motion.h1>

                        <motion.p
                            className={styles.profileHandle}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.7 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            style={{ color: textColor }}
                        >
                            @{profileSlug || slug}
                        </motion.p>

                        {/* Social Icons Row */}
                        {socialPlatforms.length > 0 && (
                            <motion.div
                                className={styles.socialIconsRow}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.35, duration: 0.5 }}
                            >
                                {socialPlatforms.slice(0, 6).map((platform, idx) => {
                                    const config = PLATFORM_CONFIG[platform] || PLATFORM_CONFIG.default;
                                    const Icon = config.Icon;
                                    return (
                                        <div
                                            key={idx}
                                            className={styles.socialIconCircle}
                                            style={{
                                                background: socialIconStyle === 'outlined' ? 'transparent' : config.bg,
                                                border: socialIconStyle === 'outlined' ? `2px solid ${config.color}` : 'none',
                                                boxShadow: socialIconStyle === 'minimal' ? 'none' : '0 4px 15px rgba(0,0,0,0.2)',
                                            }}
                                        >
                                            <Icon width={18} height={18} />
                                        </div>
                                    );
                                })}
                            </motion.div>
                        )}

                        {/* Bio / Description */}
                        {description && (
                            <motion.p
                                className={styles.profileBio}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.85 }}
                                transition={{ delay: 0.4, duration: 0.5 }}
                                style={{ color: textColor }}
                            >
                                {description}
                            </motion.p>
                        )}

                        {/* Newsletter / Lead Capture */}
                        {profileData.newsletterConfig?.enabled && (
                            <motion.div
                                className={styles.newsletterContainer}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.42, duration: 0.5 }}
                                style={{ borderColor: themeConfig.cardBorder, background: themeConfig.cardBg }}
                            >
                                <h3 className={styles.newsletterTitle} style={{ color: textColor }}>{profileData.newsletterConfig.title}</h3>
                                <p className={styles.newsletterDesc} style={{ color: textColor, opacity: 0.7 }}>{profileData.newsletterConfig.description}</p>
                                <form onSubmit={(e) => e.preventDefault()}>
                                    <input
                                        type="email"
                                        placeholder={profileData.newsletterConfig.emailPlaceholder}
                                        className={styles.newsletterInput}
                                        style={{ color: textColor, borderColor: themeConfig.cardBorder }}
                                    />
                                    <button
                                        className={styles.newsletterBtn}
                                        style={{
                                            background: textColor,
                                            color: backgroundColor
                                        }}
                                    >
                                        {profileData.newsletterConfig.buttonText}
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {/* Shouts Section */}
                        {profileData.shouts && profileData.shouts.length > 0 && (
                            <div className={styles.shoutsContainer}>
                                {profileData.shouts.map((shout, idx) => (
                                    <motion.div
                                        key={shout._id}
                                        className={styles.shoutCard}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.45 + (idx * 0.05), duration: 0.5 }}
                                        style={{ background: themeConfig.cardBg, borderColor: themeConfig.cardBorder }}
                                    >
                                        <div className={styles.shoutHeader}>
                                            <span style={{ color: textColor, opacity: 0.6 }}>@{profileSlug}</span>
                                            <span style={{ color: textColor, opacity: 0.4 }}>{new Date(shout.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <p className={styles.shoutContent} style={{ color: textColor }}>{shout.content}</p>
                                        <div className={styles.shoutFooter}>
                                            <span className={styles.shoutAction} style={{ color: textColor, opacity: 0.5 }}>❤️ {shout.likes?.length || 0}</span>
                                            <span className={styles.shoutAction} style={{ color: textColor, opacity: 0.5 }}>🚀 {shout.boosts?.length || 0}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {/* All My Links Header */}
                        <motion.div
                            className={styles.linksHeader}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.9 }}
                            transition={{ delay: 0.45, duration: 0.5 }}
                            style={{ color: textColor }}
                        >
                            ALL MY LINKS 👇
                        </motion.div>
                    </div>

                    {/* Links Container */}
                    <div className={styles.linksContainer} style={{ gap: `${spacing.vertical}px` }}>
                        <AnimatePresence>
                            {links.map((link, index) => {
                                const config = PLATFORM_CONFIG[link.platform] || PLATFORM_CONFIG.default;
                                const Icon = config.Icon;
                                const hasThumbnail = link.thumbnail;

                                return (
                                    <motion.div
                                        key={link.id}
                                        className={`${styles.linkCard} ${hasThumbnail ? styles.linkCardMedia : ''}`}
                                        onClick={() => handleLinkClick(link)}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index + 0.5, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        whileHover={{ scale: 1.02, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        style={hasThumbnail ? {} : computedButtonStyle}
                                    >
                                        {link.type === 'lead_capture' || link.url === 'https://newsletter.com' || link.url === 'lead_capture' ? (
                                            <div className={styles.linkSimple} style={{ flexDirection: 'column', alignItems: 'stretch', gap: '0.75rem', padding: '1.5rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <div className={styles.linkIcon} style={{ background: config.bg }}>
                                                        <Icon width={20} height={20} />
                                                    </div>
                                                    <span className={styles.linkTitle} style={{ fontSize: '1.1rem' }}>{link.title}</span>
                                                </div>

                                                {subscribedLinks.has(link.id) ? (
                                                    <div style={{ textAlign: 'center', padding: '0.5rem', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', borderRadius: '8px', fontWeight: '500' }}>
                                                        ✓ You're subscribed!
                                                    </div>
                                                ) : (
                                                    <form
                                                        onSubmit={(e) => handleSubscribe(e, link.id, e.target.elements.email.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        style={{ display: 'flex', gap: '0.5rem' }}
                                                    >
                                                        <input
                                                            name="email"
                                                            type="email"
                                                            placeholder="Your email address"
                                                            required
                                                            style={{
                                                                flex: 1,
                                                                background: 'rgba(255,255,255,0.1)',
                                                                border: `1px solid ${cardBorder}`,
                                                                padding: '0.6rem 1rem',
                                                                borderRadius: '8px',
                                                                color: textColor,
                                                                fontSize: '0.9rem'
                                                            }}
                                                        />
                                                        <button
                                                            type="submit"
                                                            style={{
                                                                background: textColor,
                                                                color: backgroundColor,
                                                                border: 'none',
                                                                padding: '0 1.25rem',
                                                                borderRadius: '8px',
                                                                fontWeight: '600',
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            Join
                                                        </button>
                                                    </form>
                                                )}
                                            </div>
                                        ) : hasThumbnail ? (
                                            <>
                                                <div className={styles.linkThumbnail}>
                                                    <img src={link.thumbnail} alt={link.title} />
                                                    <div className={styles.playButton}>▶</div>
                                                    <div
                                                        className={styles.platformBadge}
                                                        style={{ background: config.bg }}
                                                    >
                                                        <Icon width={14} height={14} />
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className={styles.linkSimple}>
                                                <div
                                                    className={styles.linkIcon}
                                                    style={{
                                                        background: config.bg,
                                                        boxShadow: `0 4px 12px ${config.color}40`,
                                                    }}
                                                >
                                                    <Icon width={20} height={20} />
                                                </div>
                                                <span className={styles.linkTitle}>{link.title}</span>
                                                <span className={styles.linkArrow}>→</span>
                                            </div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Bottom CTA Banner */}
                {showBranding && (
                    <div className={styles.bottomBanner}>
                        <span className={styles.bannerLogo}>🔗 LinkMe</span>
                        <span>Join today and start making money</span>
                        <button className={styles.bannerClose}>×</button>
                    </div>
                )}
            </div>

            {/* AI Chat Button */}
            {aiAssistantEnabled !== false && (
                <motion.button
                    className={styles.aiChatBtn}
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {isChatOpen ? '✕' : '💬'} Ask AI
                </motion.button>
            )}

            {/* AI Chat Panel */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        className={styles.chatPanel}
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        transition={{ type: 'spring', damping: 25 }}
                    >
                        <div className={styles.chatHeader}>
                            <span>Ask about {title || 'this creator'}</span>
                            <button onClick={() => setIsChatOpen(false)}>✕</button>
                        </div>
                        <div className={styles.chatMessages}>
                            {chatMessages.length === 0 && (
                                <div className={styles.chatWelcome}>
                                    <p>👋 Hi! Ask me anything about {title || 'this profile'}.</p>
                                </div>
                            )}
                            {chatMessages.map((msg, i) => (
                                <div key={i} className={`${styles.chatMessage} ${styles[msg.role]}`}>
                                    {msg.content}
                                </div>
                            ))}
                            {isSending && (
                                <div className={`${styles.chatMessage} ${styles.assistant}`}>
                                    <span className={styles.typing}>Thinking...</span>
                                </div>
                            )}
                        </div>
                        <div className={styles.chatInputArea}>
                            <input
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                                placeholder="Type your question..."
                            />
                            <button onClick={handleSendChat} disabled={isSending}>
                                Send
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default PublicProfile;
