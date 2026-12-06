
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import '../../login/login.css';

// Temporary client: testing a shopkeeper login won't replace
// an existing administrator session.
const adminAuthClient = createClient(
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

export default function AdminLoginPage() {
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
      // Sign in using the temporary client
      const { data, error: loginError } =
        await adminAuthClient.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) {
        setError('Invalid email or password.');
        return;
      }

      if (!data.session) {
        setError('Unable to create a login session. Please try again.');
        return;
      }

      // Verify the actual administrator role
      const { data: profile, error: profileError } =
        await adminAuthClient
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();

      if (profileError || profile?.role !== 'admin') {
        await adminAuthClient.auth.signOut();

        setError(
          'Access denied. Only administrators can enter this portal.'
        );
        return;
      }

      // Save the session in the main app only after admin verification
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });

      if (sessionError) {
        setError('Unable to complete login. Please try again.');
        return;
      }

      router.replace('/admin');

    } catch (err) {
      console.error('Admin login error:', err);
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
            <p>ADMINISTRATION PORTAL</p>
            <h1>Preserving Our Heritage.</h1>
            <p>
              Manage registrations and help protect the stories
              behind Kashmir's timeless handicrafts.
            </p>
          </div>
        </div>

        <div className="login-card">

          <span className="login-label">ADMINISTRATOR ACCESS</span>

          <h2>Admin Sign In</h2>

          <p className="login-subtitle">
            Sign in using your authorized administrator account.
          </p>

          <form className="login-form" onSubmit={handleLogin}>

            <div className="login-field">
              <label htmlFor="admin-email">Email Address</label>

              <input
                id="admin-email"
                type="email"
                placeholder="Enter administrator email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="admin-password">Password</label>

              <input
                id="admin-password"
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
              {loading ? 'Verifying...' : 'Sign In as Administrator'}
            </button>

          </form>

        </div>

      </section>

      <footer className="login-footer">
        Pehchaan-e-Kashmir — Recognize the Real. Trust the Original.
      </footer>

    </main>
  );
}
