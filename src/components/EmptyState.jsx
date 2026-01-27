import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({ onAddLink }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 2rem',
                textAlign: 'center',
                background: '#fff',
                borderRadius: '24px',
                border: '1px dashed #e0e0e0',
                margin: '2rem 0'
            }}
        >
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                style={{ fontSize: '4rem', marginBottom: '1.5rem', opacity: 0.8 }}
            >
                🌱
            </motion.div>
            
            <h3 style={{ 
                margin: '0 0 0.5rem 0', 
                fontSize: '1.25rem', 
                fontWeight: '700', 
                color: '#1a1a1a' 
            }}>
                Start growing your Sigma.Link
            </h3>
            
            <p style={{ 
                margin: '0 0 2rem 0', 
                fontSize: '0.95rem', 
                color: '#666', 
                maxWidth: '300px',
                lineHeight: '1.5'
            }}>
                You don't have any links yet. Add your first link to share your content with the world.
            </p>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onAddLink}
                style={{
                    background: '#8129d9',
                    color: '#fff',
                    border: 'none',
                    padding: '0.85rem 2rem',
                    borderRadius: '50px',
                    fontSize: '1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(129, 41, 217, 0.3)'
                }}
            >
                + Add your first link
            </motion.button>
        </motion.div>
    );
};

export default EmptyState;
