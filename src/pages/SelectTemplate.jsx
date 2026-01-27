import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SelectTemplate.module.css';
import TemplateCard from '../components/TemplateCard';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';

// Mock Template Data with rich styles
const TEMPLATES = [
  { 
    id: 1, 
    name: 'Emmy Chen', 
    description: 'Pet sitter & dog walker', 
    backgroundColor: '#F5E1DA', // Pinkish beige
    textColor: '#333',
    avatarColor: '#FFE082',
    links: [
        { type: 'image', height: '80px', color: '#BCAAA4' },
        { type: 'image', height: '60px', color: '#8D6E63' },
    ],
    theme: 'warm'
  },
  { 
    id: 2, 
    name: 'Lexie Candis', 
    description: 'Pastel artist from Melbourne', 
    backgroundColor: '#F0F4F8', 
    textColor: '#0047AB',
    avatarColor: '#90CAF9',
    links: [
        { type: 'button', text: 'My Etsy Store', style: 'outline' },
        { type: 'button', text: 'My tutorials on YouTube', style: 'outline' },
        { type: 'button', text: 'Instagram', style: 'outline' },
        { type: 'button', text: 'Contact Me', style: 'outline' }
    ],
    theme: 'clean'
  },
  { 
    id: 3, 
    name: 'Holly Clyde', 
    description: 'Fashion never went out of style', 
    backgroundColor: '#5D4037', // Dark brown
    textColor: '#FFF',
    avatarColor: '#A1887F',
    links: [
        { type: 'icons', count: 3 },
        { type: 'image', height: '100px', color: '#8D6E63' },
        { type: 'card', height: '40px', color: '#3E2723' }
    ],
    theme: 'dark'
  },
  { 
    id: 4, 
    name: 'Newlove Store', 
    description: 'Vintage fashion store', 
    backgroundColor: '#FFF9C4', // Light Yellow
    textColor: '#333',
    avatarColor: '#FFCC80',
    links: [
        { type: 'icons', count: 4 },
        { type: 'map', height: '100px', color: '#E6EE9C' },
        { type: 'button', text: 'New Arrivals', style: 'filled', color: '#000', textColor: '#FFF' }
    ],
    theme: 'retro'
  },
  { 
    id: 5, 
    name: 'Tranquil', 
    description: 'Wellness in the desert', 
    backgroundColor: '#C5B49D', // Beige/Sand
    textColor: '#3E2723',
    avatarColor: '#5D4037',
    links: [
        { type: 'button', text: 'Our Wellness Center', style: 'filled', color: 'rgba(255,255,255,0.3)', textColor: '#3E2723' },
        { type: 'button', text: 'Our offerings', style: 'filled', color: 'rgba(255,255,255,0.3)', textColor: '#3E2723' },
        { type: 'button', text: 'Make an appointment', style: 'filled', color: 'rgba(255,255,255,0.3)', textColor: '#3E2723' }
    ],
    theme: 'nature'
  },
  { 
    id: 6, 
    name: 'Tea it Up', 
    description: 'Bubble tea for all', 
    backgroundColor: '#EDE7F6', // Lavender
    textColor: '#4B0082',
    avatarColor: '#B39DDB',
    links: [
        { type: 'button', text: 'Visit us', style: 'filled', color: '#FFF', textColor: '#4B0082' },
        { type: 'button', text: 'Find us', style: 'filled', color: '#FFF', textColor: '#4B0082' },
        { type: 'button', text: 'Our story', style: 'filled', color: '#FFF', textColor: '#4B0082' }
    ],
    theme: 'pastel'
  },
  { 
    id: 7, 
    name: 'Tatiana Reine', 
    description: 'Indie pop and indoor plants', 
    backgroundColor: '#CFD8DC', // Blue Grey
    textColor: '#263238',
    avatarColor: '#90A4AE',
    links: [
        { type: 'text', text: 'About: Tatiana is a Melbourne-based beauty blogger...' },
        { type: 'button', text: 'More', style: 'filled', color: '#263238', textColor: '#FFF', width: '40px' },
         { type: 'image', height: '80px', color: '#B0BEC5' }
    ],
    theme: 'minimal'
  },
  { 
    id: 8, 
    name: 'Salka Ruslan', 
    description: 'Reading my way through Brooklyn', 
    backgroundColor: '#FAFAFA', 
    textColor: '#212121',
    avatarColor: '#E0E0E0',
    links: [
        { type: 'image', height: '60px', color: '#F48FB1', text: 'BRIGHT SKIES' },
        { type: 'text', text: 'What I\'m Reading' },
        { type: 'text', text: 'I write mainly to find out...', fontSize: '8px' }
    ],
    theme: 'blog'
  },
];

const SelectTemplate = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const [selectedId, setSelectedId] = useState(null);

    // Initialize selection if present in context
    useEffect(() => {
        if (userData.selectedTemplate) {
            setSelectedId(userData.selectedTemplate.id);
        }
    }, [userData.selectedTemplate]);

    const handleSelect = (template) => {
        setSelectedId(template.id);
        updateUserData('selectedTemplate', template);
    };

    const handleContinue = () => {
        // Navigate to platform selection
        console.log("Template Selected:", userData);
        navigate('/select-platforms');
    };

    const handleSkip = () => {
        console.log("Skipping template selection");
        navigate('/select-platforms');
    };

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <div className={styles.progressBarContainer}>
                    <div className={styles.progressBarFill}></div>
                </div>
                <button className={styles.skipButton} onClick={handleSkip}>Skip</button>
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Select a template</h1>
                <p className={styles.subtitle}>Pick the style that feels right - you can add your content later</p>

                <div className={styles.grid}>
                    {TEMPLATES.map(template => (
                        <TemplateCard 
                            key={template.id} 
                            template={template} 
                            selected={selectedId === template.id}
                            onSelect={handleSelect}
                        />
                    ))}
                </div>
            </main>

            <footer className={styles.footer}>
                 <div style={{ width: '100%', maxWidth: '200px' }}>
                    <Button 
                        variant="primary" 
                        disabled={!selectedId}
                        onClick={handleContinue}
                    >
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default SelectTemplate;
