
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import './shopkeeper.css';
import Link from 'next/link';

export default function ShopkeeperDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [shop, setShop] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      // Check login
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (!active) return;

      if (userError || !userData?.user) {
        router.replace('/login');
        return;
      }

      // Fetch the user's profile
      const { data: profileData, error: profileError } =
        await supabase
          .from('profiles')
          .select('full_name, role, approval_status')
          .eq('id', userData.user.id)
          .single();

      if (!active) return;

      if (profileError || !profileData) {
        setError('Could not load your account details.');
        setLoading(false);
        return;
      }

      // Only shopkeepers can access this dashboard
      if (profileData.role !== 'shopkeeper') {
        router.replace('/');
        return;
      }

      setProfile(profileData);

      // Pending or rejected accounts cannot manage shops
      if (profileData.approval_status !== 'approved') {
        setLoading(false);
        return;
      }

      // Fetch this shopkeeper's own shop
      const { data: shopData, error: shopError } =
        await supabase
          .from('shops')
          .select('id, shop_name, description, address, city, phone, is_active')
          .eq('owner_id', userData.user.id)
          .maybeSingle();

      if (!active) return;

      if (shopError) {
        setError('Could not load your shop details.');
      } else {
        setShop(shopData);
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace('/login');
  }

  if (loading) {
    return (
      <div className="shopkeeper-loading">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <main className="shopkeeper-dashboard">

      <header className="shopkeeper-header">
        <Link href="/" className="shopkeeper-logo">
          Pehchaan-e-Kashmir
        </Link>

        <button onClick={handleLogout} className="shopkeeper-logout">
          Sign Out
        </button>
      </header>

      <section className="shopkeeper-content">

        <div className="shopkeeper-welcome">
          <span>SHOPKEEPER PORTAL</span>
          <h1>Welcome, {profile?.full_name || 'Shopkeeper'}!</h1>
          <p>
            Your space to manage your shop and showcase Kashmir's
            beautiful handicrafts.
          </p>
        </div>

        {error && (
          <div className="shopkeeper-error">
            {error}
          </div>
        )}

        {profile?.approval_status === 'pending' && (
          <div className="shopkeeper-status pending">
            <span>APPLICATION STATUS</span>
            <h2>Your account is awaiting approval.</h2>
            <p>
              Thank you for registering. Our administrator will review
              your application. You can manage your shop once it is approved.
            </p>
          </div>
        )}

        {profile?.approval_status === 'rejected' && (
          <div className="shopkeeper-status rejected">
            <span>APPLICATION STATUS</span>
            <h2>Your application was not approved.</h2>
            <p>
              Please contact the Pehchaan-e-Kashmir administration
              for more information.
            </p>
          </div>
        )}

        {profile?.approval_status === 'approved' && (
          <>
            <div className="shopkeeper-approved">
              <span>✓</span>
              Your shopkeeper account is approved.
            </div>

            <section className="shopkeeper-section">
              <span className="shopkeeper-eyebrow">MY BUSINESS</span>
              <h2>My Shop</h2>

              {shop ? (
                <div className="my-shop-card">
                  <h3>{shop.shop_name}</h3>
                  <p>{shop.description || 'No description added yet.'}</p>
                  <p><strong>Address:</strong> {shop.address}</p>
                  <p><strong>City:</strong> {shop.city}</p>
                  <p><strong>Phone:</strong> {shop.phone}</p>
                  <p>
                    <strong>Status:</strong>{' '}
                    {shop.is_active ? 'Active' : 'Inactive'}
                  </p>
                </div>
              ) : (
                <div className="shopkeeper-empty">
                  <h3>You haven't added your shop yet.</h3>
                  <p>
                    Your next step is to register your shop on
                    Pehchaan-e-Kashmir.
                  </p>
                  <span>Shop setup will be available here soon.</span>
                </div>
              )}
            </section>
          </>
        )}

      </section>

      <footer className="shopkeeper-footer">
        Pehchaan-e-Kashmir · Recognize the Real. Trust the Original.
      </footer>

    </main>
  );
}
