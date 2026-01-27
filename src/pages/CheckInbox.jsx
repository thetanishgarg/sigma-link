import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './CheckInbox.module.css';
import MailIcon from '../components/MailIcon';
import Button from '../components/Button';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';

/**
 * CheckInbox - Screen 10 (Final verification gate)
 * 
 * This screen informs the user that a verification email has been sent
 * and blocks full access until verification is completed.
 * 
 * NOTE: In a real implementation, this would:
 * 1. Call an API to send a verification email on mount
 * 2. Poll or use websockets to detect when email is verified
 * 3. Redirect automatically upon successful verification
 * 
 * For this demo, we mock the email sending and allow manual "verification"
 */
const CheckInbox = () => {
    const navigate = useNavigate();
    const { userData, updateUserData } = useOnboarding();
    const { user } = useAuth();
    const [emailSent, setEmailSent] = useState(false);
    const [resendDisabled, setResendDisabled] = useState(false);
    const [resendCountdown, setResendCountdown] = useState(0);

    // Get user email from auth context (reliable) or onboarding state (fallback)
    const userEmail = user?.email || userData.email || 'user@example.com';

    // Simulate sending verification email on page load
    useEffect(() => {
        const sendVerificationEmail = async () => {
            // In a real app, this would call an API:
            // await api.sendVerificationEmail(userEmail);
            console.log(`[Mock] Sending verification email to: ${userEmail}`);
            
            // Simulate network delay
            setTimeout(() => {
                console.log('[Mock] Verification email sent successfully');
                setEmailSent(true);
            }, 500);
        };

        sendVerificationEmail();
    }, [userEmail]);

    // Handle resend with cooldown
    const handleResend = () => {
        if (resendDisabled) return;

        console.log(`[Mock] Resending verification email to: ${userEmail}`);
        setResendDisabled(true);
        setResendCountdown(30);

        // Countdown timer
        const interval = setInterval(() => {
            setResendCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setResendDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleContinue = () => {
        // Simulate successful email verification
        // In a real app, this would only be available after actual verification
        updateUserData('emailVerified', true);
        
        // Persist verification status
        try {
            localStorage.setItem('emailVerified', 'true');
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }

        // Redirect to dashboard
        navigate('/dashboard');
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.content}>
                <h1 className={styles.title}>Check your inbox</h1>
                <p className={styles.subtitle}>
                    Go live by verifying your account - click the link sent to:
                </p>
                <p className={styles.email}>{userEmail}</p>

                <div className={styles.iconWrapper}>
                    <MailIcon badgeCount={1} />
                </div>

                <div className={styles.resendRow}>
                    Didn't receive the email?{' '}
                    <button 
                        className={styles.resendLink} 
                        onClick={handleResend}
                        disabled={resendDisabled}
                    >
                        {resendDisabled ? `Resend (${resendCountdown}s)` : 'Resend'}
                    </button>
                </div>
            </div>

            <footer className={styles.footer}>
                <div className={styles.continueButtonWrapper}>
                    <Button 
                        variant="primary" 
                        onClick={handleContinue}
                        style={{ backgroundColor: '#7839EE', color: 'white' }}
                    >
                        Continue
                    </Button>
                </div>
            </footer>
        </div>
    );
};

export default CheckInbox;
