import React, { useState } from 'react';
import styles from './Settings.module.css';
import { useOnboarding } from '../context/OnboardingContext';

const Settings = () => {
    const { userData } = useOnboarding();
    const { username = 'user' } = userData;
    const [activeSection, setActiveSection] = useState('Privacy');

    const sections = ['Privacy', 'Security', 'AI Tools', 'Account'];

    return (
        <div className={styles.settingsLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.sidebar}>
                    <h2>Settings</h2>
                    <ul className={styles.sectionList}>
                        {sections.map(s => (
                            <li 
                                key={s} 
                                className={activeSection === s ? styles.active : ''}
                                onClick={() => setActiveSection(s)}
                            >
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className={styles.settingsBody}>
                    {activeSection === 'Privacy' && (
                        <div className={styles.section}>
                            <h3>Privacy & Visibility</h3>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Profile Visibility</h4>
                                    <p>Toggle your profile between Public and Private mode.</p>
                                </div>
                                <label className={styles.switch}>
                                    <input type="checkbox" defaultChecked />
                                    <span className={styles.slider}></span>
                                </label>
                            </div>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Show "Report" Button</h4>
                                    <p>Allow visitors to report issues with your links.</p>
                                </div>
                                <label className={styles.switch}>
                                    <input type="checkbox" defaultChecked />
                                    <span className={styles.slider}></span>
                                </label>
                            </div>
                            <div className={styles.notice}>
                                <strong>Data Ownership Notice:</strong> You own all your data. LinkMe does not sell your personal information to third parties.
                            </div>
                        </div>
                    )}

                    {activeSection === 'Security' && (
                        <div className={styles.section}>
                            <h3>Security</h3>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Two-Factor Authentication</h4>
                                    <p>Secure your account with 2FA.</p>
                                </div>
                                <button className={styles.actionBtn}>Enable</button>
                            </div>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Login History</h4>
                                    <p>View your recent sign-ins.</p>
                                </div>
                                <button className={styles.actionBtn}>View</button>
                            </div>
                            <div className={styles.notice}>
                                <strong>Secure Payments:</strong> All transactions are encrypted via Stripe & PayPal.
                            </div>
                        </div>
                    )}

                    {activeSection === 'AI Tools' && (
                        <div className={styles.section}>
                            <h3>AI & Automation</h3>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Adam & Eve AI Chatbot</h4>
                                    <p>Your personal AI assistant for profile management.</p>
                                </div>
                                <span className={styles.comingSoon}>Coming Soon</span>
                            </div>
                            <div className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <h4>Content Recommendations</h4>
                                    <p>AI-powered suggestions for link order and bio optimization.</p>
                                </div>
                                <label className={styles.switch}>
                                    <input type="checkbox" defaultChecked />
                                    <span className={styles.slider}></span>
                                </label>
                            </div>
                            <div className={styles.tipBox}>
                                <strong>AI Tip:</strong> "Your Instagram link performs better at the top. Move it up to increase clicks by 15%."
                            </div>
                        </div>
                    )}

                    {activeSection === 'Account' && (
                        <div className={styles.section}>
                            <h3>Account Protection</h3>
                            <button className={styles.dangerBtn}>Deactivate Account</button>
                            <button className={styles.dangerBtn}>Delete All Data</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
