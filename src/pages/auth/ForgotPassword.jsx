import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MailCheck, Send } from 'lucide-react';
import { images } from '../../assets/images';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="auth-page">
      <div className="auth-visual-pane">
        <div>
          <img src={images.logo} alt="EduAdapt AI" style={{ height: 58, objectFit: 'contain' }} />
          <h2 style={{ fontSize: '2rem', fontWeight: 900, marginTop: 22 }}>
            Don’t Worry, We’ve Got You Covered.
          </h2>
          <p style={{ marginTop: 10, color: 'var(--text-secondary)', maxWidth: 380 }}>
            Reset your account password in seconds and get right back to your courses and AI study assistant.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src={images.robots.thinking}
            alt="AI Robot helper"
            className="illustration-contain doodle-float"
            style={{ width: 220 }}
          />
        </div>
        <div className="badge badge-lavender" style={{ alignSelf: 'flex-start' }}>
          Frontend Demo Recovery Flow
        </div>
      </div>

      <div className="auth-form-pane">
        <div className="auth-form-card">
          {!sent ? (
            <>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 900 }}>Forgot Password?</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 6, marginBottom: 22 }}>
                Enter the email address associated with your EduAdapt AI account and we’ll send a simulated reset link.
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="form-group">
                  <label htmlFor="reset-email" className="form-label">
                    Email Address
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    className="input-field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@eduadapt.ai"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  <Send size={16} /> Send Reset Link
                </button>
              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '12px 0' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'var(--color-mint)',
                  color: 'var(--color-deep-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 14,
                }}
              >
                <MailCheck size={30} />
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 900 }}>Check Your Inbox</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 8 }}>
                We sent a password reset simulation link to <strong>{email}</strong>.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: 18 }}
                onClick={() => setSent(false)}
              >
                Try another email
              </button>
            </div>
          )}

          <div style={{ marginTop: 22, textAlign: 'center' }}>
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 700,
                color: 'var(--color-lavender-deep)',
              }}
            >
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
