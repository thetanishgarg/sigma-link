import React, { useEffect, useRef } from 'react';
import styles from './MobilePreview.module.css';
import axiosClient from '../api/axiosClient';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, SnapchatIcon,
    SoundCloudIcon, ThreadsIcon, LinkIcon, EmailIcon
} from './Icons';
import VisitorAIChat from './VisitorAIChat';
import InteractiveProfileImage from './InteractiveProfileImage';
import { useAuth } from '../context/AuthContext';

// Avatar gradient presets matching AvatarPicker
const AVATAR_GRADIENTS = {
    avatar1: 'linear-gradient(135deg, #FF9B9B, #FEB47B, #FFD93D, #6BCB77, #4D96FF, #B983FF)',
    avatar2: 'linear-gradient(135deg, #DC143C, #FF1493)',
    avatar3: 'linear-gradient(135deg, #32CD32, #FFD700)',
    default: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
};

// Platform icons with colors
const PLATFORM_CONFIG = {
    instagram: { Icon: InstagramIcon, bg: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' },
    youtube: { Icon: YouTubeIcon, bg: '#FF0000' },
    tiktok: { Icon: TikTokIcon, bg: '#000' },
    spotify: { Icon: SpotifyIcon, bg: '#1DB954' },
    pinterest: { Icon: PinterestIcon, bg: '#E60023' },
    facebook: { Icon: FacebookIcon, bg: '#1877F2' },
    twitter: { Icon: TwitterIcon, bg: '#000' },
    snapchat: { Icon: SnapchatIcon, bg: '#FFFC00' },
    soundcloud: { Icon: SoundCloudIcon, bg: '#FF5500' },
    threads: { Icon: ThreadsIcon, bg: '#000' },
    website: { Icon: LinkIcon, bg: '#8B5CF6' },
    email: { Icon: EmailIcon, bg: '#EA4335' },
    newsletter: { Icon: EmailIcon, bg: '#F4B400' },
};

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

/**
 * MobilePreview - Link.me style phone preview with full customization support
 */
const MobilePreview = ({ userData }) => {
    const {
        username = '',
        profileImage = 'avatar1',
        profileTitle = '',
        bio = '',
        selectedPlatforms = [],
        links = {},
        theme = 'air-black',
        font = 'inter',
        buttonStyle = 'fill-rounded',
        customBg = '',
        customColor = '',
        displayLinks = [],
        showBranding = true,
        baseEffect = 'none',
        identityEngineEnabled = false,
        profileOverlayImage = null,
        aiAssistantEnabled = true,
        // New customization fields
        backgroundGradient = { enabled: false, colors: ['#ff7e5f', '#feb47b'], direction: '135deg' },
        backgroundPattern = { type: 'none', opacity: 0.1 },
        buttonConfig = { color: '#000000', textColor: '#ffffff', shadow: false, glow: false },
        avatarConfig = { borderColor: 'transparent', borderWidth: 0, shadow: false, shape: 'circle' },
        socialIconStyle = 'filled',
        spacing = { vertical: 10, horizontal: 16 },
    } = userData;

    const shouldShowAIChat = aiAssistantEnabled && userData.showAIChat;
    const { user } = useAuth();
    const hasTrackedVisit = useRef(false);

    const finalTitle = profileTitle || user?.name || (username ? `@${username}` : 'Your Name');
    const finalBio = bio || user?.bio || 'Your bio here';

    useEffect(() => {
        const trackVisit = async () => {
            if (userData.hubId && !hasTrackedVisit.current) {
                try {
                    await axiosClient.post('/analytics/track', {
                        eventType: 'visit',
                        hubId: userData.hubId,
                        metadata: { source: 'dashboard_preview' }
                    });
                    hasTrackedVisit.current = true;
                } catch (err) {
                    console.error('Failed to track visit:', err);
                }
            }
        };
        trackVisit();
    }, [userData.hubId]);

    // Compute combined links
    const combinedLinks = displayLinks.length > 0 ? displayLinks.map(l => ({
        ...l,
        title: l.title || l.label || '',
        enabled: l.enabled !== false && l.isActive !== false
    })) : selectedPlatforms.map(id => ({
        id,
        title: id.charAt(0).toUpperCase() + id.slice(1),
        url: links[id] || '#',
        type: 'url',
        enabled: true
    }));

    // Compute theme - handle both string and lookup
    const themeId = typeof theme === 'object' ? (theme?.id || 'air-black') : (theme || 'air-black');
    const themeConfig = THEMES[themeId] || THEMES['air-black'];

    // Apply customBg/customColor overrides or use theme defaults
    const backgroundColor = customBg || (typeof theme === 'object' && theme?.backgroundColor) || themeConfig.background;
    const textColor = customColor || (typeof theme === 'object' && theme?.textColor) || themeConfig.color;
    const cardBg = (typeof theme === 'object' && theme?.cardBg) || themeConfig.cardBg;
    const cardBorder = (typeof theme === 'object' && theme?.cardBorder) || themeConfig.cardBorder;

    const selectedFont = FONTS[font] || FONTS.inter;
    const isCustomImage = profileImage && profileImage.startsWith('data:');
    const isDarkTheme = ['air-black', 'carbon', 'midnight', 'forest', 'ocean', 'wine', 'space'].includes(themeId);

    // Background style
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

    const baseBorderRadius = isSquare ? '6px' : (isSoft ? '12px' : '40px');

    const computedButtonStyle = {
        borderRadius: baseBorderRadius,
        background: isOutline ? 'transparent' : (buttonConfig.color || cardBg),
        color: isOutline ? textColor : (buttonConfig.textColor || textColor),
        border: isOutline ? `2px solid ${textColor}` : `1px solid ${cardBorder}`,
        boxShadow: isShadow || buttonConfig.shadow
            ? '0 6px 20px rgba(0,0,0,0.2)'
            : (isGlow || buttonConfig.glow
                ? `0 0 20px ${buttonConfig.color || '#8B5CF6'}50`
                : '0 2px 12px rgba(0,0,0,0.08)'),
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
    };

    // Avatar styles
    const avatarShape = avatarConfig.shape === 'square' ? '12px' : (avatarConfig.shape === 'rounded-square' ? '22%' : '50%');
    const avatarStyle = {
        borderRadius: avatarShape,
        border: avatarConfig.borderWidth > 0
            ? `${avatarConfig.borderWidth}px solid ${avatarConfig.borderColor}`
            : `3px solid ${isDarkTheme ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.1)'}`,
        boxShadow: avatarConfig.shadow ? '0 10px 30px rgba(0,0,0,0.3)' : '0 6px 20px rgba(0,0,0,0.15)',
    };

    // Render social icons
    const renderSocials = () => (
        <div className={styles.socialIconsRow}>
            {selectedPlatforms.slice(0, 5).map((id, index) => {
                const config = PLATFORM_CONFIG[id];
                if (!config) return null;
                const Icon = config.Icon;
                return (
                    <div
                        key={`${id}-${index}`}
                        className={styles.socialIconCircle}
                        style={{
                            background: socialIconStyle === 'outlined' ? 'transparent' : config.bg,
                            border: socialIconStyle === 'outlined' ? `2px solid ${config.bg}` : 'none',
                            boxShadow: socialIconStyle === 'minimal' ? 'none' : '0 3px 10px rgba(0,0,0,0.2)',
                        }}
                    >
                        <Icon width={16} height={16} />
                    </div>
                );
            })}
        </div>
    );

    return (
        <div className={styles.previewContainer}>
            <div className={styles.phoneFrame}>
                {/* Dynamic Island */}
                <div className={styles.notchContainer}>
                    <div className={styles.dynamicIsland}></div>
                </div>

                <div
                    className={styles.phoneScreen}
                    style={{
                        ...backgroundStyle,
                        color: textColor,
                        fontFamily: selectedFont,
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
                                            ? `repeating-linear-gradient(0deg, ${textColor}05, ${textColor}05 1px, transparent 1px, transparent 15px)`
                                            : 'none',
                                backgroundSize: backgroundPattern.type === 'dots' ? '16px 16px' : '20px 20px',
                            }}
                        />
                    )}

                    <div className={styles.screenContent} style={{ padding: `2.5rem ${spacing.horizontal}px 1rem` }}>
                        {/* Profile Header */}
                        <div className={styles.profileHeader}>
                            <div className={styles.avatarWrapper} style={avatarStyle}>
                                <InteractiveProfileImage
                                    src={isCustomImage ? profileImage : null}
                                    overlaySrc={profileOverlayImage}
                                    fallbackChar={finalTitle.charAt(0).toUpperCase()}
                                    alt="Profile"
                                    size={72}
                                    baseEffect={baseEffect}
                                    engineEnabled={identityEngineEnabled}
                                    gradient={!isCustomImage ? (AVATAR_GRADIENTS[profileImage] || AVATAR_GRADIENTS.default) : null}
                                    style={{ borderRadius: avatarShape }}
                                />
                            </div>
                            <h2 className={styles.name} style={{ fontFamily: selectedFont, color: textColor }}>
                                {finalTitle}
                                <span className={styles.verifiedBadge}>✓</span>
                            </h2>
                            <p className={styles.handle} style={{ color: textColor, opacity: 0.6 }}>@{username || 'username'}</p>
                            {renderSocials()}
                            <p className={styles.bio} style={{ color: textColor, opacity: 0.75 }}>{finalBio}</p>

                            {/* Newsletter Preview */}
                            {userData.newsletterConfig?.enabled && (
                                <div className={styles.leadCaptureContainer} style={{ background: cardBg, border: `1px solid ${cardBorder}` }}>
                                    <h3 style={{ color: textColor }}>{userData.newsletterConfig.title}</h3>
                                    <p style={{ color: textColor, opacity: 0.7 }}>{userData.newsletterConfig.description}</p>
                                    <input
                                        type="text"
                                        disabled
                                        placeholder={userData.newsletterConfig.emailPlaceholder}
                                        className={styles.leadInput}
                                        style={{ background: 'rgba(0,0,0,0.1)', color: textColor, borderColor: cardBorder }}
                                    />
                                    <button
                                        className={styles.leadBtn}
                                        style={{ background: textColor, color: backgroundColor }}
                                    >
                                        {userData.newsletterConfig.buttonText}
                                    </button>
                                </div>
                            )}

                            {/* Shouts Preview (Placeholder or real if available) */}
                            {userData.shouts && userData.shouts.length > 0 && (
                                <div className={styles.linksContainer} style={{ marginBottom: '1rem', gap: '8px' }}>
                                    {userData.shouts.slice(0, 2).map((shout, i) => (
                                        <div key={i} className={styles.linkCard} style={{
                                            display: 'block',
                                            background: cardBg,
                                            border: `1px solid ${cardBorder}`,
                                            padding: '10px'
                                        }}>
                                            <p style={{ fontSize: '10px', color: textColor, opacity: 0.5, marginBottom: '4px' }}>
                                                Just now
                                            </p>
                                            <div style={{ fontSize: '12px', color: textColor }}>{shout.content}</div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className={styles.linksHeader} style={{ color: textColor, opacity: 0.85 }}>ALL MY LINKS 👇</div>
                        </div>

                        {/* Links Section */}
                        <div className={styles.linksContainer} style={{ gap: `${spacing.vertical}px` }}>
                            {combinedLinks.filter(l => l.enabled).map((link, index) => {
                                const platform = link.title?.toLowerCase() || (link.type === 'lead_capture' ? 'newsletter' : 'default');
                                const config = PLATFORM_CONFIG[platform] || PLATFORM_CONFIG.website;
                                const Icon = config?.Icon || LinkIcon;
                                const linkKey = link.id || `link-${index}`;

                                const handleLinkClick = async () => {
                                    try {
                                        await axiosClient.post('/analytics/track', {
                                            eventType: 'click',
                                            hubId: userData.hubId,
                                            linkId: link.id,
                                            metadata: { title: link.title }
                                        });
                                    } catch (err) {
                                        console.error('Failed to track click:', err);
                                    }
                                };

                                let finalUrl = link.url;
                                if (finalUrl && !finalUrl.startsWith('http') && !finalUrl.startsWith('mailto:')) {
                                    finalUrl = `https://${finalUrl}`;
                                }

                                return (
                                    <a
                                        key={linkKey}
                                        href={finalUrl}
                                        onClick={handleLinkClick}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.linkCard}
                                        style={computedButtonStyle}
                                    >
                                        <div
                                            className={styles.linkIcon}
                                            style={{
                                                background: config?.bg || '#8B5CF6',
                                                boxShadow: `0 3px 10px ${config?.bg || '#8B5CF6'}40`,
                                            }}
                                        >
                                            <Icon width={18} height={18} />
                                        </div>
                                        <span className={styles.linkTitle}>{link.title}</span>
                                        <span className={styles.linkArrow} style={{ opacity: 0.5 }}>→</span>
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {showBranding && (
                        <div className={styles.footerBranding} style={{ color: textColor, opacity: 0.3 }}>
                            BUILT WITH LINK.ME
                        </div>
                    )}

                    {shouldShowAIChat && <VisitorAIChat userData={userData} />}
                </div>
            </div>
        </div>
    );
};

export default MobilePreview;
