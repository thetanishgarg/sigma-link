import React, { useState, useRef, useEffect } from 'react';
import styles from './AIAssistantContent.module.css';
import { useAI } from '../context/AIContext';

/**
 * AIAssistantContent - The main content panel for the AI Assistant.
 * Features a chat interface and quick-action suggestions.
 */
const AIAssistantContent = () => {
    const { 
        aiMessages, 
        sendMessage, 
        isTyping, 
        isAIPanelOpen, 
        toggleAIPanel, 
        clearHistory 
    } = useAI();
    const [inputValue, setInputValue] = useState('');
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [aiMessages, isTyping]);

    if (!isAIPanelOpen) return null;

    const handleSend = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            sendMessage(inputValue);
            setInputValue('');
        }
    };

    const suggestions = [
        "Optimize my links",
        "Write an Instagram shout",
        "Analyze for growth",
        "Fix my bio"
    ];

    const handleGrowthMode = () => {
        const growthPrompt = "Execute Growth Analysis: Review my current links, clicks, and profile layout. Tell me WHY my engagement is changing and HOW to hit a 20% growth milestone by next week.";
        sendMessage(growthPrompt);
    };

    return (
        <div className={styles.sidePanel}>
            <header className={styles.header}>
                <div className={styles.titleRow}>
                    <div className={styles.aiBadge}>AI</div>
                    <h3>LinkMe AI Assistant</h3>
                    <button className={styles.growthBtn} onClick={handleGrowthMode}>🚀 Growth Mode</button>
                </div>
                <button className={styles.closeBtn} onClick={toggleAIPanel}>×</button>
            </header>

            <div className={styles.chatContainer}>
                {aiMessages.map((msg) => (
                    <div key={msg.id} className={`${styles.message} ${styles[msg.role]}`}>
                        <div className={styles.bubble}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className={`${styles.message} ${styles.assistant}`}>
                        <div className={styles.typingIndicator}>
                            <span></span><span></span><span></span>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <footer className={styles.footer}>
                <div className={styles.suggestions}>
                    {suggestions.map((text, i) => (
                        <button 
                            key={i} 
                            className={styles.suggestionBtn}
                            onClick={() => sendMessage(text)}
                        >
                            {text}
                        </button>
                    ))}
                </div>
                <form className={styles.inputArea} onSubmit={handleSend}>
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Ask me anything..."
                    />
                    <button type="submit" className={styles.sendBtn} disabled={!inputValue.trim()}>
                        ↑
                    </button>
                </form>
            </footer>
        </div>
    );
};

export default AIAssistantContent;
