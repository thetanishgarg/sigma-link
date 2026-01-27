import React, { useState, useRef, useEffect } from 'react';
import axiosClient from '../api/axiosClient';
import styles from './VisitorAIChat.module.css';

/**
 * VisitorAIChat - A public-facing AI chat bubble for visitors.
 * Trained on creator data to answer questions and capture leads.
 */
const VisitorAIChat = ({ userData }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, role: 'assistant', content: `Hi! I'm the AI assistant for ${userData.profileTitle || userData.username}. Ask me anything about their links, products, or services! 👋` }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showLeadForm, setShowLeadForm] = useState(false);
    const [leadEmail, setLeadEmail] = useState('');
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        try {
            // Build context-rich prompt
            const prompt = `Visitor asks: "${inputValue}". Context: I am the AI for ${userData.profileTitle}. Bio: ${userData.bio}. Goal: Help visitors find content!`;
            
            const res = await axiosClient.post('/ai/ask', { prompt });
            const response = res.data.data.reply;

            // Lead capture trigger logic (kept frontend-side for simplicity)
            if (messages.length > 2 && !showLeadForm) {
                setShowLeadForm(true);
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: response }]);
        } catch (err) {
            console.error('AI Chat failed:', err);
            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Try again!" }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleLeadSubmit = (e) => {
        e.preventDefault();
        if (!leadEmail.trim()) return;
        // In a real app, save to CRM. For demo, just show success.
        setMessages(prev => [...prev, { 
            id: Date.now() + 2, 
            role: 'assistant', 
            content: `Thanks! I've saved your email (${leadEmail}). I'll make sure ${userData.profileTitle} gets back to you! 📩` 
        }]);
        setShowLeadForm(false);
        setLeadEmail('');
    };

    return (
        <div className={styles.container}>
            {isOpen ? (
                <div className={styles.chatWindow}>
                    <header className={styles.header}>
                        <div className={styles.creatorInfo}>
                            <div className={styles.dot}></div>
                            <span>AI Assistant for {userData.profileTitle || 'Creator'}</span>
                        </div>
                        <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>×</button>
                    </header>

                    <div className={styles.messagesContainer}>
                        {messages.map(msg => (
                            <div key={msg.id} className={`${styles.message} ${styles[msg.role]}`}>
                                <div className={styles.bubble}>{msg.content}</div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className={`${styles.message} ${styles.assistant}`}>
                                <div className={styles.typingIndicator}>
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        )}
                        {showLeadForm && (
                            <div className={styles.leadFormContainer}>
                                <div className={styles.leadForm}>
                                    <p>Get notified about new updates and exclusive content!</p>
                                    <form onSubmit={handleLeadSubmit}>
                                        <input 
                                            type="email" 
                                            placeholder="Enter your email" 
                                            value={leadEmail}
                                            onChange={(e) => setLeadEmail(e.target.value)}
                                            required
                                        />
                                        <button type="submit">Submit</button>
                                    </form>
                                    <button className={styles.skipBtn} onClick={() => setShowLeadForm(false)}>Maybe later</button>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef} />
                    </div>

                    <form className={styles.inputArea} onSubmit={handleSend}>
                        <input 
                            type="text" 
                            placeholder="Type a message..." 
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            disabled={showLeadForm}
                        />
                        <button type="submit" disabled={!inputValue.trim() || showLeadForm}>↑</button>
                    </form>
                </div>
            ) : (
                <button className={styles.triggerBtn} onClick={() => setIsOpen(true)}>
                    <span className={styles.triggerIcon}>🤖</span>
                    <span className={styles.triggerText}>Ask AI</span>
                    <div className={styles.badge}>1</div>
                </button>
            )}
        </div>
    );
};

export default VisitorAIChat;
