// Member 01: sign-in screen. There is no public sign-up: an Admin creates accounts.
import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Dumbbell,
  Eye,
  EyeOff,
  ShieldCheck,
  UserRound,
  Users,
  Zap
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const roles = [
  { name: 'Member', icon: UserRound },
  { name: 'Trainer', icon: Dumbbell },
  { name: 'Admin', icon: ShieldCheck }
];

function LoginPage() {
  const { signIn, notice } = useAuth();
  const [role, setRole] = useState('Member');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(notice);
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage('Please enter your email and password.');
      return;
    }

    setMessage('');
    setBusy(true);
    try {
      await signIn({ email, password, role, remember });
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  };

  return (
    <main className="login-page">

      {/* LEFT SIDE - LOGIN */}
      <section className="login-section">

        <div className="brand">
          <div className="brand-icon">
            <Dumbbell size={25} />
          </div>
          <span>GYM<span className="lime-text">FLOW</span></span>
        </div>

        <div className="login-content">

          <div className="welcome-label">
            <span className="status-dot"></span>
            YOUR FITNESS JOURNEY STARTS HERE
          </div>

          <h1>
            Welcome<br />
            <span className="lime-text">Back.</span>
          </h1>

          <p className="login-description">
            Sign in to manage your workouts, track your progress
            and stay connected with your fitness journey.
          </p>

          <div className="role-heading">SELECT YOUR ROLE</div>

          <div className="role-selector">
            {roles.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  key={item.name}
                  className={`role-button ${role === item.name ? 'active' : ''}`}
                  onClick={() => {
                    setRole(item.name);
                    setMessage('');
                  }}
                >
                  <Icon size={17} />
                  {item.name}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit}>

            <label htmlFor="email">EMAIL ADDRESS</label>
            <div className="input-wrapper">
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Users size={18} />
            </div>

            <label htmlFor="password">PASSWORD</label>
            <div className="input-wrapper">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="form-options">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>

              <button type="button" className="forgot-button">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="login-button" disabled={busy}>
              SIGN IN <ArrowRight size={19} />
            </button>

            {message && (
              <p className="form-message" role="status">
                {message}
              </p>
            )}

          </form>

        </div>

        <div className="copyright">
          © 2026 GYMFLOW. ALL RIGHTS RESERVED.
        </div>

      </section>

      {/* RIGHT SIDE - FITNESS VISUAL */}
      <section className="visual-section">

        <div className="visual-overlay"></div>

        <div className="visual-top">
          <span>
            <span className="status-dot"></span>
            FITNESS MANAGEMENT SYSTEM
          </span>
          <span className="version">EST. 2026</span>
        </div>

        <div className="visual-content">

          <div className="visual-tag">
            <Zap size={15} /> TRAIN SMARTER. LIVE STRONGER.
          </div>

          <h2>
            BUILD YOUR<br />
            <span>STRENGTH.</span><br />
            OWN YOUR<br />
            <span>PROGRESS.</span>
          </h2>

          <p>
            Every workout counts. Every milestone matters.
            Your fitness journey, all in one place.
          </p>

          <div className="visual-stats">

            <div>
              <Activity size={20} />
              <strong>TRACK</strong>
              <small>Your progress</small>
            </div>

            <div>
              <Dumbbell size={20} />
              <strong>TRAIN</strong>
              <small>With purpose</small>
            </div>

            <div>
              <Zap size={20} />
              <strong>ACHIEVE</strong>
              <small>Your goals</small>
            </div>

          </div>
        </div>

        
      </section>

    </main>
  );
}

export default LoginPage;
