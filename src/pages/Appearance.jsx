import React, { useState, useEffect, useCallback, useRef } from 'react';
import styles from './Appearance.module.css';
import MobilePreview from '../components/MobilePreview';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import {
    InstagramIcon, YouTubeIcon, TikTokIcon, SpotifyIcon,
    PinterestIcon, FacebookIcon, TwitterIcon, LinkIcon,
    WhatsAppIcon, SnapchatIcon, SoundCloudIcon, ThreadsIcon, EmailIcon
} from '../components/Icons';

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
};

// Extended themes collection - 15+ professional themes
const THEMES = [
    // Light themes
    { id: 'air-white', name: 'Air White', background: '#ffffff', color: '#000000', secondary: '#f3f3f1', category: 'light' },
    { id: 'snow', name: 'Snow', background: '#fafafa', color: '#1a1a1a', secondary: '#f0f0f0', category: 'light' },
    { id: 'cream', name: 'Cream', background: '#fdf6e3', color: '#5c4a32', secondary: '#eee8d5', category: 'light' },
    { id: 'mint', name: 'Mint Fresh', background: '#e0f2f1', color: '#004d40', secondary: '#b2dfdb', category: 'light' },
    { id: 'sky', name: 'Sky Blue', background: '#e3f2fd', color: '#0d47a1', secondary: '#bbdefb', category: 'light' },
    { id: 'lavender', name: 'Lavender', background: '#f3e5f5', color: '#4a148c', secondary: '#e1bee7', category: 'light' },
    { id: 'peach', name: 'Peach', background: '#fff3e0', color: '#e65100', secondary: '#ffe0b2', category: 'light' },
    { id: 'rose', name: 'Rose', background: '#fce4ec', color: '#880e4f', secondary: '#f8bbd9', category: 'light' },
    // Dark themes
    { id: 'air-black', name: 'Air Black', background: '#000000', color: '#ffffff', secondary: '#1a1a1a', category: 'dark' },
    { id: 'carbon', name: 'Carbon', background: '#131313', color: '#ffffff', secondary: '#2e2e2e', category: 'dark' },
    { id: 'midnight', name: 'Midnight', background: '#0f0f23', color: '#e0e0ff', secondary: '#1a1a3e', category: 'dark' },
    { id: 'forest', name: 'Forest', background: '#1b2d1b', color: '#c8e6c9', secondary: '#2e4d2e', category: 'dark' },
    { id: 'ocean', name: 'Ocean', background: '#0d1b2a', color: '#e0f7fa', secondary: '#1b3a4b', category: 'dark' },
    { id: 'wine', name: 'Wine', background: '#2d1b1b', color: '#ffcdd2', secondary: '#4d2e2e', category: 'dark' },
    { id: 'space', name: 'Space', background: '#1a1a2e', color: '#eaeaea', secondary: '#16213e', category: 'dark' },
];

// Gradient presets
const GRADIENT_PRESETS = [
    { id: 'sunset', name: 'Sunset', colors: ['#ff7e5f', '#feb47b'], direction: '135deg' },
    { id: 'ocean', name: 'Ocean', colors: ['#2193b0', '#6dd5ed'], direction: '135deg' },
    { id: 'forest', name: 'Forest', colors: ['#134e5e', '#71b280'], direction: '135deg' },
    { id: 'purple', name: 'Purple Haze', colors: ['#7028e4', '#e5b2ca'], direction: '135deg' },
    { id: 'fire', name: 'Fire', colors: ['#f12711', '#f5af19'], direction: '135deg' },
    { id: 'midnight', name: 'Midnight', colors: ['#232526', '#414345'], direction: '135deg' },
    { id: 'rainbow', name: 'Rainbow', colors: ['#f093fb', '#f5576c', '#ffd34e'], direction: '135deg' },
    { id: 'northern', name: 'Northern Lights', colors: ['#00d2ff', '#3a7bd5', '#9d50bb'], direction: '135deg' },
];

// Extended font collection
const FONTS = [
    { id: 'inter', name: 'Inter', family: "'Inter', sans-serif" },
    { id: 'poppins', name: 'Poppins', family: "'Poppins', sans-serif" },
    { id: 'roboto', name: 'Roboto', family: "'Roboto', sans-serif" },
    { id: 'outfit', name: 'Outfit', family: "'Outfit', sans-serif" },
    { id: 'montserrat', name: 'Montserrat', family: "'Montserrat', sans-serif" },
    { id: 'playfair', name: 'Playfair Display', family: "'Playfair Display', serif" },
    { id: 'space-grotesk', name: 'Space Grotesk', family: "'Space Grotesk', sans-serif" },
    { id: 'dm-sans', name: 'DM Sans', family: "'DM Sans', sans-serif" },
    { id: 'nunito', name: 'Nunito', family: "'Nunito', sans-serif" },
    { id: 'raleway', name: 'Raleway', family: "'Raleway', sans-serif" },
];

// Extended button styles
const BUTTONS = [
    { id: 'fill-rounded', name: 'Fill Rounded', style: { borderRadius: '40px', background: '#000', color: '#fff' } },
    { id: 'fill-square', name: 'Fill Square', style: { borderRadius: '4px', background: '#000', color: '#fff' } },
    { id: 'fill-soft', name: 'Fill Soft', style: { borderRadius: '12px', background: '#000', color: '#fff' } },
    { id: 'outline-rounded', name: 'Outline Rounded', style: { borderRadius: '40px', border: '2px solid #000', background: 'transparent', color: '#000' } },
    { id: 'outline-square', name: 'Outline Square', style: { borderRadius: '4px', border: '2px solid #000', background: 'transparent', color: '#000' } },
    { id: 'outline-soft', name: 'Outline Soft', style: { borderRadius: '12px', border: '2px solid #000', background: 'transparent', color: '#000' } },
    { id: 'shadow-rounded', name: 'Shadow Pill', style: { borderRadius: '40px', background: '#000', color: '#fff', boxShadow: '0 4px 14px rgba(0,0,0,0.3)' } },
    { id: 'glow-rounded', name: 'Glow Pill', style: { borderRadius: '40px', background: '#7839EE', color: '#fff', boxShadow: '0 0 20px rgba(120,57,238,0.5)' } },
];

// Background patterns
const PATTERNS = [
    { id: 'none', name: 'None', icon: '⬜' },
    { id: 'dots', name: 'Dots', icon: '⋯' },
    { id: 'grid', name: 'Grid', icon: '▦' },
    { id: 'lines', name: 'Lines', icon: '═' },
    { id: 'waves', name: 'Waves', icon: '〰' },
];

// Avatar shapes
const AVATAR_SHAPES = [
    { id: 'circle', name: 'Circle', radius: '50%' },
    { id: 'rounded-square', name: 'Rounded', radius: '20%' },
    { id: 'square', name: 'Square', radius: '8px' },
];

// Social icon styles
const SOCIAL_ICON_STYLES = [
    { id: 'filled', name: 'Filled', desc: 'Solid colored icons' },
    { id: 'outlined', name: 'Outlined', desc: 'Border only icons' },
    { id: 'minimal', name: 'Minimal', desc: 'Simple line icons' },
];

// Base visual effects
const BASE_EFFECTS = [
    { id: 'none', name: 'Static', desc: 'No interactive effect', icon: '🖼️' },
    { id: 'follow', name: 'Focus', desc: 'Depth parallax follow', icon: '🎯' },
    { id: 'magnetic', name: 'Magnetic', desc: 'Strong attraction to cursor', icon: '🧲' },
];

// Signature visual effects
const SIGNATURE_EFFECTS = [
    { id: 'holographic', name: 'Holographic Identity', desc: 'Prismatic multi-layer reveal', icon: '🔮' },
    { id: 'reality-glitch', name: 'Reality Glitch', desc: 'RGB split & noise burst', icon: '⚡' },
    { id: 'portal-reveal', name: 'Portal Reveal', desc: 'Swirling dimension portal', icon: '🌀' },
    { id: 'cyber-mask', name: 'Cyber Mask', desc: 'Digital HUD & grid overlay', icon: '🤖' },
];


const Appearance = () => {
    const { userData, updateUserData } = useOnboarding();
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [hub, setHub] = useState(null);
    const [localLinks, setLocalLinks] = useState([]);
    const [activeTab, setActiveTab] = useState('themes');
    const saveTimeoutRef = useRef(null);

    // Current settings from userData with expanded defaults
    const {
        theme = 'air-white',
        font = 'inter',
        buttonStyle = 'fill-rounded',
        customBg = '',
        customColor = '#1a1a1a',
        showBranding = true,
        profileLayout = 'list',
        baseEffect = 'none',
        identityEngineEnabled = false,
        profileOverlayImage = null,
        // New customization fields
        backgroundGradient = { enabled: false, colors: ['#ff7e5f', '#feb47b'], direction: '135deg' },
        backgroundPattern = { type: 'none', opacity: 0.1 },
        buttonConfig = { color: '#000000', textColor: '#ffffff', shadow: false, glow: false },
        avatarConfig = { borderColor: 'transparent', borderWidth: 0, shadow: false, shape: 'circle' },
        cardStyle = { blur: 0, opacity: 1, borderRadius: 20 },
        socialIconStyle = 'filled',
        spacing = { vertical: 12, horizontal: 16 },
    } = userData;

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
    const activePlatforms = React.useMemo(() => {
        return localLinks
            .filter(l => l.enabled)
            .map(l => detectPlatform(l.url, l.label))
            .filter(Boolean);
    }, [localLinks]);

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        try {
            const res = await axiosClient.get('/hubs');
            if (res.data.data.length > 0) {
                const currentHub = res.data.data[0];
                setHub(currentHub);

                // Sync onboarding context with backend data
                updateUserData('theme', currentHub.theme?.id || 'air-white');
                updateUserData('font', currentHub.font || 'inter');
                updateUserData('buttonStyle', currentHub.buttonStyle || 'fill-rounded');
                updateUserData('profileLayout', currentHub.profileLayout || 'list');
                updateUserData('baseEffect', currentHub.baseEffect || 'none');
                updateUserData('identityEngineEnabled', currentHub.identityEngineEnabled || false);
                updateUserData('showBranding', currentHub.showBranding !== undefined ? currentHub.showBranding : true);
                updateUserData('customBg', currentHub.theme?.backgroundColor || '');
                updateUserData('customColor', currentHub.theme?.textColor || '#1a1a1a');

                // New customization fields
                if (currentHub.backgroundGradient) {
                    updateUserData('backgroundGradient', currentHub.backgroundGradient);
                }
                if (currentHub.backgroundPattern) {
                    updateUserData('backgroundPattern', currentHub.backgroundPattern);
                }
                if (currentHub.buttonConfig) {
                    updateUserData('buttonConfig', currentHub.buttonConfig);
                }
                if (currentHub.avatarConfig) {
                    updateUserData('avatarConfig', currentHub.avatarConfig);
                }
                if (currentHub.cardStyle) {
                    updateUserData('cardStyle', currentHub.cardStyle);
                }
                if (currentHub.socialIconStyle) {
                    updateUserData('socialIconStyle', currentHub.socialIconStyle);
                }
                if (currentHub.spacing) {
                    updateUserData('spacing', currentHub.spacing);
                }

                // Fetch links for the preview
                const linksRes = await axiosClient.get(`/hubs/${currentHub._id}/links`);
                setLocalLinks(linksRes.data.data.map(l => ({ ...l, enabled: l.isActive, title: l.label })));
            }
        } catch (err) {
            console.error('Failed to fetch appearance data:', err);
        } finally {
            setIsLoading(false);
        }
    }, [updateUserData]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const saveSettings = useCallback(async (updates) => {
        if (!hub) return;
        try {
            await axiosClient.put(`/hubs/${hub._id}`, updates);
        } catch (err) {
            console.error('Failed to save appearance settings:', err);
        }
    }, [hub]);

    const debouncedSave = (updates) => {
        if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
        saveTimeoutRef.current = setTimeout(() => {
            saveSettings(updates);
        }, 800);
    };

    // Handlers
    const handleThemeSelect = (themeId) => {
        const selectedTheme = THEMES.find(t => t.id === themeId);
        updateUserData('theme', themeId);
        updateUserData('customBg', selectedTheme?.background || '');
        updateUserData('customColor', selectedTheme?.color || '#1a1a1a');
        debouncedSave({
            theme: {
                id: themeId,
                backgroundColor: selectedTheme?.background,
                textColor: selectedTheme?.color
            }
        });
    };

    const handleGradientSelect = (preset) => {
        const newGradient = { enabled: true, colors: preset.colors, direction: preset.direction };
        updateUserData('backgroundGradient', newGradient);
        debouncedSave({ backgroundGradient: newGradient });
    };

    const handleGradientToggle = () => {
        const newGradient = { ...backgroundGradient, enabled: !backgroundGradient.enabled };
        updateUserData('backgroundGradient', newGradient);
        debouncedSave({ backgroundGradient: newGradient });
    };

    const handlePatternSelect = (patternType) => {
        const newPattern = { ...backgroundPattern, type: patternType };
        updateUserData('backgroundPattern', newPattern);
        debouncedSave({ backgroundPattern: newPattern });
    };

    const handlePatternOpacity = (opacity) => {
        const newPattern = { ...backgroundPattern, opacity: parseFloat(opacity) };
        updateUserData('backgroundPattern', newPattern);
        debouncedSave({ backgroundPattern: newPattern });
    };

    const handleFontSelect = (fontId) => {
        updateUserData('font', fontId);
        debouncedSave({ font: fontId });
    };

    const handleButtonStyleSelect = (styleId) => {
        updateUserData('buttonStyle', styleId);
        debouncedSave({ buttonStyle: styleId });
    };

    const handleButtonColorChange = (key, value) => {
        const newConfig = { ...buttonConfig, [key]: value };
        updateUserData('buttonConfig', newConfig);
        debouncedSave({ buttonConfig: newConfig });
    };

    const handleButtonToggle = (key) => {
        const newConfig = { ...buttonConfig, [key]: !buttonConfig[key] };
        updateUserData('buttonConfig', newConfig);
        debouncedSave({ buttonConfig: newConfig });
    };

    const handleAvatarShapeSelect = (shape) => {
        const newConfig = { ...avatarConfig, shape };
        updateUserData('avatarConfig', newConfig);
        debouncedSave({ avatarConfig: newConfig });
    };

    const handleAvatarBorderChange = (key, value) => {
        const newConfig = { ...avatarConfig, [key]: value };
        updateUserData('avatarConfig', newConfig);
        debouncedSave({ avatarConfig: newConfig });
    };

    const handleAvatarToggle = (key) => {
        const newConfig = { ...avatarConfig, [key]: !avatarConfig[key] };
        updateUserData('avatarConfig', newConfig);
        debouncedSave({ avatarConfig: newConfig });
    };

    const handleCardStyleChange = (key, value) => {
        const newConfig = { ...cardStyle, [key]: parseFloat(value) };
        updateUserData('cardStyle', newConfig);
        debouncedSave({ cardStyle: newConfig });
    };

    const handleSocialIconStyleSelect = (style) => {
        updateUserData('socialIconStyle', style);
        debouncedSave({ socialIconStyle: style });
    };

    const handleSpacingChange = (key, value) => {
        const newSpacing = { ...spacing, [key]: parseInt(value) };
        updateUserData('spacing', newSpacing);
        debouncedSave({ spacing: newSpacing });
    };

    const handleLayoutSelect = (layoutId) => {
        updateUserData('profileLayout', layoutId);
        debouncedSave({ profileLayout: layoutId });
    };

    const handleBaseEffectSelect = (effectId) => {
        updateUserData('baseEffect', effectId);
        debouncedSave({ baseEffect: effectId });
    };

    const toggleIdentityEngine = () => {
        const newValue = !identityEngineEnabled;
        updateUserData('identityEngineEnabled', newValue);
        debouncedSave({ identityEngineEnabled: newValue });
    };

    const handleBrandingToggle = () => {
        const newValue = !showBranding;
        updateUserData('showBranding', newValue);
        debouncedSave({ showBranding: newValue });
    };

    // Tab navigation
    const tabs = [
        { id: 'themes', name: 'Themes', icon: '🎨' },
        { id: 'background', name: 'Background', icon: '🖼️' },
        { id: 'buttons', name: 'Buttons', icon: '🔘' },
        { id: 'typography', name: 'Typography', icon: '✍️' },
        { id: 'avatar', name: 'Avatar', icon: '👤' },
        { id: 'effects', name: 'Effects', icon: '✨' },
        { id: 'layout', name: 'Layout', icon: '📐' },
    ];

    return (
        <div className={styles.appearanceLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.customizerSection}>
                    <div className={styles.header}>
                        <h1>Appearance</h1>
                        <p className={styles.subtitle}>Create a profile that stands out. Make it uniquely yours.</p>
                    </div>

                    {/* Tab Navigation */}
                    <div className={styles.tabNav}>
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <span className={styles.tabIcon}>{tab.icon}</span>
                                <span className={styles.tabName}>{tab.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* THEMES TAB */}
                    {activeTab === 'themes' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <div className={styles.sectionHeader}>
                                    <h3>Light Themes</h3>
                                </div>
                                <div className={styles.themeGrid}>
                                    {THEMES.filter(t => t.category === 'light').map(t => (
                                        <div
                                            key={t.id}
                                            className={`${styles.themeCard} ${theme === t.id ? styles.active : ''}`}
                                            onClick={() => handleThemeSelect(t.id)}
                                        >
                                            <div className={styles.themePreview} style={{ background: t.background }}>
                                                <div className={styles.previewPill} style={{ background: t.color }}></div>
                                                <div className={styles.previewPill} style={{ background: t.color, opacity: 0.5 }}></div>
                                            </div>
                                            <span className={styles.themeName}>{t.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <div className={styles.sectionHeader}>
                                    <h3>Dark Themes</h3>
                                </div>
                                <div className={styles.themeGrid}>
                                    {THEMES.filter(t => t.category === 'dark').map(t => (
                                        <div
                                            key={t.id}
                                            className={`${styles.themeCard} ${theme === t.id ? styles.active : ''}`}
                                            onClick={() => handleThemeSelect(t.id)}
                                        >
                                            <div className={styles.themePreview} style={{ background: t.background }}>
                                                <div className={styles.previewPill} style={{ background: t.color }}></div>
                                                <div className={styles.previewPill} style={{ background: t.color, opacity: 0.5 }}></div>
                                            </div>
                                            <span className={styles.themeName}>{t.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Custom Colors</h3>
                                <div className={styles.controlBox}>
                                    <div className={styles.controlRow}>
                                        <label>Background Color</label>
                                        <input
                                            type="color"
                                            value={customBg || '#ffffff'}
                                            onChange={(e) => {
                                                updateUserData('customBg', e.target.value);
                                                debouncedSave({ theme: { ...userData.theme, backgroundColor: e.target.value } });
                                            }}
                                        />
                                    </div>
                                    <div className={styles.controlRow}>
                                        <label>Text Color</label>
                                        <input
                                            type="color"
                                            value={customColor}
                                            onChange={(e) => {
                                                updateUserData('customColor', e.target.value);
                                                debouncedSave({ theme: { ...userData.theme, textColor: e.target.value } });
                                            }}
                                        />
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* BACKGROUND TAB */}
                    {activeTab === 'background' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <div className={styles.sectionHeader}>
                                    <h3>Gradient Backgrounds</h3>
                                    <div
                                        className={`${styles.toggleSwitch} ${backgroundGradient.enabled ? styles.toggleOn : ''}`}
                                        onClick={handleGradientToggle}
                                    >
                                        <div className={styles.toggleKnob}></div>
                                    </div>
                                </div>
                                <div className={styles.gradientGrid}>
                                    {GRADIENT_PRESETS.map(preset => (
                                        <div
                                            key={preset.id}
                                            className={`${styles.gradientCard} ${backgroundGradient.enabled && backgroundGradient.colors.join() === preset.colors.join() ? styles.active : ''}`}
                                            onClick={() => handleGradientSelect(preset)}
                                            style={{
                                                background: `linear-gradient(${preset.direction}, ${preset.colors.join(', ')})`
                                            }}
                                        >
                                            <span className={styles.gradientName}>{preset.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Background Pattern</h3>
                                <div className={styles.patternGrid}>
                                    {PATTERNS.map(pattern => (
                                        <div
                                            key={pattern.id}
                                            className={`${styles.patternCard} ${backgroundPattern.type === pattern.id ? styles.active : ''}`}
                                            onClick={() => handlePatternSelect(pattern.id)}
                                        >
                                            <span className={styles.patternIcon}>{pattern.icon}</span>
                                            <span className={styles.patternName}>{pattern.name}</span>
                                        </div>
                                    ))}
                                </div>
                                {backgroundPattern.type !== 'none' && (
                                    <div className={styles.sliderControl}>
                                        <label>Pattern Opacity: {(backgroundPattern.opacity * 100).toFixed(0)}%</label>
                                        <input
                                            type="range"
                                            min="0.05"
                                            max="0.5"
                                            step="0.05"
                                            value={backgroundPattern.opacity}
                                            onChange={(e) => handlePatternOpacity(e.target.value)}
                                        />
                                    </div>
                                )}
                            </section>
                        </div>
                    )}

                    {/* BUTTONS TAB */}
                    {activeTab === 'buttons' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <h3>Button Style</h3>
                                <div className={styles.buttonGrid}>
                                    {BUTTONS.map(b => (
                                        <div
                                            key={b.id}
                                            className={`${styles.buttonCard} ${buttonStyle === b.id ? styles.active : ''}`}
                                            onClick={() => handleButtonStyleSelect(b.id)}
                                        >
                                            <div className={styles.btnPreview} style={b.style}>Button</div>
                                            <span className={styles.btnName}>{b.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Button Colors</h3>
                                <div className={styles.controlBox}>
                                    <div className={styles.controlRow}>
                                        <label>Button Background</label>
                                        <input
                                            type="color"
                                            value={buttonConfig.color}
                                            onChange={(e) => handleButtonColorChange('color', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.controlRow}>
                                        <label>Button Text</label>
                                        <input
                                            type="color"
                                            value={buttonConfig.textColor}
                                            onChange={(e) => handleButtonColorChange('textColor', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Button Effects</h3>
                                <div className={styles.toggleOptions}>
                                    <div
                                        className={`${styles.toggleOption} ${buttonConfig.shadow ? styles.active : ''}`}
                                        onClick={() => handleButtonToggle('shadow')}
                                    >
                                        <span className={styles.toggleLabel}>Shadow</span>
                                        <div className={`${styles.miniToggle} ${buttonConfig.shadow ? styles.on : ''}`}>
                                            <div className={styles.miniKnob}></div>
                                        </div>
                                    </div>
                                    <div
                                        className={`${styles.toggleOption} ${buttonConfig.glow ? styles.active : ''}`}
                                        onClick={() => handleButtonToggle('glow')}
                                    >
                                        <span className={styles.toggleLabel}>Glow Effect</span>
                                        <div className={`${styles.miniToggle} ${buttonConfig.glow ? styles.on : ''}`}>
                                            <div className={styles.miniKnob}></div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* TYPOGRAPHY TAB */}
                    {activeTab === 'typography' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <h3>Font Family</h3>
                                <div className={styles.fontList}>
                                    {FONTS.map(f => (
                                        <div
                                            key={f.id}
                                            className={`${styles.fontItem} ${font === f.id ? styles.active : ''}`}
                                            onClick={() => handleFontSelect(f.id)}
                                            style={{ fontFamily: f.family }}
                                        >
                                            <span className={styles.fontSample}>{f.name}</span>
                                            <span className={styles.fontPreview} style={{ fontFamily: f.family }}>Aa Bb Cc</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Social Icon Style</h3>
                                <div className={styles.iconStyleGrid}>
                                    {SOCIAL_ICON_STYLES.map(style => (
                                        <div
                                            key={style.id}
                                            className={`${styles.iconStyleCard} ${socialIconStyle === style.id ? styles.active : ''}`}
                                            onClick={() => handleSocialIconStyleSelect(style.id)}
                                        >
                                            <span className={styles.iconStyleName}>{style.name}</span>
                                            <span className={styles.iconStyleDesc}>{style.desc}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    )}

                    {/* AVATAR TAB */}
                    {activeTab === 'avatar' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <h3>Avatar Shape</h3>
                                <div className={styles.shapeGrid}>
                                    {AVATAR_SHAPES.map(shape => (
                                        <div
                                            key={shape.id}
                                            className={`${styles.shapeCard} ${avatarConfig.shape === shape.id ? styles.active : ''}`}
                                            onClick={() => handleAvatarShapeSelect(shape.id)}
                                        >
                                            <div
                                                className={styles.shapePreview}
                                                style={{ borderRadius: shape.radius }}
                                            ></div>
                                            <span className={styles.shapeName}>{shape.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Avatar Border</h3>
                                <div className={styles.controlBox}>
                                    <div className={styles.controlRow}>
                                        <label>Border Color</label>
                                        <input
                                            type="color"
                                            value={avatarConfig.borderColor === 'transparent' ? '#ffffff' : avatarConfig.borderColor}
                                            onChange={(e) => handleAvatarBorderChange('borderColor', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.sliderControl}>
                                        <label>Border Width: {avatarConfig.borderWidth}px</label>
                                        <input
                                            type="range"
                                            min="0"
                                            max="8"
                                            step="1"
                                            value={avatarConfig.borderWidth}
                                            onChange={(e) => handleAvatarBorderChange('borderWidth', parseInt(e.target.value))}
                                        />
                                    </div>
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Avatar Effects</h3>
                                <div className={styles.toggleOptions}>
                                    <div
                                        className={`${styles.toggleOption} ${avatarConfig.shadow ? styles.active : ''}`}
                                        onClick={() => handleAvatarToggle('shadow')}
                                    >
                                        <span className={styles.toggleLabel}>Drop Shadow</span>
                                        <div className={`${styles.miniToggle} ${avatarConfig.shadow ? styles.on : ''}`}>
                                            <div className={styles.miniKnob}></div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* EFFECTS TAB */}
                    {activeTab === 'effects' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <div className={styles.sectionHeader}>
                                    <h3>Base Visual Effect</h3>
                                    <span className={styles.premiumBadge}>VISUAL</span>
                                </div>
                                <p className={styles.sectionDesc}>Choose the visual style for your profile image.</p>

                                <div className={styles.effectGrid}>
                                    {BASE_EFFECTS.map(effect => (
                                        <div
                                            key={effect.id}
                                            className={`${styles.effectCard} ${baseEffect === effect.id ? styles.active : ''}`}
                                            onClick={() => handleBaseEffectSelect(effect.id)}
                                        >
                                            <div className={styles.effectIcon}>{effect.icon}</div>
                                            <div className={styles.effectDetails}>
                                                <span className={styles.effectName}>{effect.name}</span>
                                                <span className={styles.effectDesc}>{effect.desc}</span>
                                            </div>
                                            {baseEffect === effect.id && <div className={styles.check}>✓</div>}
                                        </div>
                                    ))}
                                </div>

                                <div className={styles.signatureHeader}>
                                    <span className={styles.fireEmoji}>🔥</span>
                                    <span className={styles.signatureTitle}>Signature Effects</span>
                                </div>

                                <div className={styles.effectGrid}>
                                    {SIGNATURE_EFFECTS.map(effect => (
                                        <div
                                            key={effect.id}
                                            className={`${styles.effectCard} ${styles.signatureCard} ${baseEffect === effect.id ? styles.active : ''}`}
                                            onClick={() => handleBaseEffectSelect(effect.id)}
                                        >
                                            <div className={`${styles.effectIcon} ${styles.signatureIcon}`}>{effect.icon}</div>
                                            <div className={styles.effectDetails}>
                                                <span className={styles.effectName}>{effect.name}</span>
                                                <span className={styles.effectDesc}>{effect.desc}</span>
                                            </div>
                                            {baseEffect === effect.id && <div className={styles.check}>✓</div>}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Card Blur (Glassmorphism)</h3>
                                <div className={styles.sliderControl}>
                                    <label>Blur Amount: {cardStyle.blur}px</label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="20"
                                        step="2"
                                        value={cardStyle.blur}
                                        onChange={(e) => handleCardStyleChange('blur', e.target.value)}
                                    />
                                </div>
                                <div className={styles.sliderControl}>
                                    <label>Background Opacity: {(cardStyle.opacity * 100).toFixed(0)}%</label>
                                    <input
                                        type="range"
                                        min="0.3"
                                        max="1"
                                        step="0.1"
                                        value={cardStyle.opacity}
                                        onChange={(e) => handleCardStyleChange('opacity', e.target.value)}
                                    />
                                </div>
                            </section>

                            <section className={styles.section}>
                                <div className={styles.identityEngineCard}>
                                    <div className={styles.enginePreview}>
                                        <div className={styles.engineIcon}>⚡</div>
                                        <div className={styles.enginePulse}></div>
                                    </div>
                                    <div className={styles.engineDetails}>
                                        <div className={styles.engineHeader}>
                                            <span className={styles.engineName}>Identity Engine</span>
                                            <span className={styles.flagshipBadge}>PROTOTYPE</span>
                                        </div>
                                        <p className={styles.engineDesc}>
                                            A behavior-driven layer that reacts to how visitors interact with your profile.
                                        </p>
                                    </div>
                                    <div
                                        className={`${styles.engineToggle} ${identityEngineEnabled ? styles.enabled : ''}`}
                                        onClick={toggleIdentityEngine}
                                    >
                                        {identityEngineEnabled ? 'ENABLED' : 'ENABLE'}
                                    </div>
                                </div>
                            </section>
                        </div>
                    )}

                    {/* LAYOUT TAB */}
                    {activeTab === 'layout' && (
                        <div className={styles.tabContent}>
                            <section className={styles.section}>
                                <h3>Profile Layout</h3>
                                <div className={styles.layoutGrid}>
                                    {[
                                        { id: 'list', name: 'List', icon: '☰' },
                                        { id: 'grid', name: 'Grid', icon: '▦' },
                                        { id: 'carousel', name: 'Carousel', icon: '↔' },
                                    ].map(l => (
                                        <div
                                            key={l.id}
                                            className={`${styles.layoutCard} ${profileLayout === l.id ? styles.active : ''}`}
                                            onClick={() => handleLayoutSelect(l.id)}
                                        >
                                            <div className={styles.layoutIcon}>{l.icon}</div>
                                            <span className={styles.layoutName}>{l.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Spacing</h3>
                                <div className={styles.sliderControl}>
                                    <label>Vertical Gap: {spacing.vertical}px</label>
                                    <input
                                        type="range"
                                        min="4"
                                        max="24"
                                        step="2"
                                        value={spacing.vertical}
                                        onChange={(e) => handleSpacingChange('vertical', e.target.value)}
                                    />
                                </div>
                                <div className={styles.sliderControl}>
                                    <label>Horizontal Padding: {spacing.horizontal}px</label>
                                    <input
                                        type="range"
                                        min="8"
                                        max="32"
                                        step="2"
                                        value={spacing.horizontal}
                                        onChange={(e) => handleSpacingChange('horizontal', e.target.value)}
                                    />
                                </div>
                            </section>

                            <section className={styles.section}>
                                <h3>Card Corner Radius</h3>
                                <div className={styles.sliderControl}>
                                    <label>Border Radius: {cardStyle.borderRadius}px</label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="40"
                                        step="4"
                                        value={cardStyle.borderRadius}
                                        onChange={(e) => handleCardStyleChange('borderRadius', e.target.value)}
                                    />
                                </div>
                            </section>

                            <section className={styles.section}>
                                <div className={styles.brandingHeader}>
                                    <h3>Link.me Branding</h3>
                                    <div
                                        className={`${styles.toggleSwitch} ${showBranding ? styles.toggleOn : ''}`}
                                        onClick={handleBrandingToggle}
                                    >
                                        <div className={styles.toggleKnob}></div>
                                    </div>
                                </div>
                                <p className={styles.sectionDesc}>Show or hide the "Built with Link.me" footer.</p>
                            </section>
                        </div>
                    )}
                </div>

                <div className={styles.previewSection}>
                    <MobilePreview userData={{
                        ...userData,
                        profileTitle: hub?.title || user?.name || userData.profileTitle,
                        bio: hub?.description || user?.bio || userData.bio,
                        profileImage: hub?.avatar || user?.avatar || userData.profileImage,
                        accentColor: hub?.theme?.accentColor || userData.accentColor,
                        hubId: hub?._id,
                        selectedPlatforms: activePlatforms,
                        displayLinks: localLinks.filter(l => l.enabled),
                        backgroundGradient,
                        backgroundPattern,
                        buttonConfig,
                        avatarConfig,
                        cardStyle,
                        socialIconStyle,
                        spacing,
                    }} />
                </div>
            </div>
        </div>
    );
};

export default Appearance;
