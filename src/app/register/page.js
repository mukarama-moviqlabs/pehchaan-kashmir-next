
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import './register.css';

// Separate client used only for registration.
// It does not persist a login session in the browser.
const registrationSupabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  }
);

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // REGISTER USER
  const handleRegister = async (e) => {
    e.preventDefault();

    setError('');
    setMessage('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await registrationSupabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: 'http://localhost:3000/login',
          data: {
            full_name: fullName,
            role: 'shopkeeper',
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage(
        'Registration successful! Please sign in using your new account.'
      );

      setTimeout(() => {
        router.push('/');
      }, 2000);

    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // RESEND CONFIRMATION EMAIL
  const handleResendEmail = async () => {
    setError('');
    setMessage('');

    if (!email.trim()) {
      setError('Please enter your registered email address first.');
      return;
    }

    setResending(true);

    try {
      const { error } = await registrationSupabase.auth.resend({
        type: 'signup',
        email: email.trim(),
        options: {
          emailRedirectTo: 'http://localhost:3000/login',
        },
      });

      if (error) {
        setError(error.message);
      } else {
        setMessage(
          'A new confirmation email has been sent! Please check your Gmail.'
        );
      }
    } catch (err) {
      setError('Unable to resend email. Please try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="signup-page">

      <header className="signup-header">
        <Link href="/" className="signup-logo">
          Pehchaan-e-Kashmir
        </Link>

        <Link href="/" className="signup-back">
          ← Back to Home
        </Link>
      </header>

      <section className="signup-intro">
        <p>JOIN OUR COMMUNITY</p>
        <h1>Become Part of Our Story</h1>
        <p>
          Help preserve Kashmir's rich handicraft heritage
          and bring authentic craftsmanship to the world.
        </p>
      </section>

      <section className="signup-layout">

        <div className="signup-photo">
          <div>
            <h2>Preserving Tradition.</h2>
            <h2>Empowering Artisans.</h2>
            <p>
              Every craft has a story. Let's make yours
              visible to the world.
            </p>
          </div>
        </div>

        <div className="signup-card">
          <h2>Create Your Account</h2>

          <form className="signup-form" onSubmit={handleRegister}>

            <div className="signup-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="signup-error">{error}</p>
            )}

            {message && (
              <p className="signup-message">{message}</p>
            )}

            <button
              type="submit"
              className="signup-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

            <button
              type="button"
              className="signup-button"
              onClick={handleResendEmail}
              disabled={resending}
            >
              {resending
                ? 'Sending Email...'
                : 'Resend Confirmation Email'}
            </button>

          </form>

          <div className="signup-login">
            Already have an account?{' '}
            <Link href="/login">Sign In</Link>
          </div>
        </div>

      </section>

      <footer className="signup-footer">
        Pehchaan-e-Kashmir — Recognize the Real. Trust the Original.
      </footer>

    </main>
  );
}
