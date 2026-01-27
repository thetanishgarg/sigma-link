import React from 'react';

/**
 * MailIcon - Large email icon with notification badge
 * Used on the Check Inbox verification screen
 */
const MailIcon = ({ badgeCount = 1 }) => {
  return (
    <div style={{
      position: 'relative',
      width: '60px',
      height: '60px',
      background: 'linear-gradient(135deg, #C026D3, #A855F7)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 15px 30px rgba(168, 85, 247, 0.2)',
    }}>
      {/* Envelope Icon */}
      <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
          fill="#E5D3B3"
          stroke="#C4B396"
          strokeWidth="0.5"
        />
        <path
          d="M22 6l-10 7L2 6"
          stroke="#A89880"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {/* Notification Badge */}
      <div style={{
        position: 'absolute',
        top: '-6px',
        right: '-6px',
        width: '28px',
        height: '28px',
        background: '#CCFF00',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.9rem',
        fontWeight: '700',
        color: '#000',
        boxShadow: '0 4px 10px rgba(204, 255, 0, 0.4)',
      }}>
        {badgeCount}
      </div>
    </div>
  );
};

export default MailIcon;
