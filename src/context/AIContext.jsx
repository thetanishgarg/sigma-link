import React, { createContext, useContext, useState, useCallback } from 'react';
import axiosClient from '../api/axiosClient';

const AIContext = createContext();

export const useAI = () => {
    const context = useContext(AIContext);
    if (!context) {
        throw new Error('useAI must be used within an AIProvider');
    }
    return context;
};

export const AIProvider = ({ children }) => {
    const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
    const [aiMessages, setAiMessages] = useState([
        { id: 1, role: 'assistant', content: "Hi! I'm your LinkMe AI Assistant. I can help you optimize your profile, write shouts, or explain your analytics. What can I do for you today?" }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [aiPersona, setAiPersona] = useState('friendly'); // friendly, professional, sales

    const toggleAIPanel = () => setIsAIPanelOpen(prev => !prev);

    const sendMessage = useCallback(async (content) => {
        if (!content.trim()) return;

        // Add user message
        const userMsg = { id: Date.now(), role: 'user', content };
        setAiMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        try {
            const res = await axiosClient.post('/ai/ask', { prompt: content });
            const aiResponse = { 
                id: Date.now() + 1, 
                role: 'assistant', 
                content: res.data.data.reply
            };
            setAiMessages(prev => [...prev, aiResponse]);
        } catch (err) {
            console.error('AI Request failed:', err);
            const errorMsg = { 
                id: Date.now() + 1, 
                role: 'assistant', 
                content: "Sorry, I'm having trouble connecting to the brain. Please try again later." 
            };
            setAiMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    }, []);

    const clearHistory = () => {
        setAiMessages([]);
    };

    return (
        <AIContext.Provider value={{
            isAIPanelOpen,
            toggleAIPanel,
            aiMessages,
            sendMessage,
            isTyping,
            aiPersona,
            setAiPersona,
            clearHistory
        }}>
            {children}
        </AIContext.Provider>
    );
};
