import { useState } from 'react';
import { Save, Sun, Moon, RotateCcw } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import GenderSelectionCards from '../components/illustrations/GenderSelectionCards';
import { useAuth } from '../hooks/useAuth';
import { usePreferences } from '../hooks/usePreferences';
import { useTheme } from '../context/ThemeContext';
import { useAccessibility } from '../hooks/useAccessibility';

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { preferences, updatePreferences, setGenderIllustration } = usePreferences();
  const { theme, setTheme } = useTheme();
  const { a11y, updateA11y, increaseFontSize, decreaseFontSize, resetA11y } =
    useAccessibility();

  const [name, setName] = useState(user.name || '');
  const [email, setEmail] = useState(user.email || '');
  const [role, setRole] = useState(user.role || 'B.Tech CSE Student');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({ name: name.trim() || 'Student', email, role });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  return (
    <div>
      <PageHeader
        section="Progress & Settings"
        title="Settings"
        subtitle="Manage your profile, welcome mascot illustration, appearance, notifications, privacy, and accessibility."
      />

      {savedNotice && (
        <div
          role="status"
          className="edu-card edu-card--mint"
          style={{ marginBottom: 18, padding: '12px 18px', fontWeight: 700 }}
        >
          Preferences saved to LocalStorage!
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 18 }}>
        {/* Profile & Account */}
        <div className="edu-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 14 }}>
            Profile & Account Preferences
          </h2>
          <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            <div className="form-group">
              <label className="form-label">Student Display Name</label>
              <input
                type="text"
                className="input-field"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Academic Program</label>
              <input
                type="text"
                className="input-field"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>
              <Save size={15} /> Save Profile
            </button>
          </form>
        </div>

        {/* Welcome Illustration Preference */}
        <div className="edu-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 6 }}>
            Welcome Banner Illustration
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
            Choose which student or AI companion illustration appears next to your dashboard greeting.
          </p>
          <GenderSelectionCards
            value={preferences.genderIllustration}
            onChange={setGenderIllustration}
          />
        </div>

        {/* Appearance & Language */}
        <div className="edu-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 14 }}>
            Appearance & Language
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <span className="form-label">Theme Mode (Light by default)</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setTheme('light')}
                >
                  <Sun size={15} /> Light Mode
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setTheme('dark')}
                >
                  <Moon size={15} /> Dark Mode
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Body Font Family</label>
              <select
                className="select-field"
                value={preferences.fontFamily}
                onChange={(e) => updatePreferences({ fontFamily: e.target.value })}
              >
                <option value="Inter">Inter (Clean Study Sans)</option>
                <option value="Poppins">Poppins (Friendly Geometric)</option>
                <option value="Nunito">Nunito (Rounded Academic)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Interface Language</label>
              <select
                className="select-field"
                value={preferences.language}
                onChange={(e) => updatePreferences({ language: e.target.value })}
              >
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>English (India)</option>
                <option>Hindi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications & Privacy */}
        <div className="edu-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 14 }}>
            Notifications & Privacy
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { key: 'studyReminders', label: 'Daily study session reminders' },
              { key: 'quizAlerts', label: 'Quiz & practice streak notifications' },
              { key: 'aiSuggestions', label: 'AI Tutor topic recommendations' },
            ].map((item) => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{item.label}</span>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={Boolean(preferences.notifications?.[item.key])}
                    onChange={(e) =>
                      updatePreferences({
                        notifications: {
                          ...preferences.notifications,
                          [item.key]: e.target.checked,
                        },
                      })
                    }
                  />
                  <span className="switch-slider" />
                </label>
              </div>
            ))}

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '4px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Share study progress with mentor</span>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={Boolean(preferences.privacy?.shareProgressWithMentor)}
                  onChange={(e) =>
                    updatePreferences({
                      privacy: {
                        ...preferences.privacy,
                        shareProgressWithMentor: e.target.checked,
                      },
                    })
                  }
                />
                <span className="switch-slider" />
              </label>
            </div>
          </div>
        </div>

        {/* Accessibility Settings */}
        <div className="edu-card" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Accessibility Settings</h2>
            <button type="button" className="btn btn-outline btn-sm" onClick={resetA11y}>
              <RotateCcw size={14} /> Reset Defaults
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div className="form-group">
              <span className="form-label">Font Scale ({Math.round(a11y.fontScale * 100)}%)</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={decreaseFontSize}>
                  A- Smaller
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={increaseFontSize}>
                  A+ Larger
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Contrast Mode</label>
              <select
                className="select-field"
                value={a11y.contrastMode}
                onChange={(e) => updateA11y({ contrastMode: e.target.value })}
              >
                <option value="default">Standard Soft Pastel</option>
                <option value="high">High Contrast Light</option>
                <option value="dark-contrast">Dark High Contrast</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Line Height</label>
              <select
                className="select-field"
                value={a11y.lineHeight}
                onChange={(e) => updateA11y({ lineHeight: Number(e.target.value) })}
              >
                <option value={1.4}>Compact (1.4)</option>
                <option value={1.6}>Comfortable (1.6)</option>
                <option value={1.9}>Relaxed (1.9)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Large Cursor</label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={a11y.largeCursor}
                  onChange={(e) => updateA11y({ largeCursor: e.target.checked })}
                />
                <span className="switch-slider" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
