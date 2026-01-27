import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import styles from './SharePanel.module.css';

// Social platforms for the grid
const SOCIAL_GRID = [
    { id: 'tiktok', name: 'TikTok', color: '#000', icon: '♪' },
    { id: 'linkedin', name: 'LinkedIn', color: '#0077B5', icon: 'in' },
    { id: 'twitch', name: 'Twitch', color: '#9146FF', icon: '◖' },
    { id: 'twitter', name: 'X', color: '#000', icon: '𝕏' },
    { id: 'youtube', name: 'YouTube', color: '#FF0000', icon: '▶' },
    { id: 'soundcloud', name: 'SoundCloud', color: '#FF5500', icon: '☁' },
];

// Recommended platforms
const RECOMMENDED = [
    { id: 'instagram', name: 'Instagram', color: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', icon: '📷' },
    { id: 'tiktok', name: 'TikTok', color: '#000', icon: '♪' },
    { id: 'youtube', name: 'YouTube', color: '#FF0000', icon: '▶' },
    { id: 'pinterest', name: 'Pinterest', color: '#E60023', icon: '📌' },
];

/**
 * SharePanel - Right-side slide-in panel for sharing Sigma.Link.
 * Supports step-based navigation: home, socials, qr
 */
const SharePanel = ({ isOpen, onClose, username }) => {
    const [step, setStep] = useState('home');
    const [copied, setCopied] = useState(false);
    const [qrColor, setQrColor] = useState('#000000');
    const [qrLogo, setQrLogo] = useState(null);
    const logoInputRef = useRef(null);
    const linktreeUrl = `linktr.ee/${username}`;

    // Preset colors for QR
    const PRESET_COLORS = [
        { id: 'black', color: '#000000' },
        { id: 'blue', color: '#0066FF' },
        { id: 'pink', color: '#E91E8C' },
    ];

    // Reset step on close (but keep QR customization)
    useEffect(() => {
        if (!isOpen) setStep('home');
    }, [isOpen]);

    // Close on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(`https://${linktreeUrl}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleOpenLinktree = () => {
        window.open(`https://${linktreeUrl}`, '_blank');
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
                {step === 'home' && (
                    <>
                        <header className={styles.header}>
                            <h2>Share your Sigma.Link</h2>
                            <button className={styles.closeBtn} onClick={onClose}>×</button>
                        </header>

                        <p className={styles.subtitle}>
                            Get more visitors by sharing your Sigma.Link everywhere.
                        </p>

                        <nav className={styles.actionsList}>
                            <button className={styles.actionItem} onClick={() => setStep('socials')}>
                                <div className={styles.actionIcon} style={{ background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)' }}>🔗</div>
                                <span className={styles.actionLabel}>Add to your socials</span>
                                <span className={styles.chevron}>›</span>
                            </button>

                            <button className={styles.actionItem}>
                                <div className={styles.actionIcon} style={{ background: '#f0f0f0' }}>📤</div>
                                <span className={styles.actionLabel}>Share my Sigma.Link to...</span>
                                <span className={styles.chevron}>›</span>
                            </button>

                            <button className={styles.actionItem} onClick={() => setStep('qr')}>
                                <div className={styles.actionIcon} style={{ background: '#7c3aed' }}>
                                    <span style={{ color: '#fff' }}>▦</span>
                                </div>
                                <span className={styles.actionLabel}>My Sigma.Link QR code</span>
                                <span className={styles.chevron}>›</span>
                            </button>

                            <button className={styles.actionItem}>
                                <div className={styles.actionIcon} style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                                    <span style={{ color: '#fff' }}>📷</span>
                                </div>
                                <span className={styles.actionLabel}>Send Instagram Auto-DMs</span>
                                <span className={styles.chevron}>›</span>
                            </button>

                            <button className={styles.actionItem} onClick={handleOpenLinktree}>
                                <div className={styles.actionIcon} style={{ background: 'linear-gradient(135deg, #43e060, #2dc58b)' }}>🌐</div>
                                <span className={styles.actionLabel}>Open my Sigma.Link</span>
                                <span className={styles.externalIcon}>↗</span>
                            </button>
                        </nav>

                        <div className={styles.urlSection}>
                            <div className={styles.urlBox}>
                                <span className={styles.treeIcon}>🌳</span>
                                <span className={styles.urlText}>{linktreeUrl}</span>
                                <button className={styles.copyBtn} onClick={handleCopy}>
                                    {copied ? '✓' : 'Copy'}
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {step === 'socials' && (
                    <>
                        <header className={styles.header}>
                            <button className={styles.backBtn} onClick={() => setStep('home')}>‹</button>
                            <h2 className={styles.centerTitle}>Add Sigma.Link to your socials</h2>
                            <button className={styles.closeBtn} onClick={onClose}>×</button>
                        </header>

                        <p className={styles.subtitle}>
                            Add your Sigma.Link URL to your social profiles for the world to easily find your Sigma.Link.
                        </p>

                        <div className={styles.socialGrid}>
                            {SOCIAL_GRID.map(platform => (
                                <button
                                    key={platform.id}
                                    className={styles.socialGridItem}
                                    style={{ background: platform.color }}
                                >
                                    <span>{platform.icon}</span>
                                </button>
                            ))}
                        </div>

                        <div className={styles.recommendedSection}>
                            <h3>Recommended for you:</h3>
                            <div className={styles.recommendedList}>
                                {RECOMMENDED.map(platform => (
                                    <button
                                        key={platform.id}
                                        className={styles.recommendedItem}
                                        onClick={() => setStep(platform.id)}
                                    >
                                        <div
                                            className={styles.recommendedIcon}
                                            style={{ background: platform.color }}
                                        >
                                            <span style={{ color: '#fff' }}>{platform.icon}</span>
                                        </div>
                                        <span className={styles.recommendedLabel}>{platform.name}</span>
                                        <span className={styles.chevron}>›</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}

                {step === 'instagram' && (
                    <>
                        <header className={styles.header}>
                            <button className={styles.backBtn} onClick={() => setStep('socials')}>‹</button>
                            <h2 className={styles.centerTitle}>Instagram</h2>
                            <button className={styles.closeBtn} onClick={onClose}>×</button>
                        </header>

                        <p className={styles.subtitle}>
                            Add your Sigma.Link to your Instagram profile. Simply copy your Sigma.Link URL, go to <strong>Edit Profile</strong>, and paste it into the <strong>Website</strong> field.
                        </p>

                        <div className={styles.previewContainer}>
                            <div className={styles.previewImage}>
                                <div className={styles.previewPlaceholder}>
                                    <div className={styles.mockProfile}>
                                        <div className={styles.mockAvatar}></div>
                                        <div className={styles.mockText}></div>
                                        <div className={styles.mockGrid}>
                                            <div></div><div></div><div></div>
                                            <div></div><div></div><div></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={styles.urlSection}>
                            <div className={styles.urlBox}>
                                <span className={styles.treeIcon}>🌳</span>
                                <span className={styles.urlText}>{linktreeUrl}</span>
                                <button className={styles.copyBtn} onClick={handleCopy}>
                                    {copied ? '✓' : 'Copy'}
                                </button>
                            </div>
                        </div>

                        <div className={styles.goToSection}>
                            <button
                                className={styles.goToButton}
                                onClick={() => window.open('https://instagram.com', '_blank')}
                            >
                                <div className={styles.goToIcon} style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                                    <span style={{ color: '#fff' }}>📷</span>
                                </div>
                                <span className={styles.goToLabel}>Go to my Instagram</span>
                                <span className={styles.chevron}>›</span>
                            </button>
                        </div>
                    </>
                )}

                {step === 'qr' && (
                    <>
                        <header className={styles.header}>
                            <button className={styles.backBtn} onClick={() => setStep('home')}>‹</button>
                            <h2 className={styles.centerTitle}>QR Code</h2>
                            <button className={styles.closeBtn} onClick={onClose}>×</button>
                        </header>

                        <p className={styles.subtitle}>
                            Here is your unique Sigma.Link QR code that will direct people to your Sigma.Link when scanned.
                        </p>

                        <div className={styles.qrContainer}>
                            <div className={styles.qrWrapper} id="qr-code">
                                <QRCodeSVG
                                    value={`https://${linktreeUrl}`}
                                    size={160}
                                    level="H"
                                    includeMargin={true}
                                    fgColor={qrColor}
                                />
                                {qrLogo ? (
                                    <img src={qrLogo} alt="Logo" className={styles.qrLogoImg} />
                                ) : (
                                    <div className={styles.qrLogo}>✦</div>
                                )}
                            </div>
                        </div>

                        <div className={styles.qrActions}>
                            <button className={styles.actionItem} onClick={() => setStep('qr-customize')}>
                                <div className={styles.actionIcon} style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
                                    <span style={{ color: '#fff' }}>▦</span>
                                </div>
                                <span className={styles.actionLabel}>Customize</span>
                                <span className={styles.chevron}>›</span>
                            </button>

                            <button
                                className={styles.downloadItem}
                                onClick={() => {
                                    const svg = document.querySelector('#qr-code svg');
                                    if (svg) {
                                        const canvas = document.createElement('canvas');
                                        const ctx = canvas.getContext('2d');
                                        const data = new XMLSerializer().serializeToString(svg);
                                        const img = new Image();
                                        img.onload = () => {
                                            canvas.width = img.width;
                                            canvas.height = img.height;
                                            ctx.drawImage(img, 0, 0);
                                            const a = document.createElement('a');
                                            a.download = `linktree-qr-${username}.png`;
                                            a.href = canvas.toDataURL('image/png');
                                            a.click();
                                        };
                                        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(data)));
                                    }
                                }}
                            >
                                <div className={styles.downloadInfo}>
                                    <span className={styles.downloadLabel}>Download PNG</span>
                                    <span className={styles.downloadSub}>High quality image</span>
                                </div>
                                <span className={styles.fileType}>.PNG</span>
                                <span className={styles.downloadIcon}>⬇</span>
                            </button>

                            <button
                                className={styles.downloadItem}
                                onClick={() => {
                                    const svg = document.querySelector('#qr-code svg');
                                    if (svg) {
                                        const data = new XMLSerializer().serializeToString(svg);
                                        const blob = new Blob([data], { type: 'image/svg+xml' });
                                        const url = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.download = `linktree-qr-${username}.svg`;
                                        a.href = url;
                                        a.click();
                                        URL.revokeObjectURL(url);
                                    }
                                }}
                            >
                                <div className={styles.downloadInfo}>
                                    <span className={styles.downloadLabel}>Download SVG</span>
                                    <span className={styles.downloadSub}>Scalable vector graphic</span>
                                </div>
                                <span className={styles.fileType}>.SVG</span>
                                <span className={styles.downloadIcon}>⬇</span>
                            </button>
                        </div>
                    </>
                )}

                {step === 'qr-customize' && (
                    <>
                        <header className={styles.header}>
                            <button className={styles.backBtn} onClick={() => setStep('qr')}>‹</button>
                            <h2 className={styles.centerTitle}>Customize QR code</h2>
                            <button className={styles.closeBtn} onClick={onClose}>×</button>
                        </header>

                        <div className={styles.qrContainer}>
                            <div className={styles.qrWrapper}>
                                <QRCodeSVG
                                    value={`https://${linktreeUrl}`}
                                    size={140}
                                    level="H"
                                    includeMargin={true}
                                    fgColor={qrColor}
                                />
                                {qrLogo ? (
                                    <img src={qrLogo} alt="Logo" className={styles.qrLogoImg} />
                                ) : (
                                    <div className={styles.qrLogo}>✦</div>
                                )}
                            </div>
                        </div>

                        <div className={styles.customizeSection}>
                            <h3>QR color</h3>
                            <div className={styles.colorRow}>
                                {PRESET_COLORS.map(preset => (
                                    <button
                                        key={preset.id}
                                        className={`${styles.colorCircle} ${qrColor === preset.color ? styles.selected : ''}`}
                                        style={{ background: preset.color }}
                                        onClick={() => setQrColor(preset.color)}
                                    />
                                ))}
                            </div>
                            <div className={styles.hexRow}>
                                <div
                                    className={styles.hexPreview}
                                    style={{ background: qrColor }}
                                />
                                <input
                                    type="text"
                                    className={styles.hexInput}
                                    value={qrColor}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) {
                                            setQrColor(val);
                                        }
                                    }}
                                    placeholder="#4ddb00"
                                />
                            </div>
                        </div>

                        <div className={styles.customizeSection}>
                            <h3>Custom logo</h3>
                            <div className={styles.logoRow}>
                                <div className={styles.logoPreview}>
                                    {qrLogo ? (
                                        <img src={qrLogo} alt="Logo" />
                                    ) : (
                                        <span>SL</span>
                                    )}
                                </div>
                                <div className={styles.logoButtons}>
                                    <button
                                        className={styles.changeBtn}
                                        onClick={() => logoInputRef.current?.click()}
                                    >
                                        Change
                                    </button>
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => setQrLogo(null)}
                                    >
                                        Remove
                                    </button>
                                </div>
                                <input
                                    ref={logoInputRef}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => setQrLogo(reader.result);
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default SharePanel;
