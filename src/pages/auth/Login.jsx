import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { images } from '../../assets/images';
import { useAuth } from '../../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('vyoma@eduadapt.ai');
  const [password, setPassword] = useState('EduAdapt2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    login({ email: email.trim() });
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      {/* Academic Doodle Showcase Pane */}
      <div className="auth-visual-pane">
        <img
          src={images.decorations.lavenderBlob}
          alt=""
          style={{ position: 'absolute', top: -30, right: -30, width: 220, opacity: 0.45 }}
        />
        <img
          src={images.decorations.peachBlob}
          alt=""
          style={{ position: 'absolute', bottom: -25, left: -20, width: 230, opacity: 0.5 }}
        />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <img src={images.logo} alt="EduAdapt AI" style={{ height: 64, objectFit: 'contain' }} />
          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, marginTop: 22, maxWidth: 420 }}>
            Personalised Learning for a Brighter You.
          </h2>
          <p style={{ marginTop: 10, color: 'var(--text-secondary)', maxWidth: 410 }}>
            Adaptive notes, interactive IT labs, AI tutoring, and smart revision tools built for calm, focused study sessions.
          </p>
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            margin: '24px 0',
          }}
        >
          <img
            src={images.students.girlHeadphones}
            alt="Student studying on laptop"
            className="illustration-contain doodle-float"
            style={{ width: 270, maxWidth: '70%', clipPath: 'inset(0 0 0 7%)' }}
          />
          <img
            src={images.robots.waving}
            alt="EduAdapt AI Robot Mascot"
            className="illustration-contain"
            style={{ width: 130 }}
          />
        </div>

        <div style={{ position: 'relative', zIndex: 2, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-navy">
            <Sparkles size={13} /> 17 Integrated Study Modules
          </span>
          <span className="badge badge-mint">Accessible & Eye-Friendly</span>
          <span className="badge badge-peach">IT Career Roadmaps</span>
        </div>
      </div>

      {/* Form Pane */}
      <div className="auth-form-pane">
        <div className="auth-form-card">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
            <img src={images.logo} alt="EduAdapt AI" style={{ height: 48, objectFit: 'contain' }} />
          </div>

          <h1 style={{ fontSize: '1.65rem', fontWeight: 900, textAlign: 'center' }}>
            Welcome Back
          </h1>
          <p
            style={{
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: '0.92rem',
              marginTop: 6,
              marginBottom: 22,
            }}
          >
            Sign in to continue your personalized IT learning journey
          </p>

          {error && (
            <div
              role="alert"
              style={{
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-peach)',
                color: 'var(--color-deep-navy)',
                fontSize: '0.86rem',
                fontWeight: 600,
                marginBottom: 14,
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  style={{ paddingRight: 44 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'inline-flex',
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                fontSize: '0.86rem',
              }}
            >
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                style={{ fontWeight: 700, color: 'var(--color-lavender-deep)' }}
              >
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Login <ArrowRight size={17} />
            </button>
          </form>

          <p
            style={{
              textAlign: 'center',
              marginTop: 20,
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
            }}
          >
            New to EduAdapt AI?{' '}
            <Link to="/signup" style={{ fontWeight: 800, color: 'var(--color-lavender-deep)' }}>
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
