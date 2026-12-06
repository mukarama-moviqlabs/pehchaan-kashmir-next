
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import './admin.css';

export default function AdminDashboard() {
  const router = useRouter();

  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [processingId, setProcessingId] = useState(null);

  // VERIFY ADMIN ACCESS BEFORE LOADING DASHBOARD DATA
  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      // Check whether someone is logged in
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (!active) return;

      if (userError || !userData?.user) {
        router.replace('/admin/login');
        return;
      }

      // Check the user's actual role in the database
      const { data: profile, error: profileError } =
        await supabase
          .from('profiles')
          .select('role')
          .eq('id', userData.user.id)
          .single();

      if (!active) return;

      // Reject anyone who is not an administrator
      if (profileError || profile?.role !== 'admin') {
        await supabase.auth.signOut();

        if (active) {
          router.replace('/admin/login?error=unauthorized');
        }

        return;
      }

      // Only verified administrators reach this point
      if (active) {
        setCheckingAccess(false);
        fetchShopkeepers();
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [router]);

  async function fetchShopkeepers() {
    setLoading(true);

    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, role, approval_status, created_at')
      .eq('role', 'shopkeeper')
      .order('created_at', { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setProfiles(data || []);
    }

    setLoading(false);
  }

  async function reviewShopkeeper(userId, status) {
    const action = status === 'approved' ? 'approve' : 'reject';

    if (!window.confirm(`Are you sure you want to ${action} this shopkeeper?`)) {
      return;
    }

    setProcessingId(userId);
    setMessage('');

    try {
      // Check the currently logged-in Supabase user
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      console.log('Logged-in user:', userData?.user?.id);
      console.log('Session error:', userError);

      if (userError || !userData?.user) {
        setMessage('No valid Supabase login session found.');
        return;
      }

      // Call the existing database approval function
      const { data, error } = await supabase.rpc('review_shopkeeper', {
        target_user_id: userId,
        new_status: status,
      });

      console.log('Approval response:', data);
      console.log('Approval error:', error);

      if (error) {
        setMessage(`Approval failed: ${error.message}`);
        return;
      }

      // Refresh the shopkeeper list
      await fetchShopkeepers();

      setMessage(`Shopkeeper ${status} successfully.`);

    } catch (error) {
      console.error('Unexpected approval error:', error);
      setMessage(error.message || 'Something went wrong.');

    } finally {
      setProcessingId(null);
    }
  }

  const pendingCount = profiles.filter(
    (p) => p.approval_status === 'pending'
  ).length;

  const approvedCount = profiles.filter(
    (p) => p.approval_status === 'approved'
  ).length;

  const rejectedCount = profiles.filter(
    (p) => p.approval_status === 'rejected'
  ).length;

  const filteredProfiles = profiles.filter((profile) => {
    const matchesFilter =
      filter === 'all' || profile.approval_status === filter;

    const matchesSearch = (profile.full_name || '')
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Do not display dashboard while checking access
  if (checkingAccess) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#31583e',
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
      }}>
        Verifying administrator access...
      </div>
    );
  }

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <h2>Pehchaan-e-Kashmir</h2>
          <span>RECOGNIZE THE REAL</span>
        </div>

        <div className="sidebar-divider"></div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="admin-nav">
          <a href="#overview" className="nav-item active">
            <span>◈</span> Overview
          </a>

          <a href="#requests" className="nav-item">
            <span>♧</span> Shopkeeper Requests
          </a>

          <a href="#requests" className="nav-item">
            <span>◇</span> Shops
          </a>

          <a href="#requests" className="nav-item">
            <span>▧</span> Products
          </a>

          <a href="#requests" className="nav-item">
            <span>✧</span> Artisans
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-divider"></div>
          <p>Preserving Kashmir's Heritage</p>
          <a href="/" className="back-home">← Back to Website</a>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <span className="topbar-label">ADMINISTRATION</span>
            <p>Management Portal</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Admin Account</span>
            </div>
          </div>
        </header>

        {/* OVERVIEW */}
        <section className="admin-content" id="overview">

          <div className="admin-welcome">
            <div>
              <span className="welcome-label">WELCOME BACK</span>
              <h1>Admin Dashboard</h1>
              <p>
                Manage registrations and help preserve the authenticity
                of Kashmiri craftsmanship.
              </p>
            </div>

            <div className="welcome-decoration">✧</div>
          </div>

          {/* STATISTICS */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">♧</div>
              <p>Total Shopkeepers</p>
              <h2>{profiles.length}</h2>
              <span>Registered accounts</span>
            </div>

            <div className="stat-card pending-stat">
              <div className="stat-icon">◷</div>
              <p>Pending Requests</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting review</span>
            </div>

            <div className="stat-card approved-stat">
              <div className="stat-icon">✓</div>
              <p>Approved</p>
              <h2>{approvedCount}</h2>
              <span>Active shopkeeper approvals</span>
            </div>

            <div className="stat-card rejected-stat">
              <div className="stat-icon">×</div>
              <p>Rejected</p>
              <h2>{rejectedCount}</h2>
              <span>Rejected applications</span>
            </div>

          </section>

          {/* REQUESTS */}
          <section className="requests-section" id="requests">

            <div className="requests-heading">
              <div>
                <span className="section-eyebrow">ACCOUNT MANAGEMENT</span>
                <h2>Shopkeeper Requests</h2>
                <p>Review and manage shopkeeper registrations.</p>
              </div>

              <button
                className="refresh-button"
                onClick={fetchShopkeepers}
                disabled={loading}
              >
                ↻ Refresh
              </button>
            </div>

            {message && (
              <div className="admin-message" role="status">
                {message}
              </div>
            )}

            {/* SEARCH AND FILTERS */}
            <div className="request-toolbar">

              <input
                type="text"
                placeholder="Search shopkeepers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />

              <div className="filter-buttons">
                {['all', 'pending', 'approved', 'rejected'].map((status) => (
                  <button
                    key={status}
                    className={`filter-button ${filter === status ? 'selected' : ''}`}
                    onClick={() => setFilter(status)}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

            </div>

            {/* REQUEST TABLE */}
            <div className="table-container">

              {loading ? (
                <div className="table-empty">
                  Loading shopkeeper requests...
                </div>
              ) : filteredProfiles.length === 0 ? (
                <div className="table-empty">
                  No shopkeeper requests found.
                </div>
              ) : (

                <table className="requests-table">

                  <thead>
                    <tr>
                      <th>SHOPKEEPER</th>
                      <th>ROLE</th>
                      <th>REGISTERED ON</th>
                      <th>STATUS</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProfiles.map((profile) => (

                      <tr key={profile.id}>

                        <td>
                          <div className="shopkeeper-info">
                            <div className="shopkeeper-avatar">
                              {(profile.full_name || 'S')
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <strong>
                              {profile.full_name || 'Unnamed Shopkeeper'}
                            </strong>
                          </div>
                        </td>

                        <td>
                          <span className="role-text">Shopkeeper</span>
                        </td>

                        <td>
                          {new Date(profile.created_at).toLocaleDateString(
                            'en-IN',
                            {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            }
                          )}
                        </td>

                        <td>
                          <span className={`status-badge ${profile.approval_status}`}>
                            <span className="status-dot"></span>
                            {profile.approval_status}
                          </span>
                        </td>

                        <td>
                          {profile.approval_status === 'pending' ? (

                            <div className="action-buttons">

                              <button
                                className="approve-button"
                                onClick={() =>
                                  reviewShopkeeper(profile.id, 'approved')
                                }
                                disabled={processingId !== null}
                              >
                                {processingId === profile.id
                                  ? 'Please wait...'
                                  : 'Approve'}
                              </button>

                              <button
                                className="reject-button"
                                onClick={() =>
                                  reviewShopkeeper(profile.id, 'rejected')
                                }
                                disabled={processingId !== null}
                              >
                                Reject
                              </button>

                            </div>

                          ) : (
                            <span className="completed-text">Reviewed</span>
                          )}
                        </td>

                      </tr>

                    ))}
                  </tbody>

                </table>

              )}

            </div>

          </section>

          <footer className="admin-footer">
            Pehchaan-e-Kashmir · Recognize the Real. Trust the Original.
          </footer>

        </section>

      </main>

    </div>
  );
}
