import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OnboardingLayout from './layout/OnboardingLayout';
import SignupEmail from './pages/SignupEmail';
import ChooseUsername from './pages/ChooseUsername';

import Login from './pages/Login';

import SelectPlatforms from './pages/SelectPlatforms';
import SelectTemplate from './pages/SelectTemplate';
import AddLinks from './pages/AddLinks';
import Processing from './pages/Processing';
import AddProfileDetails from './pages/AddProfileDetails';
import AddSuggestedLinks from './pages/AddSuggestedLinks';
import LookingGood from './pages/LookingGood';
import CheckInbox from './pages/CheckInbox';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import DetailedAnalytics from './pages/DetailedAnalytics';
import QRCodePage from './pages/QRCodePage';
import Shouts from './pages/Shouts';
import Monetization from './pages/Monetization';
import LeadsDashboard from './pages/LeadsDashboard';
import PremiumUpgrade from './pages/PremiumUpgrade';
import Settings from './pages/Settings';
import Shop from './pages/Shop';
import Appearance from './pages/Appearance';
import SocialPlanner from './pages/SocialPlanner';
import Networking from './pages/Networking';
import Agency from './pages/Agency';
import ArchivePage from './pages/ArchivePage';
import AISettings from './pages/AISettings';
import PublicProfile from './pages/PublicProfile';
import DashboardLayout from './layout/DashboardLayout';
import { OnboardingProvider } from './context/OnboardingContext';
import { AIProvider } from './context/AIContext';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './components/landing/LandingPage';

function App() {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <AIProvider>
          <Router>
            <Routes>
              {/* Landing Page - Home Route */}
              <Route path="/" element={<LandingPage />} />

              {/* Onboarding Routes */}
              <Route element={<OnboardingLayout />}>
                <Route path="/signup" element={<SignupEmail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/choose-username" element={<ChooseUsername />} />
                <Route path="/select-template" element={<SelectTemplate />} />
                <Route path="/select-platforms" element={<SelectPlatforms />} />
                <Route path="/add-links" element={<AddLinks />} />
                <Route path="/profile-details" element={<AddProfileDetails />} />
                <Route path="/looking-good" element={<LookingGood />} />
                <Route path="/check-inbox" element={<CheckInbox />} />
              </Route>

              {/* Dashboard routes wrapped in DashboardLayout */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/analytics/details" element={<DetailedAnalytics />} />
                <Route path="/qr-code" element={<QRCodePage />} />
                <Route path="/upgrade" element={<PremiumUpgrade />} />
                <Route path="/shouts" element={<Shouts />} />
                <Route path="/monetization" element={<Monetization />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/appearance" element={<Appearance />} />
                <Route path="/planner" element={<SocialPlanner />} />
                <Route path="/audience" element={<LeadsDashboard />} />
                <Route path="/archive" element={<ArchivePage />} />
                <Route path="/ai-settings" element={<AISettings />} />
              </Route>

              {/* Public Profile Route (Dynamic) - Catch-all for single segments */}
              <Route path="/:slug" element={<PublicProfile />} />
            </Routes>
          </Router>
        </AIProvider>
      </OnboardingProvider>
    </AuthProvider >
  );
}

export default App;
