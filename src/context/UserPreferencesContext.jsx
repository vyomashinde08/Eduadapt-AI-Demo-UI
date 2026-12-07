import { createContext, useState, useEffect } from 'react';

export const UserPreferencesContext = createContext(null);

const PREFS_STORAGE_KEY = 'eduadapt_user_preferences';

const defaultPreferences = {
  genderIllustration: 'girl', // 'girl' | 'boy' | 'neutral'
  language: 'English (US)',
  fontFamily: 'Inter',
  learningTrack: 'Software Development',
  dailyGoalMinutes: 60,
  notifications: {
    studyReminders: true,
    quizAlerts: true,
    weeklyDigest: false,
    aiSuggestions: true,
  },
  privacy: {
    shareProgressWithMentor: true,
    showOnLeaderboard: true,
  },
};

export function UserPreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    try {
      const saved = localStorage.getItem(PREFS_STORAGE_KEY);
      if (saved) {
        return { ...defaultPreferences, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback
    }
    return defaultPreferences;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore
    }
    if (preferences.fontFamily) {
      document.documentElement.style.setProperty(
        '--font-body',
        `'${preferences.fontFamily}', 'Inter', system-ui, sans-serif`
      );
    }
  }, [preferences]);

  const updatePreferences = (updates) => {
    setPreferences((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const setGenderIllustration = (genderIllustration) => {
    setPreferences((prev) => ({
      ...prev,
      genderIllustration,
    }));
  };

  return (
    <UserPreferencesContext.Provider
      value={{ preferences, updatePreferences, setGenderIllustration }}
    >
      {children}
    </UserPreferencesContext.Provider>
  );
}
