import React, { useRef, useState, useEffect, useCallback } from 'react';
import styles from './InteractiveProfileImage.module.css';

/**
 * InteractiveProfileImage - Layered Effect System
 * 
 * Architecture:
 * - baseEffect: Visual effect (none, follow, magnetic, holographic, reality-glitch, portal-reveal, cyber-mask)
 * - engineEnabled: When true, Identity Engine enhances the base effect with behavior tracking
 * 
 * Identity Engine adds:
 * - Living breathing animation
 * - Cursor speed → chaos intensity
 * - Hover duration → state progression (0-4)
 * - Drag gestures → persona hints
 */
const InteractiveProfileImage = ({ 
    src, 
    overlaySrc,
    alt, 
    size = 110,
    fallbackChar = 'U', 
    baseEffect = 'none',
    engineEnabled = false,
    sensitivity = 20,
    gradient = null,
    onPersonaChange
}) => {
    const containerRef = useRef(null);
    
    // Core state
    const [isHovering, setIsHovering] = useState(false);
    const [touchMode, setTouchMode] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    
    // Engine state (only used when engineEnabled)
    const [cursorSpeed, setCursorSpeed] = useState(0);
    const [hoverDuration, setHoverDuration] = useState(0);
    const [transformState, setTransformState] = useState(0);
    const [chaosLevel, setChaosLevel] = useState(0);
    
    // Drag state
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [dragDirection, setDragDirection] = useState(null);
    const [showPersonaHints, setShowPersonaHints] = useState(false);
    
    // Glitch burst (for reality-glitch effect)
    const [burstActive, setBurstActive] = useState(false);

    const active = isHovering || touchMode;
    const lastMousePos = useRef({ x: 0, y: 0, time: Date.now() });

    // ============================================
    // MOUSE/TOUCH TRACKING
    // ============================================
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (touchMode) return;
            
            const now = Date.now();
            const dx = e.clientX - lastMousePos.current.x;
            const dy = e.clientY - lastMousePos.current.y;
            const dt = now - lastMousePos.current.time;
            
            // Calculate speed for engine mode
            if (dt > 0 && engineEnabled) {
                const speed = Math.sqrt(dx * dx + dy * dy) / dt * 10;
                setCursorSpeed(Math.min(speed, 10));
            }
            
            lastMousePos.current = { x: e.clientX, y: e.clientY, time: now };
            updatePosition(e.clientX, e.clientY);
        };

        const handleTouchMove = (e) => {
            const touch = e.touches[0];
            if (touch) {
                updatePosition(touch.clientX, touch.clientY);
            }
        };

        const handleDeviceOrientation = (e) => {
            if (e.beta && e.gamma) {
                const x = Math.max(-1, Math.min(1, e.gamma / 25));
                const y = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
                setMousePos({ x, y });
            }
        };

        const updatePosition = (clientX, clientY) => {
            if (!containerRef.current) return;
            
            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const x = (clientX - centerX) / (rect.width / 2);
            const y = (clientY - centerY) / (rect.height / 2);

            setMousePos({ 
                x: Math.max(-1.5, Math.min(1.5, x)), 
                y: Math.max(-1.5, Math.min(1.5, y)) 
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('deviceorientation', handleDeviceOrientation);
        
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('deviceorientation', handleDeviceOrientation);
        };
    }, [touchMode, engineEnabled]);

    // ============================================
    // ENGINE: CHAOS LEVEL CALCULATION
    // ============================================
    useEffect(() => {
        if (!engineEnabled) {
            setChaosLevel(0);
            return;
        }
        
        if (cursorSpeed > 5) setChaosLevel(4);
        else if (cursorSpeed > 3) setChaosLevel(3);
        else if (cursorSpeed > 1.5) setChaosLevel(2);
        else if (cursorSpeed > 0.5) setChaosLevel(1);
        else setChaosLevel(0);
    }, [cursorSpeed, engineEnabled]);

    // ============================================
    // ENGINE: HOVER DURATION & STATE PROGRESSION
    // ============================================
    useEffect(() => {
        if (!engineEnabled) {
            setHoverDuration(0);
            setTransformState(0);
            return;
        }

        let interval;
        if (active) {
            interval = setInterval(() => {
                setHoverDuration(prev => prev + 0.1);
            }, 100);
            
            // Trigger glitch burst on first hover
            if (baseEffect === 'reality-glitch' && !burstActive) {
                setBurstActive(true);
                setTimeout(() => setBurstActive(false), 500);
            }
        } else {
            setHoverDuration(0);
            setTransformState(0);
        }
        return () => clearInterval(interval);
    }, [active, engineEnabled, baseEffect, burstActive]);

    useEffect(() => {
        if (!engineEnabled) return;
        
        if (hoverDuration >= 5) setTransformState(4);
        else if (hoverDuration >= 3) setTransformState(3);
        else if (hoverDuration >= 1.5) setTransformState(2);
        else if (hoverDuration >= 0.5) setTransformState(1);
        else setTransformState(0);
    }, [hoverDuration, engineEnabled]);

    // ============================================
    // DRAG GESTURE DETECTION
    // ============================================
    const handleDragStart = useCallback((e) => {
        if (!engineEnabled) return;
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        setIsDragging(true);
        setDragStart({ x: clientX, y: clientY });
        setDragDirection(null);
        setShowPersonaHints(true);
    }, [engineEnabled]);

    const handleDragMove = useCallback((e) => {
        if (!isDragging || !engineEnabled) return;
        
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        const dx = clientX - dragStart.x;
        const dy = clientY - dragStart.y;
        const threshold = 30;
        
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > threshold) {
            setDragDirection(dx > 0 ? 'right' : 'left');
        } else if (Math.abs(dy) > Math.abs(dx) && dy > threshold) {
            setDragDirection('down');
        } else {
            setDragDirection(null);
        }
    }, [isDragging, dragStart, engineEnabled]);

    const handleDragEnd = useCallback(() => {
        if (dragDirection && onPersonaChange) {
            onPersonaChange(dragDirection);
        }
        
        setTimeout(() => {
            setIsDragging(false);
            setDragDirection(null);
            setShowPersonaHints(false);
        }, 300);
    }, [dragDirection, onPersonaChange]);

    // ============================================
    // DYNAMIC STYLES BASED ON EFFECT + ENGINE
    // ============================================
    const getContainerStyle = () => {
        const { x, y } = mousePos;
        const depth = engineEnabled ? hoverDuration / 5 : 0;
        
        switch (baseEffect) {
            case 'magnetic':
                return {
                    transform: active 
                        ? `translate(${x * 50}px, ${y * 50}px) rotateX(${y * -30}deg) rotateY(${x * 30}deg)`
                        : 'none',
                };
            case 'follow':
                return {
                    transform: `
                        perspective(1000px)
                        rotateX(${y * -25}deg) 
                        rotateY(${x * 25}deg)
                        scale(${1 + depth * 0.05})
                    `,
                };
            case 'holographic':
            case 'portal-reveal':
                return {
                    transform: `
                        perspective(1200px)
                        rotateX(${y * -20 * (engineEnabled ? 1 + depth : 1)}deg) 
                        rotateY(${x * 20 * (engineEnabled ? 1 + depth : 1)}deg)
                        scale(${1 + depth * 0.08})
                    `,
                };
            case 'reality-glitch':
            case 'cyber-mask':
                return {
                    transform: `
                        perspective(1000px)
                        rotateX(${y * -15}deg) 
                        rotateY(${x * 15}deg)
                        scale(${1 + depth * 0.05})
                    `,
                };
            default:
                return {
                    transform: `
                        perspective(800px)
                        rotateX(${y * -10}deg) 
                        rotateY(${x * 10}deg)
                    `,
                };
        }
    };

    const getImageStyle = () => {
        const { x, y } = mousePos;
        
        switch (baseEffect) {
            case 'follow':
                return {
                    transform: `scale(1.15) translate(${x * sensitivity}px, ${y * sensitivity}px)`,
                };
            case 'magnetic':
                return {
                    transform: `scale(1.1) translate(${x * 15}px, ${y * 15}px)`,
                };
            default:
                return {
                    transform: `translate(${x * 8}px, ${y * 8}px)`,
                };
        }
    };

    const getOverlayStyle = () => {
        const { x, y } = mousePos;
        const depth = engineEnabled ? hoverDuration / 5 : (active ? 0.6 : 0);
        
        switch (baseEffect) {
            case 'holographic':
                return {
                    opacity: depth * 0.9,
                    transform: `scale(${1.1 - depth * 0.1})`,
                    filter: `hue-rotate(${depth * 60}deg)`,
                };
            case 'portal-reveal':
                return {
                    opacity: 1,
                    clipPath: `circle(${depth * 70}% at ${50 + x * 25}% ${50 + y * 25}%)`,
                };
            case 'reality-glitch':
                return {
                    opacity: depth * 0.8,
                    clipPath: `inset(${(1 - depth) * 30}% 0 ${(1 - depth) * 30}% 0)`,
                };
            case 'cyber-mask':
                return {
                    opacity: depth * 0.85,
                    transform: `scale(${1.05 - depth * 0.05})`,
                };
            default:
                return {
                    opacity: active ? 0.6 : 0,
                };
        }
    };

    // ============================================
    // BUILD CLASS NAMES
    // ============================================
    const effectClass = baseEffect.replace('-', '');
    const stateClass = engineEnabled ? `state${transformState}` : '';
    const chaosClass = engineEnabled && chaosLevel > 0 ? `chaosLevel${chaosLevel}` : '';
    
    const containerClasses = [
        styles.effectContainer,
        styles[effectClass],
        engineEnabled ? styles.engineMode : '',
        stateClass ? styles[stateClass] : '',
        chaosClass ? styles[chaosClass] : '',
        active ? styles.isActive : '',
        showPersonaHints ? styles.showPersonaHints : '',
    ].filter(Boolean).join(' ');

    // ============================================
    // RENDER
    // ============================================
    return (
        <div 
            className={containerClasses}
            ref={containerRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => {
                setIsHovering(false);
                setMousePos({ x: 0, y: 0 });
                setCursorSpeed(0);
            }}
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onTouchStart={(e) => {
                setTouchMode(true);
                setIsHovering(true);
                handleDragStart(e);
            }}
            onTouchMove={handleDragMove}
            onTouchEnd={() => {
                setIsHovering(false);
                handleDragEnd();
            }}
            style={{ width: size, height: size }}
        >
            <div 
                className={styles.avatarContainer}
                style={{
                    ...getContainerStyle(),
                    width: size,
                    height: size
                }}
            >
                {/* === ENGINE: NOISE FIELD === */}
                {engineEnabled && <div className={styles.noiseField}></div>}

                {/* === HOLOGRAPHIC LAYERS === */}
                {baseEffect === 'holographic' && (
                    <>
                        <div className={styles.holoRing}></div>
                        <div className={styles.holoParticles}>
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className={styles.particle}></div>
                            ))}
                        </div>
                        <div className={styles.prismaticOverlay}></div>
                    </>
                )}

                {/* === REALITY GLITCH LAYERS === */}
                {baseEffect === 'reality-glitch' && (
                    <>
                        <div className={styles.glitchLayers}>
                            <img src={src} className={`${styles.glitchLayer} ${styles.red}`} alt="" />
                            <img src={src} className={`${styles.glitchLayer} ${styles.cyan}`} alt="" />
                        </div>
                        <div className={styles.scanlines}></div>
                        <div className={styles.noiseOverlay}></div>
                        {burstActive && <div className={styles.glitchBurst}></div>}
                    </>
                )}

                {/* === PORTAL REVEAL LAYERS === */}
                {baseEffect === 'portal-reveal' && (
                    <>
                        <div className={styles.portalVortex}></div>
                        <div className={`${styles.portalRing} ${styles.portalRing1}`}></div>
                        <div className={`${styles.portalRing} ${styles.portalRing2}`}></div>
                        <div className={`${styles.portalRing} ${styles.portalRing3}`}></div>
                        <div className={styles.dimensionWarp}></div>
                    </>
                )}

                {/* === CYBER MASK LAYERS === */}
                {baseEffect === 'cyber-mask' && (
                    <>
                        <div className={styles.hexGrid}></div>
                        <div className={styles.circuitLines}></div>
                        <div className={styles.scanLine}></div>
                        <div className={`${styles.hudElement} ${styles.topLeft}`}>SYS:OK</div>
                        <div className={`${styles.hudElement} ${styles.topRight}`}>ID:VERIFY</div>
                        <div className={`${styles.hudElement} ${styles.bottomCenter}`}>// LOCKED //</div>
                    </>
                )}

                {/* === MAIN IMAGE === */}
                <div className={styles.imageWrapper}>
                    {src ? (
                        <img 
                            src={src} 
                            alt={alt} 
                            style={getImageStyle()} 
                            className={styles.img} 
                        />
                    ) : (
                        <div className={styles.fallback} style={{ background: gradient }}>{fallbackChar}</div>
                    )}

                    {/* Overlay Image */}
                    {overlaySrc && (
                        <div className={styles.overlayWrapper} style={getOverlayStyle()}>
                            <img src={overlaySrc} alt="Overlay" className={styles.overlayImg} />
                        </div>
                    )}
                </div>

                {/* === FOCUS/FOLLOW GLOSS === */}
                {(baseEffect === 'follow' || baseEffect === 'none') && (
                    <div className={styles.gloss} style={{
                        transform: `translate(${mousePos.x * -50}px, ${mousePos.y * -50}px)`,
                    }}></div>
                )}

                {/* Inner shadow */}
                <div className={styles.innerShadow}></div>
            </div>

            {/* === ENGINE: STATE INDICATOR === */}
            {engineEnabled && (
                <div className={styles.stateIndicator}>
                    {[0, 1, 2, 3, 4].map(state => (
                        <div 
                            key={state}
                            className={`
                                ${styles.stateDot} 
                                ${transformState >= state ? styles.unlocked : ''}
                                ${transformState === state ? styles.active : ''}
                            `}
                        />
                    ))}
                </div>
            )}

            {/* === ENGINE: PERSONA LABELS === */}
            {engineEnabled && (
                <>
                    <div className={`${styles.personaLabel} ${styles.left}`}>← STORY</div>
                    <div className={`${styles.personaLabel} ${styles.right}`}>CREATE →</div>
                    <div className={`${styles.personaLabel} ${styles.down}`}>↓ SHOP</div>
                </>
            )}

            {/* === ENGINE: LABEL === */}
            {engineEnabled && (
                <div className={styles.engineLabel}>
                    ⚡ ENGINE {transformState === 4 ? '// UNLOCKED' : `// STATE ${transformState}`}
                </div>
            )}

            {/* Mobile hint */}
            {engineEnabled && touchMode && (
                <div className={styles.touchHint}>
                    Hold to reveal • Drag to switch
                </div>
            )}
        </div>
    );
};

export default InteractiveProfileImage;
