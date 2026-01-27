import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './Login.module.css';
import Logo from '../components/Logo';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { GoogleIcon, AppleIcon } from '../components/Icons';
import { signInWithGoogle } from '../utils/auth';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLocalLoading(true);
    setError('');

    try {
      await login(email, password);
      console.log("Logged in successfully");
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLocalLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    // Real implementation requires backend OAuth setup
    alert("Google Sign In is coming soon! Please log in with email.");
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <Logo />
      </header>

      <h1 className={styles.title}>Welcome back!</h1>
      <p className={styles.subtitle}>Log in to your Sigma.Link.</p>

      <div className={styles.form}>
        <InputField
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          name="email"
        />
        <InputField
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          name="password"
          error={error}
        />

        <div className={styles.spacer}></div>

        <Button
          variant="primary"
          onClick={handleLogin}
          disabled={localLoading}
        >
          {localLoading ? 'Logging in...' : 'Log in'}
        </Button>

        <div className={styles.spacer}></div>

        <Button variant="outline" icon={<GoogleIcon width={20} />} onClick={handleGoogleSignIn} disabled={localLoading}>
          {localLoading ? 'Signing in...' : 'Continue with Google'}
        </Button>
        <Button variant="outline" icon={<AppleIcon />}>Continue with Apple</Button>
      </div>

      <div className={styles.forgotPassword}>
        <a href="#">Forgot password?</a>
      </div>

      <div className={styles.signupFooter}>
        Don't have an account? <Link to="/signup">Sign up</Link>
      </div>

      <footer className={styles.footer}>
        <a href="#">Cookie preferences</a>
      </footer>
    </main>
  );
};

export default Login;
