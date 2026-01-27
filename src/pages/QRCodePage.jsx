import React, { useState, useRef } from 'react';
import styles from './QRCodePage.module.css';
import { QRCodeSVG } from 'qrcode.react';
import { useOnboarding } from '../context/OnboardingContext';

const QRCodePage = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;
    const [qrColor, setQrColor] = useState('#000000');
    const [bgColor, setBgColor] = useState('#ffffff');
    const [includeLogo, setIncludeLogo] = useState(false);
    const [trackScans, setTrackScans] = useState(true);
    const [logo, setLogo] = useState(null);
    const qrRef = useRef();

    const linktreeUrl = `https://linktr.ee/${username}`;

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setLogo(event.target.result);
            reader.readAsDataURL(file);
        }
    };

    const downloadQR = (format) => {
        const svg = qrRef.current.querySelector('svg');
        if (!svg) return;
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = 1000;
            canvas.height = 1000;
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, 1000, 1000);

            if (format === 'png') {
                const pngFile = canvas.toDataURL('image/png');
                const downloadLink = document.createElement('a');
                downloadLink.download = `qrcode-${username}.png`;
                downloadLink.href = pngFile;
                downloadLink.click();
            } else {
                const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                const svgUrl = URL.createObjectURL(svgBlob);
                const downloadLink = document.createElement('a');
                downloadLink.download = `qrcode-${username}.svg`;
                downloadLink.href = svgUrl;
                downloadLink.click();
            }
        };
        img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
    };

    return (
        <div className={styles.qrPageLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.customizerSection}>
                    <h1>My QR Code</h1>
                    <p className={styles.subtitle}>Customize and download your Sigma.Link QR code.</p>

                    <div className={styles.controlGroup}>
                        <h3>Colors</h3>
                        <div className={styles.colorInputs}>
                            <div className={styles.colorField}>
                                <label>QR Color</label>
                                <input
                                    type="color"
                                    value={qrColor}
                                    onChange={(e) => setQrColor(e.target.value)}
                                />
                            </div>
                            <div className={styles.colorField}>
                                <label>Background</label>
                                <input
                                    type="color"
                                    value={bgColor}
                                    onChange={(e) => setBgColor(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className={styles.controlGroup}>
                        <h3>Logo</h3>
                        <div className={styles.toggleRow}>
                            <span>Include Logo</span>
                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    checked={includeLogo}
                                    onChange={(e) => setIncludeLogo(e.target.checked)}
                                />
                                <span className={styles.slider}></span>
                            </label>
                        </div>
                        {includeLogo && (
                            <div className={styles.uploadArea}>
                                <input
                                    type="file"
                                    id="logo-upload"
                                    accept="image/*"
                                    onChange={handleLogoUpload}
                                    hidden
                                />
                                <label htmlFor="logo-upload" className={styles.uploadBtn}>
                                    {logo ? 'Change Logo' : 'Upload Logo'}
                                </label>
                            </div>
                        )}
                    </div>

                    <div className={styles.controlGroup}>
                        <h3>Tracking</h3>
                        <div className={styles.toggleRow}>
                            <span>Track scans via analytics</span>
                            <label className={styles.switch}>
                                <input
                                    type="checkbox"
                                    checked={trackScans}
                                    onChange={(e) => setTrackScans(e.target.checked)}
                                />
                                <span className={styles.slider}></span>
                            </label>
                        </div>
                    </div>

                    <div className={styles.downloadGroup}>
                        <button className={styles.primaryBtn} onClick={() => downloadQR('png')}>
                            Download PNG
                        </button>
                        <button className={styles.secondaryBtn} onClick={() => downloadQR('svg')}>
                            Download SVG
                        </button>
                    </div>
                </div>

                <div className={styles.previewSection}>
                    <div className={styles.qrCard} style={{ background: bgColor }} ref={qrRef}>
                        <QRCodeSVG
                            value={linktreeUrl}
                            size={256}
                            fgColor={qrColor}
                            bgColor={bgColor}
                            level="H"
                            imageSettings={includeLogo && logo ? {
                                src: logo,
                                height: 48,
                                width: 48,
                                excavate: true,
                            } : undefined}
                        />
                        <p className={styles.qrUrl}>linktr.ee/{username}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QRCodePage;
