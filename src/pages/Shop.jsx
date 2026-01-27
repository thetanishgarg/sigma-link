import React, { useState } from 'react';
import styles from './Shop.module.css';
import MobilePreview from '../components/MobilePreview';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';

const Shop = () => {
    const { userData, updateUserData } = useOnboarding();
    const { username = 'user' } = userData;

    const [isAddMode, setIsAddMode] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', type: 'Digital' });
    const [earnings, setEarnings] = useState({
        total: '$0.00',
        last30Days: '$0.00',
        conversionRate: '0.0%',
    });

    const [hub, setHub] = useState(null);
    const [linksData, setLinksData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const detectPlatform = (url = '', label = '') => {
        const lowerUrl = url.toLowerCase();
        const lowerLabel = label.toLowerCase();
        if (lowerUrl.includes('instagram.com') || lowerLabel === 'instagram') return 'instagram';
        if (lowerUrl.includes('youtube.com') || lowerLabel === 'youtube') return 'youtube';
        if (lowerUrl.includes('tiktok.com') || lowerLabel === 'tiktok') return 'tiktok';
        if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com') || lowerLabel === 'twitter' || lowerLabel === 'x') return 'twitter';
        if (lowerUrl.includes('wa.me') || lowerUrl.includes('whatsapp.com') || lowerLabel === 'whatsapp') return 'whatsapp';
        if (lowerUrl.includes('spotify.com') || lowerLabel === 'spotify') return 'spotify';
        if (lowerUrl.includes('threads.net') || lowerLabel === 'threads') return 'threads';
        if (lowerUrl.includes('snapchat.com') || lowerLabel === 'snapchat') return 'snapchat';
        if (lowerUrl.includes('linkedin.com') || lowerLabel === 'linkedin') return 'linkedin';
        return null;
    };

    React.useEffect(() => {
        const fetchHubData = async () => {
            try {
                const hubsRes = await axiosClient.get('/hubs');
                if (hubsRes.data.data.length > 0) {
                    const currentHub = hubsRes.data.data[0];
                    setHub(currentHub);

                    const linksRes = await axiosClient.get(`/hubs/${currentHub._id}/links`);
                    setLinksData(linksRes.data.data);
                }
            } catch (err) {
                console.error('Failed to fetch hub for shop:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchHubData();
    }, []);

    const localLinks = React.useMemo(() => {
        return linksData.map(link => ({
            id: link._id,
            title: link.label,
            url: link.url,
            enabled: link.isActive,
            ...link
        }));
    }, [linksData]);

    const activePlatforms = React.useMemo(() => {
        return localLinks
            .filter(l => l.enabled)
            .map(l => detectPlatform(l.url, l.title))
            .filter(Boolean);
    }, [localLinks]);

    const products = userData.shopProducts || [];

    const handleAddProduct = (e) => {
        e.preventDefault();
        const product = {
            id: Date.now(),
            ...newProduct,
            status: 'Live',
            image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop'
        };
        updateUserData('shopProducts', [product, ...products]);
        setIsAddMode(false);
        setNewProduct({ name: '', price: '', type: 'Digital' });
    };

    const toggleStatus = (id) => {
        const updatedProducts = products.map(p =>
            p.id === id ? { ...p, status: p.status === 'Live' ? 'Draft' : 'Live' } : p
        );
        updateUserData('shopProducts', updatedProducts);
    };

    const handleDeleteProduct = (id) => {
        const updatedProducts = products.filter(p => p.id !== id);
        updateUserData('shopProducts', updatedProducts);
    };

    return (
        <div className={styles.shopLayout}>
            <div className={styles.contentWrapper}>
                <div className={styles.managementSection}>
                    {/* Coming Soon Banner */}
                    <div className={styles.comingSoonBanner}>
                        <div className={styles.comingSoonContent}>
                            <span className={styles.comingSoonIcon}>🛍️</span>
                            <div>
                                <h2>Coming Soon!</h2>
                                <p>Your own storefront is on the way! Sell products, digital goods, and services directly from your profile.</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.header}>
                        <h1>Shop</h1>
                        <p className={styles.subtitle}>Sell products and services directly to your audience.</p>
                        {!isAddMode && (
                            <button className={styles.addBtn} onClick={() => setIsAddMode(true)}>
                                + Add Product
                            </button>
                        )}
                    </div>

                    <div className={styles.earningsDashboard}>
                        <div className={styles.earningCard}>
                            <span className={styles.eLabel}>Total Earnings</span>
                            <span className={styles.eValue}>{earnings.total}</span>
                        </div>
                        <div className={styles.earningCard}>
                            <span className={styles.eLabel}>Last 30 Days</span>
                            <span className={styles.eValue}>{earnings.last30Days}</span>
                        </div>
                        <div className={styles.earningCard}>
                            <span className={styles.eLabel}>Conv. Rate</span>
                            <span className={styles.eValue}>{earnings.conversionRate}</span>
                        </div>
                    </div>

                    {isAddMode && (
                        <div className={styles.addFormCard}>
                            <h3>Add New Product</h3>
                            <form onSubmit={handleAddProduct} className={styles.addForm}>
                                <div className={styles.inputGroup}>
                                    <label>Product Name</label>
                                    <input
                                        type="text"
                                        value={newProduct.name}
                                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                        placeholder="e.g. My Awesome E-book"
                                        required
                                    />
                                </div>
                                <div className={styles.inputRow}>
                                    <div className={styles.inputGroup}>
                                        <label>Price</label>
                                        <input
                                            type="text"
                                            value={newProduct.price}
                                            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                            placeholder="$0.00"
                                            required
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Type</label>
                                        <select
                                            value={newProduct.type}
                                            onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })}
                                        >
                                            <option value="Digital">Digital</option>
                                            <option value="Physical">Physical</option>
                                            <option value="Service">Service</option>
                                        </select>
                                    </div>
                                </div>
                                <div className={styles.formActions}>
                                    <button type="button" className={styles.cancelBtn} onClick={() => setIsAddMode(false)}>Cancel</button>
                                    <button type="submit" className={styles.submitBtn}>Save Product</button>
                                </div>
                            </form>
                        </div>
                    )}

                    <div className={styles.productList}>
                        {products.length === 0 ? (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>🛒</div>
                                <h3>Start selling with Shop</h3>
                                <p>You haven't added any products yet. Click the button above to get started.</p>
                            </div>
                        ) : (
                            products.map(product => (
                                <div key={product.id} className={styles.productCard}>
                                    <img src={product.image} alt={product.name} className={styles.productImage} />
                                    <div className={styles.productInfo}>
                                        <div className={styles.productMeta}>
                                            <span className={styles.productType}>{product.type}</span>
                                            <span className={`${styles.statusBadge} ${product.status === 'Live' ? styles.live : styles.draft}`}>
                                                {product.status}
                                            </span>
                                        </div>
                                        <h3 className={styles.productName}>{product.name}</h3>
                                        <div className={styles.productFooter}>
                                            <span className={styles.productPrice}>{product.price}</span>
                                            <div className={styles.cardActions}>
                                                <button onClick={() => toggleStatus(product.id)} className={styles.toggleBtn}>
                                                    {product.status === 'Live' ? 'Hide' : 'Publish'}
                                                </button>
                                                <button className={styles.deleteBtn} onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={styles.dragHandle}>⠿</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className={styles.previewSection}>
                    <MobilePreview userData={{
                        ...userData,
                        profileTitle: hub?.title || userData.profileTitle,
                        bio: hub?.description || userData.bio,
                        profileImage: hub?.avatar || userData.profileImage,
                        accentColor: hub?.theme?.accentColor || userData.accentColor,
                        selectedPlatforms: activePlatforms,
                        displayLinks: localLinks.filter(l => l.enabled),
                        showShop: true,
                        shopProducts: products.filter(p => p.status === 'Live')
                    }} />
                </div>
            </div>
        </div>
    );
};

export default Shop;
