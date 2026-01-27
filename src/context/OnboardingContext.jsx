import React, { createContext, useContext, useState } from 'react';

const OnboardingContext = createContext();

export const OnboardingProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    email: '',
    password: '',
    username: '',
    selectedTemplate: null,
    profileTitle: '',
    bio: '',
    profileImage: null,
    selectedPlatforms: [],
    links: {},
    theme: 'air-white',
    font: 'inter',
    buttonStyle: 'fill-rounded',
    showBranding: true,
    profileLayout: 'list', // list, grid, carousel
    collections: [],
    archive: [],
    interactiveEffect: 'none', // none, reveal, split, follow, magnetic
    profileOverlayImage: null,
    accentColor: '#8129d9',
  });

  const updateUserData = (key, value) => {
    setUserData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const addLink = (platformId, url) => {
    setUserData(prev => ({
      ...prev,
      selectedPlatforms: [...new Set([...prev.selectedPlatforms, platformId])],
      links: {
        ...prev.links,
        [platformId]: url
      }
    }));
  };

  return (
    <OnboardingContext.Provider value={{ userData, updateUserData, addLink }}>
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => useContext(OnboardingContext);
