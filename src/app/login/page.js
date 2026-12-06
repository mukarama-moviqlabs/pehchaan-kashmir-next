
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import './login.css';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      // Get the logged-in user's role and approval status.
      const { data: profile, error: profileError } =
        await supabase
          .from('profiles')
          .select('role, approval_status')
          .eq('id', data.user.id)
          .single();

      if (profileError || !profile) {
        await supabase.auth.signOut();
        setError('Could not verify your account. Please try again.');
        return;
      }

      // Redirect according to the user's role.
      if (profile.role === 'admin') {
        router.replace('/admin');
      } else if (profile.role === 'shopkeeper') {
        router.replace('/shopkeeper');
      } else {
        router.replace('/');
      }

    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <header className="login-header">
        <Link href="/" className="login-logo">
          Pehchaan-e-Kashmir
        </Link>

        <Link href="/" className="login-back">
          ← Back to Home
        </Link>
      </header>

      <section className="login-layout">
        <div className="login-photo">
          <div className="login-photo-caption">
            <p>OUR HERITAGE, OUR IDENTITY</p>
            <h1>Every Craft Has a Story.</h1>
            <p>
              Discover and celebrate the artistry
              behind Kashmir's timeless handicrafts.
            </p>
          </div>
        </div>

        <div className="login-card">
          <span className="login-label">WELCOME BACK</span>
          <h2>Sign In</h2>

          <p className="login-subtitle">
            Access your Pehchaan-e-Kashmir account.
          </p>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="login-field">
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

            <div className="login-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="login-register">
            Don't have an account?{' '}
            <Link href="/register">Create Account</Link>
          </div>
        </div>
      </section>

      <footer className="login-footer">
        Pehchaan-e-Kashmir — Recognize the Real. Trust the Original.
      </footer>
    </main>
  );
}
