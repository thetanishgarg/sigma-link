import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './SignupEmail.module.css';
import Logo from '../components/Logo';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { AppleIcon, GoogleIcon } from '../components/Icons';
import { signInWithGoogle } from '../utils/auth';
import { useOnboarding } from '../context/OnboardingContext';
import { useAuth } from '../context/AuthContext';

const SignupEmail = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { updateUserData, userData } = useOnboarding();
    const { register, user } = useAuth();

    React.useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const validateEmail = (value) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
    };

    const handleEmailChange = (e) => {
        const val = e.target.value;
        setEmail(val);
        setError('');
    };

    const handleContinue = async () => {
        if (!validateEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Register immediately for better feedback
            const name = (email.split('@')[0] || 'User').trim();
            // Pass all collected onboarding data
            await register({ ...userData, name, email, password });

            // Update context for subsequent steps
            updateUserData('email', email);
            updateUserData('password', password);

            // Navigate
            navigate('/choose-username', { state: { email } });
        } catch (err) {
            setError(err.message || 'Registration failed. Try a different email.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        // Real implementation requires backend OAuth setup
        alert("Google Sign In is coming soon! Please sign up with email.");
    }

    return (
        <>
            <header className={styles.header}>
                <Logo />
            </header>

            <main className={styles.main}>
                <h1 className={styles.title}>Join Sigma.Link</h1>
                <p className={styles.subtitle}>Sign up for free!</p>

                <div className={styles.form}>
                    <InputField
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={handleEmailChange}
                        error={error}
                        name="email"
                    />

                    <InputField
                        type="password"
                        placeholder="Password (min 6 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={error && !password ? error : ''}
                        name="password"
                    />

                    <div className={styles.spacer}></div>

                    <Button
                        variant="primary"
                        disabled={!validateEmail(email) || password.length < 6 || loading}
                        onClick={handleContinue}
                    >
                        Continue
                    </Button>
                </div>

                <p className={styles.disclaimer}>
                    By clicking <strong>Create account</strong>, you agree to Sigma.Link's <a href="#">privacy notice</a>, <a href="#">T&Cs</a> and to receive offers, news and updates.
                </p>

                <div className={styles.divider}>OR</div>

                <div className={styles.socialButtons}>
                    <Button
                        variant="outline"
                        icon={<GoogleIcon width={20} />}
                        onClick={handleGoogleSignIn}
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign up with Google'}
                    </Button>
                    <Button variant="outline" icon={<AppleIcon className={styles.appleIcon} />}>Sign up with Apple</Button>
                </div>

                <div className={styles.loginFooter}>
                    Already have an account? <Link to="/login">Log in</Link>
                </div>
            </main>

            <footer className={styles.footer}>
                <a href="#">Cookie preferences</a>
            </footer>
        </>
    );
};

export default SignupEmail;
