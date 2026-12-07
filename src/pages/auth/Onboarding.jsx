import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { images } from '../../assets/images';
import { useAuth } from '../../hooks/useAuth';
import { usePreferences } from '../../hooks/usePreferences';
import GenderSelectionCards from '../../components/illustrations/GenderSelectionCards';
import StudentIllustration from '../../components/illustrations/StudentIllustration';

const tracks = [
  'Software Development',
  'Artificial Intelligence & ML',
  'Cybersecurity',
  'Data Science',
  'Cloud Computing',
  'Networking',
];

export default function Onboarding() {
  const { user, updateProfile } = useAuth();
  const { preferences, updatePreferences, setGenderIllustration } = usePreferences();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(user.name || 'Vyoma Patel');
  const [selectedTrack, setSelectedTrack] = useState(preferences.learningTrack || tracks[0]);
  const [goalMinutes, setGoalMinutes] = useState(preferences.dailyGoalMinutes || 60);

  const handleFinish = (e) => {
    e.preventDefault();
    updateProfile({ name: displayName.trim() || 'Student', isAuthenticated: true });
    updatePreferences({
      learningTrack: selectedTrack,
      dailyGoalMinutes: Number(goalMinutes),
    });
    navigate('/dashboard');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-app)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
      }}
    >
      <div className="edu-card" style={{ maxWidth: 820, width: '100%', padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <img src={images.logo} alt="EduAdapt AI" style={{ height: 46, objectFit: 'contain' }} />
          <span className="badge badge-lavender">
            <Sparkles size={13} /> Personalize Your Workspace
          </span>
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, marginTop: 18 }}>
          Let’s Tailor Your Study Space
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 4, marginBottom: 22 }}>
          Choose your student illustration, IT track, and daily focus goal. You can update these anytime in Settings.
        </p>

        {/* Live Welcome Banner Preview */}
        <div className="welcome-banner" style={{ marginBottom: 24, padding: '18px 24px' }}>
          <div className="welcome-banner-content">
            <span className="badge badge-mint" style={{ alignSelf: 'flex-start' }}>
              Live Dashboard Preview
            </span>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 900 }}>
              Welcome back,{' '}
              <span className="welcome-banner-highlight">
                {displayName.trim() || 'Student'}!
              </span>
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Track: <strong>{selectedTrack}</strong> • Daily Goal: <strong>{goalMinutes} mins/day</strong>
            </p>
          </div>
          <div className="welcome-banner-visual" style={{ minHeight: 140 }}>
            <div className="welcome-student-frame" style={{ width: 210, height: 145 }}>
              <StudentIllustration variant="banner" className="welcome-student-img" />
            </div>
          </div>
        </div>

        <form onSubmit={handleFinish} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="onboard-name" className="form-label">
                Preferred Name
              </label>
              <input
                id="onboard-name"
                type="text"
                className="input-field"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="onboard-goal" className="form-label">
                Daily Study Goal (minutes)
              </label>
              <select
                id="onboard-goal"
                className="select-field"
                value={goalMinutes}
                onChange={(e) => setGoalMinutes(e.target.value)}
              >
                <option value={30}>30 mins / day (Light)</option>
                <option value={60}>60 mins / day (Balanced)</option>
                <option value={90}>90 mins / day (Intensive)</option>
                <option value={120}>120 mins / day (Exam Sprint)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">Welcome Mascot Illustration (Optional)</span>
            <GenderSelectionCards
              value={preferences.genderIllustration}
              onChange={setGenderIllustration}
            />
          </div>

          <div className="form-group">
            <span className="form-label">Primary IT Career Focus</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {tracks.map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={`btn btn-sm ${
                    selectedTrack === track ? 'btn-primary' : 'btn-outline'
                  }`}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            <button type="submit" className="btn btn-primary btn-lg">
              Launch My Dashboard <ArrowRight size={17} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
