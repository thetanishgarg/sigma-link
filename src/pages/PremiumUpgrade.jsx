import React from 'react';
import styles from './PremiumUpgrade.module.css';
import { useOnboarding } from '../context/OnboardingContext';

const PremiumUpgrade = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;

    const plans = [
        {
            name: 'Free',
            price: '$0',
            features: ['Unlimited Links', 'Basic Analytics', 'Standard QR Code', 'Community Support'],
            buttonText: 'Current Plan',
            current: true,
        },
        {
            name: 'Pro',
            price: '$9',
            period: '/mo',
            features: [
                'Custom Domain (placeholder)',
                'Enhanced Analytics (Device/Loc)',
                'QR Branding & Logo',
                'Priority Support Badge',
                'Social Planner Access',
            ],
            buttonText: 'Upgrade to Pro',
            premium: true,
        },
        {
            name: 'Premium',
            price: '$24',
            period: '/mo',
            features: [
                'Agency Dashboard',
                'Manage Multi-profiles',
                'Reduced Transaction Fees (1%)',
                'Advanced Lead Export',
                'Dedicated Account Manager',
            ],
            buttonText: 'Go Premium',
            premium: true,
        }
    ];

    return (
        <div className={styles.upgradeLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.header}>
                    <h1>Elevate your Sigma.Link</h1>
                    <p className={styles.subtitle}>Unlock advanced features, insights, and branding tools.</p>
                </div>

                <div className={styles.plansGrid}>
                    {plans.map(plan => (
                        <div key={plan.name} className={`${styles.planCard} ${plan.premium ? styles.premium : ''}`}>
                            {plan.name === 'Pro' && <span className={styles.popularTag}>MOST POPULAR</span>}
                            <h3 className={styles.planName}>{plan.name}</h3>
                            <div className={styles.planPrice}>
                                <span className={styles.amount}>{plan.price}</span>
                                {plan.period && <span className={styles.period}>{plan.period}</span>}
                            </div>
                            <ul className={styles.featureList}>
                                {plan.features.map(f => (
                                    <li key={f}><span>✓</span> {f}</li>
                                ))}
                            </ul>
                            <button className={`${styles.planBtn} ${plan.current ? styles.currentBtn : styles.actionBtn}`}>
                                {plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>

                <div className={styles.faqSection}>
                    <h3>Frequently Asked Questions</h3>
                    <div className={styles.faqGrid}>
                        <div className={styles.faqItem}>
                            <h4>Can I cancel anytime?</h4>
                            <p>Yes, you can cancel your subscription at any time from your settings.</p>
                        </div>
                        <div className={styles.faqItem}>
                            <h4>What are transaction fees?</h4>
                            <p>We take a small percentage from digital sales. Pro & Premium plans have reduced fees.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PremiumUpgrade;
