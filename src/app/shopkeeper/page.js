
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import './shopkeeper.css';

const navigation = [
  { id: 'overview', icon: '▦', label: 'Overview' },
  { id: 'shop', icon: '⌂', label: 'My Shop' },
  { id: 'products', icon: '◇', label: 'My Products' },
  { id: 'artisans', icon: '♧', label: 'Artisans' },
  { id: 'approvals', icon: '✓', label: 'Product Approvals' },
  { id: 'passports', icon: '▤', label: 'Digital Passports' },
];

const emptyShop = {
  shop_name: '',
  description: '',
  address: '',
  city: '',
  phone: '',
};

export default function ShopkeeperDashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [shop, setShop] = useState(null);
  const [section, setSection] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);

  const [products, setProducts] = useState([]);
  const [artisans, setArtisans] = useState([]);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [editingShop, setEditingShop] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyShop);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (!active) return;

      if (userError || !userData?.user) {
        router.replace('/login');
        return;
      }

      const userId = userData.user.id;

      const { data: profileData, error: profileError } =
        await supabase
          .from('profiles')
          .select('full_name, role, approval_status')
          .eq('id', userId)
          .single();

      if (!active) return;

      if (profileError || !profileData) {
        setError('Could not load your account details.');
        setLoading(false);
        return;
      }

      if (profileData.role !== 'shopkeeper') {
        router.replace('/');
        return;
      }

      setProfile(profileData);

      if (profileData.approval_status !== 'approved') {
        setLoading(false);
        return;
      }

      const { data: shopData, error: shopError } =
        await supabase
          .from('shops')
          .select('id, shop_name, description, address, city, phone, is_active')
          .eq('owner_id', userId)
          .maybeSingle();

      if (!active) return;

      if (shopError) {
        setError('Could not load your shop details.');
      } else {
        setShop(shopData);

        if (shopData) {
          setForm({
            shop_name: shopData.shop_name || '',
            description: shopData.description || '',
            address: shopData.address || '',
            city: shopData.city || '',
            phone: shopData.phone || '',
          });

          const [
            { data: productData, error: productError },
            { data: artisanData, error: artisanError },
          ] = await Promise.all([
            supabase
              .from('products')
              .select('id, product_name, category, price, status, image_url, created_at')
              .eq('shop_id', shopData.id)
              .order('created_at', { ascending: false }),

            supabase
              .from('artisans')
              .select('id, full_name, photo_url, craft_specialization, village, district, experience_years')
              .eq('shop_id', shopData.id)
              .order('created_at', { ascending: false }),
          ]);

          if (!active) return;

          if (productError) {
            setError('Could not load your products: ' + productError.message);
          } else {
            setProducts(productData || []);
          }

          if (artisanError) {
            setError('Could not load your artisans: ' + artisanError.message);
          } else {
            setArtisans(artisanData || []);
          }
        }
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [router]);

  const approvedProducts = products.filter(
    (product) => product.status === 'approved'
  );

  const pendingProducts = products.filter(
    (product) => product.status === 'pending'
  );

  const rejectedProducts = products.filter(
    (product) => product.status === 'rejected'
  );

  function changeSection(id) {
    setSection(id);
    setMobileMenu(false);
    setError('');
    setMessage('');
  }

  function handleInputChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function startShopEditing() {
    setError('');
    setMessage('');

    setForm({
      shop_name: shop?.shop_name || '',
      description: shop?.description || '',
      address: shop?.address || '',
      city: shop?.city || '',
      phone: shop?.phone || '',
    });

    setEditingShop(true);
  }

  async function handleSaveShop(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    if (
      !form.shop_name.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.phone.trim()
    ) {
      setError('Please complete all required shop details.');
      return;
    }

    setSaving(true);

    const { data: userData, error: userError } =
      await supabase.auth.getUser();

    if (userError || !userData?.user) {
      setError('Your session has expired. Please sign in again.');
      setSaving(false);
      return;
    }

    const details = {
      shop_name: form.shop_name.trim(),
      description: form.description.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      phone: form.phone.trim(),
    };

    let result;

    if (shop) {
      result = await supabase
        .from('shops')
        .update(details)
        .eq('id', shop.id)
        .eq('owner_id', userData.user.id)
        .select('id, shop_name, description, address, city, phone, is_active')
        .single();
    } else {
      result = await supabase
        .from('shops')
        .insert({
          ...details,
          owner_id: userData.user.id,
        })
        .select('id, shop_name, description, address, city, phone, is_active')
        .single();
    }

    setSaving(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    setShop(result.data);
    setEditingShop(false);
    setMessage(
      shop
        ? 'Your shop profile has been updated.'
        : 'Your shop profile has been created.'
    );
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace('/login');
  }

  if (loading) {
    return <div className="shopkeeper-loading">Loading your workspace...</div>;
  }

  if (!profile) {
    return (
      <main className="shopkeeper-dashboard">
        <div className="shopkeeper-content">
          <div className="shopkeeper-error">
            {error || 'Unable to load your dashboard.'}
          </div>
        </div>
      </main>
    );
  }

  if (profile.approval_status !== 'approved') {
    return (
      <main className="shopkeeper-dashboard">
        <header className="shopkeeper-header">
          <Link href="/" className="shopkeeper-logo">Pehchaan-e-Kashmir</Link>
          <button onClick={handleLogout} className="shopkeeper-logout">
            Sign Out
          </button>
        </header>

        <section className="shopkeeper-content">
          <div className="shopkeeper-welcome">
            <span>SHOPKEEPER PORTAL</span>
            <h1>Welcome, {profile.full_name || 'Shopkeeper'}!</h1>
          </div>

          <div className={`shopkeeper-status ${profile.approval_status}`}>
            <span>APPLICATION STATUS</span>
            <h2>
              {profile.approval_status === 'pending'
                ? 'Your account is awaiting approval.'
                : 'Your application was not approved.'}
            </h2>
            <p>
              {profile.approval_status === 'pending'
                ? 'Your account will have access to shop management once approved.'
                : 'Please contact the Pehchaan-e-Kashmir administration for more information.'}
            </p>
          </div>
        </section>
      </main>
    );
  }

  function renderOverview() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">YOUR BUSINESS AT A GLANCE</span>
            <h1>Dashboard Overview</h1>
            <p>Here's what's happening with your handicraft business.</p>
          </div>
          <span className="approval-pill">✓ Account Approved</span>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <span className="stat-icon">◇</span>
            <p>Total Products</p>
            <h2>{products.length}</h2>
            <small>Products in your shop</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">✓</span>
            <p>Approved Products</p>
            <h2>{approvedProducts.length}</h2>
            <small>Ready to be showcased</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">◷</span>
            <p>Pending Review</p>
            <h2>{pendingProducts.length}</h2>
            <small>Awaiting admin approval</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">♧</span>
            <p>Artisans</p>
            <h2>{artisans.length}</h2>
            <small>People behind your crafts</small>
          </div>
        </div>

        <div className="dashboard-two-column">
          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <span className="shopkeeper-eyebrow">YOUR BUSINESS</span>
                <h2>Shop Profile</h2>
              </div>
              <button onClick={() => changeSection('shop')} className="text-action">
                View Details →
              </button>
            </div>

            {shop ? (
              <>
                <h3>{shop.shop_name}</h3>
                <p>{shop.description || 'Add a description to tell visitors about your shop.'}</p>
                <div className="shop-summary-line">⌖ {shop.address}, {shop.city}</div>
                <div className="shop-summary-line">☎ {shop.phone}</div>
              </>
            ) : (
              <div className="inline-empty">
                <p>Your business profile hasn't been set up yet.</p>
                <button onClick={() => changeSection('shop')} className="shopkeeper-primary-button">
                  Set Up Shop Profile
                </button>
              </div>
            )}
          </section>

          <section className="dashboard-panel">
            <div className="panel-heading">
              <div>
                <span className="shopkeeper-eyebrow">QUICK ACCESS</span>
                <h2>Manage Your Business</h2>
              </div>
            </div>

            <button className="quick-link" onClick={() => changeSection('products')}>
              <span>◇</span><div><strong>Manage Products</strong><small>Add and update your handicrafts</small></div><b>→</b>
            </button>
            <button className="quick-link" onClick={() => changeSection('artisans')}>
              <span>♧</span><div><strong>Manage Artisans</strong><small>Showcase the people behind your craft</small></div><b>→</b>
            </button>
            <button className="quick-link" onClick={() => changeSection('approvals')}>
              <span>✓</span><div><strong>Product Approvals</strong><small>Check your product review status</small></div><b>→</b>
            </button>
          </section>
        </div>

        <section className="dashboard-panel recent-panel">
          <div className="panel-heading">
            <div>
              <span className="shopkeeper-eyebrow">LATEST UPDATES</span>
              <h2>Recent Products</h2>
            </div>
            <button onClick={() => changeSection('products')} className="text-action">
              View All →
            </button>
          </div>

          {products.length === 0 ? (
            <div className="inline-empty">
              <p>You haven't added any products yet.</p>
              <button onClick={() => changeSection('products')} className="shopkeeper-primary-button">
                Go to My Products
              </button>
            </div>
          ) : (
            <div className="recent-products">
              {products.slice(0, 4).map((product) => (
                <div className="recent-product" key={product.id}>
                  <div className="recent-product-image">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.product_name} />
                    ) : '◇'}
                  </div>
                  <div className="recent-product-info">
                    <strong>{product.product_name}</strong>
                    <small>{product.category || 'Handicraft'}</small>
                  </div>
                  <span className={`product-status ${product.status}`}>
                    {product.status || 'Unsubmitted'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    );
  }

  function renderShop() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">BUSINESS INFORMATION</span>
            <h1>My Shop</h1>
            <p>Manage your shop profile and the details visitors see.</p>
          </div>
          {shop && !editingShop && (
            <button className="shopkeeper-primary-button" onClick={startShopEditing}>
              Edit Shop Profile
            </button>
          )}
        </div>

        {editingShop ? (
          <form className="shopkeeper-form" onSubmit={handleSaveShop}>
            <h2>{shop ? 'Edit Your Shop Profile' : 'Set Up Your Shop Profile'}</h2>

            <div className="shopkeeper-form-group">
              <label htmlFor="shop_name">Shop Name *</label>
              <input id="shop_name" name="shop_name" value={form.shop_name} onChange={handleInputChange} required placeholder="Enter your shop name" />
            </div>

            <div className="shopkeeper-form-group">
              <label htmlFor="description">About Your Shop</label>
              <textarea id="description" name="description" value={form.description} onChange={handleInputChange} rows="5" placeholder="Tell customers about your shop, its history and the crafts you offer." />
            </div>

            <div className="shopkeeper-form-group">
              <label htmlFor="address">Full Address *</label>
              <input id="address" name="address" value={form.address} onChange={handleInputChange} required placeholder="Shop address" />
            </div>

            <div className="shopkeeper-form-row">
              <div className="shopkeeper-form-group">
                <label htmlFor="city">City *</label>
                <input id="city" name="city" value={form.city} onChange={handleInputChange} required placeholder="e.g. Srinagar" />
              </div>
              <div className="shopkeeper-form-group">
                <label htmlFor="phone">Contact Number *</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleInputChange} required placeholder="Phone number" />
              </div>
            </div>

            <div className="shopkeeper-form-actions">
              <button type="button" className="shopkeeper-cancel-button" onClick={() => setEditingShop(false)} disabled={saving}>Cancel</button>
              <button type="submit" className="shopkeeper-primary-button" disabled={saving}>
                {saving ? 'Saving...' : 'Save Shop Profile'}
              </button>
            </div>
          </form>
        ) : shop ? (
          <div className="dashboard-panel shop-detail-panel">
            <div className="shop-detail-top">
              <div className="shop-avatar">⌂</div>
              <div>
                <h2>{shop.shop_name}</h2>
                <span className={shop.is_active ? 'shopkeeper-shop-status' : 'inactive-pill'}>
                  {shop.is_active ? 'Active Shop' : 'Inactive Shop'}
                </span>
              </div>
            </div>
            <p>{shop.description || 'No shop description has been added yet.'}</p>
            <div className="shop-detail-grid">
              <div><small>Address</small><strong>{shop.address}</strong></div>
              <div><small>City</small><strong>{shop.city}</strong></div>
              <div><small>Contact Number</small><strong>{shop.phone}</strong></div>
            </div>
            <button className="shopkeeper-primary-button" onClick={startShopEditing}>Edit Shop Details</button>
          </div>
        ) : (
          <div className="dashboard-panel inline-empty">
            <div className="large-empty-icon">⌂</div>
            <h2>Complete Your Business Profile</h2>
            <p>Your shopkeeper account is approved. Now add your shop details so customers can discover your business.</p>
            <button className="shopkeeper-primary-button" onClick={startShopEditing}>Set Up Shop Profile</button>
          </div>
        )}
      </>
    );
  }

  function renderProducts() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">YOUR CATALOGUE</span>
            <h1>My Products</h1>
            <p>View and manage the handicrafts listed under your shop.</p>
          </div>
        </div>

        <div className="dashboard-stats compact-stats">
          <div className="stat-card"><p>Total Products</p><h2>{products.length}</h2></div>
          <div className="stat-card"><p>Approved</p><h2>{approvedProducts.length}</h2></div>
          <div className="stat-card"><p>Pending</p><h2>{pendingProducts.length}</h2></div>
          <div className="stat-card"><p>Rejected</p><h2>{rejectedProducts.length}</h2></div>
        </div>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <div><h2>Product Catalogue</h2><p>Products associated with your shop.</p></div>
          </div>

          {!shop ? (
            <div className="inline-empty"><p>Set up your shop profile before managing products.</p><button className="shopkeeper-primary-button" onClick={() => changeSection('shop')}>Go to My Shop</button></div>
          ) : products.length === 0 ? (
            <div className="inline-empty"><div className="large-empty-icon">◇</div><h3>No products added yet</h3><p>Your product catalogue will appear here once you start adding handicrafts.</p></div>
          ) : (
            <div className="data-table-wrap">
              <table className="shopkeeper-table">
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Status</th></tr></thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td><strong>{product.product_name}</strong></td>
                      <td>{product.category || '—'}</td>
                      <td>{product.price != null ? `₹${product.price}` : '—'}</td>
                      <td><span className={`product-status ${product.status}`}>{product.status || 'Unsubmitted'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>
    );
  }

  function renderArtisans() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">CRAFT & HERITAGE</span>
            <h1>Artisan Management</h1>
            <p>Introduce the skilled people behind your traditional handicrafts.</p>
          </div>
        </div>

        <section className="dashboard-panel">
          <div className="panel-heading"><div><h2>Your Artisans</h2><p>{artisans.length} artisan profile(s) associated with your shop.</p></div></div>
          {artisans.length === 0 ? (
            <div className="inline-empty">
              <div className="large-empty-icon">♧</div>
              <h3>No artisan profiles yet</h3>
              <p>Artisan profiles will appear here when you add the craftspeople associated with your shop.</p>
            </div>
          ) : (
            <div className="artisan-grid">
              {artisans.map((artisan) => (
                <div className="artisan-card" key={artisan.id}>
                  {artisan.photo_url ? <img src={artisan.photo_url} alt={artisan.full_name} /> : <div className="artisan-placeholder">♧</div>}
                  <h3>{artisan.full_name}</h3>
                  <p>{artisan.craft_specialization || 'Traditional artisan'}</p>
                  <small>{[artisan.village, artisan.district].filter(Boolean).join(', ')}</small>
                  {artisan.experience_years != null && <small>{artisan.experience_years} years of experience</small>}
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    );
  }

  function renderApprovals() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">REVIEW TRACKER</span>
            <h1>Product Approvals</h1>
            <p>Track the review status of products submitted to the administration.</p>
          </div>
        </div>

        <div className="dashboard-stats compact-stats">
          <div className="stat-card"><p>Pending Review</p><h2>{pendingProducts.length}</h2></div>
          <div className="stat-card"><p>Approved</p><h2>{approvedProducts.length}</h2></div>
          <div className="stat-card"><p>Needs Attention</p><h2>{rejectedProducts.length}</h2></div>
        </div>

        <section className="dashboard-panel">
          <div className="panel-heading"><div><h2>Review Status</h2><p>Latest status recorded for each product.</p></div></div>
          {products.length === 0 ? (
            <div className="inline-empty"><p>You don't have any products to track yet.</p></div>
          ) : (
            <div className="approval-list">
              {products.map((product) => (
                <div className="approval-row" key={product.id}>
                  <div><strong>{product.product_name}</strong><small>{product.category || 'Handicraft'}</small></div>
                  <span className={`product-status ${product.status}`}>{product.status || 'Unsubmitted'}</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    );
  }

  function renderPassports() {
    return (
      <>
        <div className="dashboard-heading">
          <div>
            <span className="shopkeeper-eyebrow">AUTHENTICITY & TRUST</span>
            <h1>Digital Passports</h1>
            <p>Keep track of products that are eligible for public digital passports.</p>
          </div>
        </div>

        <section className="dashboard-panel">
          <div className="panel-heading"><div><h2>Eligible Products</h2><p>Only approved products should be displayed to visitors.</p></div></div>
          {approvedProducts.length === 0 ? (
            <div className="inline-empty">
              <div className="large-empty-icon">▤</div>
              <h3>No approved products yet</h3>
              <p>Once your products are approved, they can be connected to their digital passports and QR codes.</p>
              <button className="shopkeeper-primary-button" onClick={() => changeSection('approvals')}>View Product Approvals</button>
            </div>
          ) : (
            <div className="approval-list">
              {approvedProducts.map((product) => (
                <div className="approval-row" key={product.id}>
                  <div><strong>{product.product_name}</strong><small>{product.category || 'Handicraft'}</small></div>
                  <span className="product-status approved">Approved</span>
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    );
  }

  const sectionTitles = {
    overview: 'Overview',
    shop: 'My Shop',
    products: 'My Products',
    artisans: 'Artisans',
    approvals: 'Product Approvals',
    passports: 'Digital Passports',
  };

  return (
    <main className="shopkeeper-dashboard">
      <aside className={`shopkeeper-sidebar ${mobileMenu ? 'mobile-open' : ''}`}>
        <Link href="/" className="sidebar-brand">
          <span className="brand-mark">P</span>
          <span>Pehchaan-e-Kashmir<small>SHOPKEEPER PORTAL</small></span>
        </Link>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {(profile.full_name || 'S').charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{profile.full_name || 'Shopkeeper'}</strong>
            <small>Verified Shopkeeper</small>
          </div>
        </div>

        <span className="sidebar-label">WORKSPACE</span>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`sidebar-nav-item ${section === item.id ? 'active' : ''}`}
              onClick={() => changeSection(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {item.id === 'approvals' && pendingProducts.length > 0 && (
                <span className="nav-count">{pendingProducts.length}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span>✦</span>
            <strong>Keep your heritage alive.</strong>
            <small>Showcase authentic Kashmiri craftsmanship.</small>
          </div>
          <button className="sidebar-signout" onClick={handleLogout}>
            <span>↪</span> Sign Out
          </button>
        </div>
      </aside>

      {mobileMenu && (
        <button className="sidebar-overlay" aria-label="Close menu" onClick={() => setMobileMenu(false)} />
      )}

      <section className="shopkeeper-main">
        <header className="dashboard-topbar">
          <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)}>☰</button>
          <div className="topbar-breadcrumb">Workspace <span>/</span> {sectionTitles[section]}</div>
          <div className="topbar-right">
            <span className="topbar-status"><i /> Account Approved</span>
            <div className="topbar-avatar">{(profile.full_name || 'S').charAt(0).toUpperCase()}</div>
          </div>
        </header>

        <div className="dashboard-content">
          {error && <div className="shopkeeper-error">{error}</div>}
          {message && <div className="shopkeeper-success">{message}</div>}

          {section === 'overview' && renderOverview()}
          {section === 'shop' && renderShop()}
          {section === 'products' && renderProducts()}
          {section === 'artisans' && renderArtisans()}
          {section === 'approvals' && renderApprovals()}
          {section === 'passports' && renderPassports()}
        </div>

        <footer className="shopkeeper-footer">
          Pehchaan-e-Kashmir · Recognize the Real. Trust the Original.
        </footer>
      </section>
    </main>
  );
}
