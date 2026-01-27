import React from 'react';
import styles from './TemplateCard.module.css';

const TemplateCard = ({ template, selected, onSelect }) => {
  return (
    <div 
        className={`${styles.card} ${selected ? styles.selected : ''}`}
        onClick={() => onSelect(template)}
    >
        <div className={styles.imageContainer} style={{ backgroundColor: template.backgroundColor }}>
            
            <div className={styles.previewContent} style={{ color: template.textColor }}>
                {/* Avatar */}
                <div 
                    className={styles.avatar} 
                    style={{ backgroundColor: template.avatarColor || 'rgba(0,0,0,0.1)' }}
                ></div>
                
                {/* Profile Info */}
                <div className={styles.name}>{template.name}</div>
                <div className={styles.description}>{template.description}</div>

                {/* Social Icons Mock (if present in some) */}
                <div className={styles.socialRow}>
                     <div className={styles.miniIcon} style={{borderColor: template.textColor}}></div>
                     <div className={styles.miniIcon} style={{borderColor: template.textColor}}></div>
                     <div className={styles.miniIcon} style={{borderColor: template.textColor}}></div>
                </div>

                {/* Links / Content Blocks */}
                <div className={styles.linksContainer}>
                    {template.links && template.links.map((link, index) => (
                        <div key={index} className={styles.linkBlock}>
                            {link.type === 'button' && (
                                <div 
                                    className={styles.linkButton} 
                                    style={{ 
                                        border: link.style === 'outline' ? `1px solid ${template.textColor}` : 'none',
                                        backgroundColor: link.style === 'filled' ? link.color : 'transparent',
                                        color: link.textColor || template.textColor,
                                        width: link.width || '100%'
                                    }}
                                >
                                    {link.text}
                                </div>
                            )}
                            {link.type === 'image' && (
                                <div 
                                    className={styles.linkImage} 
                                    style={{ height: link.height, backgroundColor: link.color }}
                                >
                                    {link.text && <span className={styles.imageText}>{link.text}</span>}
                                </div>
                            )}
                            {link.type === 'map' && (
                                <div className={styles.linkMap} style={{ height: link.height, backgroundColor: link.color }}>
                                    <div className={styles.mapPin}></div>
                                </div>
                            )}
                            {link.type === 'text' && (
                                <div className={styles.linkText} style={{ fontSize: link.fontSize || '10px' }}>
                                    {link.text}
                                </div>
                            )}
                             {link.type === 'card' && (
                                <div className={styles.linkCard} style={{ height: link.height, backgroundColor: link.color }}></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    </div>
  );
};

export default TemplateCard;
