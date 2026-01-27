import React, { useState } from 'react';
import styles from './Monetization.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';

const Monetization = () => {
    const { userData, updateUserData } = useOnboarding();
    const { username = 'user', links = {}, selectedPlatforms = [] } = userData;
    const [activeTab, setActiveTab] = useState('Overview');
    const [isPricingAIActive, setIsPricingAIActive] = useState(false);
    const [pricingInsight, setPricingInsight] = useState(null);
    const [isAddingProduct, setIsAddingProduct] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', type: 'Digital' });

    const handleSmartPricing = async () => {
        setIsPricingAIActive(true);
        try {
            const prompt = `Analyze pricing for a creator in the ${userData.profession || 'general'} niche. 
            Current stats: Conversion rate 3.2%. 
            Suggest a pricing strategy, a reason, and an upsell. 
            Return JSON format: { "recommendation": "...", "reason": "...", "upsell": "..." }`;

            const res = await axiosClient.post('/ai/ask', { prompt });

            // Try to parse JSON from AI response if it returns text
            let insight = {};
            try {
                // This assumes AI returns a clean string or JSON. 
                // For now, let's just mock the structure from the text if parsing fails 
                // or ask AI to be strict.
                // Simplified: Just direct display for this demo if not JSON
                const text = res.data.data.reply;
                // Attempt basic parsing if it looks like JSON
                const jsonMatch = text.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    insight = JSON.parse(jsonMatch[0]);
                } else {
                    insight = {
                        recommendation: "Optimize your pricing strategy based on engagement.",
                        reason: text.substring(0, 150) + "...",
                        upsell: "Create a bundle offer."
                    };
                }
            } catch (e) {
                insight = {
                    recommendation: "Review your current pricing tiers.",
                    reason: "AI analysis suggests potential for growth.",
                    upsell: "Add a premium consultation option."
                };
            }

            setPricingInsight(insight);
        } catch (err) {
            console.error("AI Pricing failed", err);
            alert("Failed to get AI insights. Please try again.");
        } finally {
            setIsPricingAIActive(false);
        }
    };

    // Mock data - Reset to zero/empty for real feel
    const earnings = {
        total: '$0.00',
        last30Days: '$0.00',
        conversionRate: '0.0%',
    };

    const transactions = [];

    return (
        <div className={styles.monetizationLayout}>
            <div className={styles.contentWrapper}>
                {/* Coming Soon Banner */}
                <div className={styles.comingSoonBanner}>
                    <div className={styles.comingSoonContent}>
                        <span className={styles.comingSoonIcon}>🚀</span>
                        <div>
                            <h2>Coming Soon!</h2>
                            <p>We're building powerful monetization tools. Stay tuned for digital products, tipping, and more!</p>
                        </div>
                    </div>
                </div>

                <div className={styles.header}>
                    <div className={styles.titleInfo}>
                        <h1>Monetization</h1>
                        <p className={styles.subtitle}>Manage your digital products, services, and earnings.</p>
                    </div>
                    <button
                        className={`${styles.aiPricingBtn} ${isPricingAIActive ? styles.shimmer : ''}`}
                        onClick={handleSmartPricing}
                        disabled={isPricingAIActive}
                    >
                        {isPricingAIActive ? 'Analyzing Markets...' : '✨ Smart Pricing AI'}
                    </button>
                </div>

                {pricingInsight && (
                    <div className={styles.aiPricingInsight}>
                        <div className={styles.insightHeader}>
                            <div className={styles.aiBadge}>AI RECOMMENDED</div>
                            <button className={styles.closeInsight} onClick={() => setPricingInsight(null)}>×</button>
                        </div>
                        <div className={styles.insightContent}>
                            <div className={styles.recommendation}>
                                <strong>Price Optimzation:</strong> {pricingInsight.recommendation}
                            </div>
                            <p className={styles.reason}>{pricingInsight.reason}</p>
                            <div className={styles.upsell}>
                                <span className={styles.upsellBadge}>UPSELL</span>
                                <p>{pricingInsight.upsell}</p>
                            </div>
                        </div>
                        <button className={styles.applyBtn}>Apply AI Recommendations</button>
                    </div>
                )}

                <div className={styles.topCards}>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>Total Earnings</span>
                        <span className={styles.metricValue}>{earnings.total}</span>
                    </div>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>Last 30 Days</span>
                        <span className={styles.metricValue}>{earnings.last30Days}</span>
                    </div>
                    <div className={styles.metricCard}>
                        <span className={styles.metricLabel}>Conversion Rate</span>
                        <span className={styles.metricValue}>{earnings.conversionRate}</span>
                    </div>
                </div>

                <div className={styles.tabsContainer}>
                    <div className={styles.tabs}>
                        {['Overview', 'Products', 'Services', 'Donations'].map(tab => (
                            <button
                                key={tab}
                                className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className={styles.tabContent}>
                        {activeTab === 'Overview' && (
                            <div className={styles.overviewSection}>
                                <h3>Recent Transactions</h3>
                                <div className={styles.transactionList}>
                                    <div className={styles.transactionHeader}>
                                        <span>Type</span>
                                        <span>Item</span>
                                        <span>Amount</span>
                                        <span>Date</span>
                                        <span>Status</span>
                                    </div>
                                    {transactions.map(t => (
                                        <div key={t.id} className={styles.transactionRow}>
                                            <span className={styles.tType}>{t.type}</span>
                                            <span className={styles.tItem}>{t.item}</span>
                                            <span className={styles.tAmount}>{t.amount}</span>
                                            <span className={styles.tDate}>{t.date}</span>
                                            <span className={`${styles.tStatus} ${styles[t.status.toLowerCase()]}`}>{t.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Products' && (
                            <div className={styles.addSection}>
                                <h3>Digital Products</h3>
                                {!isAddingProduct ? (
                                    <button className={styles.addBtn} onClick={() => setIsAddingProduct(true)}>+ List New Product</button>
                                ) : (
                                    <div className={styles.addProductForm}>
                                        <input
                                            type="text"
                                            placeholder="Product Name"
                                            value={newProduct.name}
                                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                            className={styles.input}
                                        />
                                        <input
                                            type="text"
                                            placeholder="Price (e.g. $10.00)"
                                            value={newProduct.price}
                                            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                            className={styles.input}
                                        />
                                        <div className={styles.formActions}>
                                            <button className={styles.cancelBtn} onClick={() => setIsAddingProduct(false)}>Cancel</button>
                                            <button className={styles.saveBtn} onClick={() => {
                                                // Create a new commerce link
                                                const productId = `prod_${Date.now()}`;
                                                const newLink = {
                                                    id: productId,
                                                    title: newProduct.name,
                                                    url: newProduct.price, // Storing price in URL field for simple MVP
                                                    type: 'commerce',
                                                    enabled: true
                                                };

                                                // Add to links. We use a special key prefix or just manage it in a separate list?
                                                // For MVP compatibility with Dashboard, let's treat it as a "custom link" but with type commerce.
                                                // However, userData.links is a simple key-value map for platforms.
                                                // Dashboard.jsx constructs "managedLinks" from selectedPlatforms + customWebsite.
                                                // We need to persist this product link. 
                                                // Let's add it to a new 'commerceLinks' array in userData.

                                                const currentCommerceLinks = userData.commerceLinks || [];
                                                updateUserData('commerceLinks', [...currentCommerceLinks, newLink]);

                                                setIsAddingProduct(false);
                                                setNewProduct({ name: '', price: '', type: 'Digital' });
                                                alert('Product listed! It will appear on your profile.');
                                            }}>List Product</button>
                                        </div>
                                    </div>
                                )}
                                <div className={styles.productList}>
                                    {(userData.commerceLinks || []).map(p => (
                                        <div key={p.id} className={styles.productItem}>
                                            <span>{p.title} - {p.url}</span>
                                            <span className={styles.statusBadge}>Active</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'Services' && (
                            <div className={styles.addSection}>
                                <h3>Professional Services</h3>
                                <button className={styles.addBtn}>+ Create Service</button>
                                <div className={styles.placeholder}>
                                    <p>Set up consultations, paid calls, or custom services.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'Donations' && (
                            <div className={styles.addSection}>
                                <h3>Tips & Donations</h3>
                                <div className={styles.donationConfig}>
                                    <div className={styles.toggleRow}>
                                        <span>Show "Tip Me" button on profile</span>
                                        <label className={styles.switch}>
                                            <input type="checkbox" defaultChecked />
                                            <span className={styles.slider}></span>
                                        </label>
                                    </div>
                                    <div className={styles.toggleRow}>
                                        <span>Accept Donations</span>
                                        <label className={styles.switch}>
                                            <input type="checkbox" />
                                            <span className={styles.slider}></span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Monetization;
