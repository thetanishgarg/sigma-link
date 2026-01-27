import React, { useState, useEffect } from 'react';
import styles from './Agency.module.css';
import { useOnboarding } from '../context/OnboardingContext';
import axiosClient from '../api/axiosClient';

const Agency = () => {
    const { userData } = useOnboarding();
    const { username = 'user', isAgency = true } = userData;
    const [campaigns, setCampaigns] = useState([]);
    const [agencyData, setAgencyData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [isAddCampaignModalOpen, setIsAddCampaignModalOpen] = useState(false);
    const [teamMembers, setTeamMembers] = useState([]);

    // Fetch agency data from API
    useEffect(() => {
        const fetchAgencyData = async () => {
            try {
                const res = await axiosClient.get('/agency');
                if (res.data.success) {
                    const data = res.data.data;
                    setAgencyData(data);
                    setCampaigns(data.campaigns || []);
                    // Extract team members if they exist in the API response
                    // For now, we'll store invited members locally
                }
            } catch (err) {
                console.error('Failed to fetch agency data:', err);
                setError('Failed to load agency data. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        if (isAgency) {
            fetchAgencyData();
        } else {
            setLoading(false);
        }
    }, [isAgency]);

    const handleInviteMember = (email, role) => {
        setTeamMembers([...teamMembers, { id: Date.now(), email, role }]);
    };

    const handleAddCampaign = async (campaignData) => {
        try {
            const res = await axiosClient.post('/agency/campaigns', campaignData);
            if (res.data.success) {
                setCampaigns(res.data.data.campaigns || []);
                setIsAddCampaignModalOpen(false);
            }
        } catch (err) {
            console.error('Failed to add campaign:', err);
            alert('Failed to add campaign. Please try again.');
        }
    };

    const handleSwitchProfile = (campaign) => {
        alert(`Managing campaign: ${campaign.name}...`);
        // In a real app, this would navigate to campaign details
    };

    if (!isAgency) {
        return (
            <div className={styles.agencyLayout}>
                <div className={styles.contentWrapper}>
                    <div className={styles.upgradeCard}>
                        <div className={styles.emoji}>🚀</div>
                        <h1>Unlock Agency Tools</h1>
                        <p>Manage multiple client profiles, collaborate with teams, and access white-label analytics.</p>
                        <ul className={styles.benefitList}>
                            <li>✓ Manage up to 50 client profiles</li>
                            <li>✓ Team collaboration & permissions</li>
                            <li>✓ Aggregated analytics dashboard</li>
                            <li>✓ Priority support</li>
                        </ul>
                        <button className={styles.upgradeBtn}>Upgrade to Agency</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.agencyLayout}>
            <div className={styles.contentWrapper}>
                {loading ? (
                    <div className={styles.loadingState}>
                        <p>Loading agency dashboard...</p>
                    </div>
                ) : error ? (
                    <div className={styles.errorState}>
                        <p>{error}</p>
                        <button onClick={() => window.location.reload()}>Retry</button>
                    </div>
                ) : (
                    <>
                        <div className={styles.header}>
                            <div className={styles.titleArea}>
                                <h1>Agency Dashboard</h1>
                                <p className={styles.subtitle}>Overview of your campaigns and their performance.</p>
                            </div>
                            <button className={styles.addClientBtn} onClick={() => setIsAddCampaignModalOpen(true)}>+ Add Campaign</button>
                        </div>

                        <div className={styles.statsRow}>
                            <div className={styles.statCard}>
                                <span className={styles.label}>Total Campaigns</span>
                                <span className={styles.value}>{campaigns.length}</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.label}>Active Campaigns</span>
                                <span className={styles.value}>{campaigns.filter(c => c.status === 'active').length}</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.label}>Total Revenue</span>
                                <span className={styles.value}>${agencyData?.totalRevenue?.toLocaleString() || 0}</span>
                            </div>
                            <div className={styles.statCard}>
                                <span className={styles.label}>Partners</span>
                                <span className={styles.value}>{agencyData?.partners || 0}</span>
                            </div>
                        </div>

                        <div className={styles.clientSection}>
                            <h3>Your Campaigns</h3>
                            <div className={styles.clientGrid}>
                                {campaigns.length === 0 ? (
                                    <div className={styles.emptyState}>
                                        <p>No campaigns yet. Create your first campaign to get started!</p>
                                    </div>
                                ) : (
                                    campaigns.map((campaign, index) => (
                                        <div key={campaign._id || index} className={styles.clientCard}>
                                            <div className={styles.clientHeader}>
                                                <div className={styles.clientInfo}>
                                                    <h4>{campaign.name}</h4>
                                                    <span>Budget: ${campaign.budget?.toLocaleString() || 0}</span>
                                                </div>
                                                <span className={`${styles.statusBadge} ${styles[campaign.status]}`}>
                                                    {campaign.status}
                                                </span>
                                            </div>
                                            <div className={styles.clientStats}>
                                                <div className={styles.cStat}>
                                                    <label>Clicks</label>
                                                    <span>{campaign.clicks?.toLocaleString() || 0}</span>
                                                </div>
                                                <div className={styles.cStat}>
                                                    <label>Spent</label>
                                                    <span>${campaign.spent?.toLocaleString() || 0}</span>
                                                </div>
                                                <div className={styles.cStat}>
                                                    <label>ROI</label>
                                                    <span className={styles.growthText}>
                                                        {campaign.budget > 0 ? `${Math.round((campaign.clicks / campaign.budget) * 100)}%` : '0%'}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className={styles.clientActions}>
                                                <button className={styles.switchBtn} onClick={() => handleSwitchProfile(campaign)}>Manage</button>
                                                <button className={styles.settingsBtn}>Settings</button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className={styles.teamSection}>
                            <div className={styles.teamHeader}>
                                <h3>Team Management</h3>
                                <button className={styles.inviteBtn} onClick={() => setIsInviteModalOpen(true)}>Invite Member</button>
                            </div>
                            <div className={styles.memberList}>
                                <div className={styles.memberHeader}>
                                    <span>Email</span>
                                    <span>Role</span>
                                    <span>Action</span>
                                </div>
                                {teamMembers.map(member => (
                                    <div key={member.id} className={styles.memberRow}>
                                        <span className={styles.memberEmail}>{member.email}</span>
                                        <span className={styles.memberRole}>{member.role}</span>
                                        <button className={styles.removeBtn}>Remove</button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {isInviteModalOpen && (
                            <div className={styles.overlay} onClick={() => setIsInviteModalOpen(false)}>
                                <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                                    <h2>Invite Team Member</h2>
                                    <form className={styles.inviteForm} onSubmit={(e) => {
                                        e.preventDefault();
                                        handleInviteMember(e.target.email.value, e.target.role.value);
                                        setIsInviteModalOpen(false);
                                    }}>
                                        <div className={styles.inputGroup}>
                                            <label>Email Address</label>
                                            <input name="email" type="email" placeholder="colleague@agency.com" required />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Role</label>
                                            <select name="role">
                                                <option value="Admin">Admin</option>
                                                <option value="Editor">Editor</option>
                                                <option value="Viewer">Viewer</option>
                                            </select>
                                        </div>
                                        <div className={styles.modalActions}>
                                            <button type="button" className={styles.cancelBtn} onClick={() => setIsInviteModalOpen(false)}>Cancel</button>
                                            <button type="submit" className={styles.submitBtn}>Send Invitation</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {isAddCampaignModalOpen && (
                            <div className={styles.overlay} onClick={() => setIsAddCampaignModalOpen(false)}>
                                <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                                    <h2>Add New Campaign</h2>
                                    <form className={styles.inviteForm} onSubmit={(e) => {
                                        e.preventDefault();
                                        handleAddCampaign({
                                            name: e.target.campaignName.value,
                                            status: 'pending',
                                            budget: parseFloat(e.target.budget.value) || 0,
                                            clicks: 0,
                                            spent: 0
                                        });
                                    }}>
                                        <div className={styles.inputGroup}>
                                            <label>Campaign Name</label>
                                            <input name="campaignName" type="text" placeholder="Summer Launch" required />
                                        </div>
                                        <div className={styles.inputGroup}>
                                            <label>Budget ($)</label>
                                            <input name="budget" type="number" placeholder="1000" required />
                                        </div>
                                        <div className={styles.modalActions}>
                                            <button type="button" className={styles.cancelBtn} onClick={() => setIsAddCampaignModalOpen(false)}>Cancel</button>
                                            <button type="submit" className={styles.submitBtn}>Create Campaign</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Agency;

