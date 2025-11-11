// Admin Dashboard Page
// Full admin interface for managing the resort system

import { showToast } from '../components/toast.js';
import { auth } from '../lib/firebaseClient.js';
import { getDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebaseClient.js';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../lib/firebaseClient.js';

// Only initialize functions if available
let getOccupancyReportFn = null;
let getRevenueReportFn = null;

if (functions && !functions._error) {
  try {
    getOccupancyReportFn = httpsCallable(functions, 'getOccupancyReport');
    getRevenueReportFn = httpsCallable(functions, 'getRevenueReport');
  } catch (error) {
    console.warn('Failed to initialize admin report functions:', error);
  }
}

export async function AdminPage() {
  // Check authentication - redirect to login if not authenticated
  const user = auth.currentUser;
  if (!user) {
    showToast('Please log in to access admin panel', 'error');
    // Store the admin page as return URL for after login
    sessionStorage.setItem('adminReturnUrl', '#/admin');
    location.hash = '#/auth?return=' + encodeURIComponent('#/admin');
    return '';
  }
  
  // Check if user is admin - fetch fresh data from Firestore
  try {
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (!userDoc.exists()) {
      showToast('User profile not found. Please contact support.', 'error');
      location.hash = '#/packages';
      return '';
    }
    
    const userData = userDoc.data();
    const isAdmin = (userData?.userType === 'admin') || (userData?.role === 'admin');
    
    if (!isAdmin) {
      showToast('Access denied. Admin privileges required.', 'error');
      location.hash = '#/packages';
      return '';
    }
  } catch (error) {
    console.error('Error checking admin status:', error);
    showToast('Error verifying admin access. Please try again.', 'error');
    location.hash = '#/packages';
    return '';
  }
  
  // Fetch system stats
  let stats = {
    totalBookings: 0,
    totalRevenue: 0,
    activeUsers: 0,
    availableRooms: 0,
    pendingBookings: 0,
    occupancyRate: 0
  };
  
  try {
    // Get stats from Firestore
    const { collection, getDocs, query, where } = await import('firebase/firestore');
    
    // Total bookings
    const bookingsSnapshot = await getDocs(collection(db, 'bookings'));
    stats.totalBookings = bookingsSnapshot.size;
    
    // Pending bookings
    const pendingQuery = query(collection(db, 'bookings'), where('status', '==', 'pending'));
    const pendingSnapshot = await getDocs(pendingQuery);
    stats.pendingBookings = pendingSnapshot.size;
    
    // Active users
    const usersSnapshot = await getDocs(collection(db, 'users'));
    stats.activeUsers = usersSnapshot.size;
    
    // Available rooms
    const roomsQuery = query(collection(db, 'rooms'), where('available', '==', true));
    const roomsSnapshot = await getDocs(roomsQuery);
    stats.availableRooms = roomsSnapshot.size;
    
    // Calculate revenue from bookings
    bookingsSnapshot.forEach(doc => {
      const data = doc.data();
      if (data.status === 'confirmed' && data.totalAmount) {
        stats.totalRevenue += data.totalAmount;
      }
    });
    
    // Get occupancy rate (last 30 days)
    try {
      if (getOccupancyReportFn) {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        
        const occupancyResult = await getOccupancyReportFn({ 
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        });
        // Handle both response formats: data.data or data
        const reportData = occupancyResult.data?.data || occupancyResult.data;
        if (reportData?.occupancyRate) {
          stats.occupancyRate = Math.round(parseFloat(reportData.occupancyRate));
        }
      }
    } catch (error) {
      console.warn('Could not fetch occupancy rate:', error);
      // Set default occupancy rate if function fails
      stats.occupancyRate = 0;
    }
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    showToast('Failed to load some statistics', 'error');
  }
  
  // Navigation handlers with ARIA support
  window.adminNavigateTo = async (section) => {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(s => {
      s.style.display = 'none';
      s.setAttribute('aria-hidden', 'true');
    });
    
    const targetSection = document.getElementById(`admin-${section}`);
    if (targetSection) {
      targetSection.style.display = 'block';
      targetSection.setAttribute('aria-hidden', 'false');
    }
    
    // Update active nav with ARIA
    document.querySelectorAll('.admin-nav-item').forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    const activeNav = document.querySelector(`[data-section="${section}"]`);
    if (activeNav) {
      activeNav.classList.add('active');
      activeNav.setAttribute('aria-selected', 'true');
    }
    
    // Load section content dynamically
    if (section === 'bookings' && !window.adminBookingsInitialized) {
      try {
        const { AdminBookingsManager } = await import('../components/adminBookingsManager.js');
        const content = document.getElementById('admin-bookings-content');
        if (content) {
          content.innerHTML = await AdminBookingsManager();
          window.adminBookingsInitialized = true;
        }
      } catch (error) {
        console.error('Error loading bookings manager:', error);
        showToast('Failed to load bookings', 'error');
      }
    }
    
    if (section === 'rooms' && !window.adminRoomsInitialized) {
      try {
        const { AdminRoomsManager } = await import('../components/adminRoomsManager.js');
        const content = document.getElementById('admin-rooms-content');
        if (content) {
          content.innerHTML = await AdminRoomsManager();
          window.adminRoomsInitialized = true;
        }
      } catch (error) {
        console.error('Error loading rooms manager:', error);
        showToast('Failed to load rooms', 'error');
      }
    }
    
    if (section === 'users' && !window.adminUsersInitialized) {
      try {
        const { AdminUsersManager } = await import('../components/adminUsersManager.js');
        const content = document.getElementById('admin-users-content');
        if (content) {
          content.innerHTML = await AdminUsersManager();
          window.adminUsersInitialized = true;
        }
      } catch (error) {
        console.error('Error loading users manager:', error);
        showToast('Failed to load users', 'error');
      }
    }
    
    if (section === 'reports' && !window.adminReportsInitialized) {
      try {
        const { AdminReports } = await import('../components/adminReports.js');
        const content = document.getElementById('admin-reports-content');
        if (content) {
          content.innerHTML = await AdminReports();
          window.adminReportsInitialized = true;
        }
      } catch (error) {
        console.error('Error loading reports:', error);
        showToast('Failed to load reports', 'error');
      }
    }
  };
  
  return `
    <div class="admin-header-spacer"></div>
    <section class="admin-container">
      <div class="admin-header">
        <h1>Admin Dashboard</h1>
        <p class="admin-subtitle">Manage your resort system</p>
      </div>
      
      <!-- Stats Overview -->
      <div class="admin-stats-grid">
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${stats.totalBookings}</div>
            <div class="stat-label">Total Bookings</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">₱${stats.totalRevenue.toLocaleString()}</div>
            <div class="stat-label">Total Revenue</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${stats.activeUsers}</div>
            <div class="stat-label">Active Users</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
              <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${stats.availableRooms}</div>
            <div class="stat-label">Available Rooms</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${stats.pendingBookings}</div>
            <div class="stat-label">Pending Bookings</div>
          </div>
        </div>
        
        <div class="admin-stat-card">
          <div class="stat-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="20" x2="18" y2="10"></line>
              <line x1="12" y1="20" x2="12" y2="4"></line>
              <line x1="6" y1="20" x2="6" y2="14"></line>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">${stats.occupancyRate}%</div>
            <div class="stat-label">Occupancy Rate</div>
          </div>
        </div>
      </div>
      
      <!-- Admin Navigation -->
      <div class="admin-nav" role="tablist" aria-label="Admin navigation">
        <button class="admin-nav-item active" data-section="overview" onclick="adminNavigateTo('overview')" role="tab" aria-selected="true" aria-controls="admin-overview" id="admin-overview-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          Overview
        </button>
        <button class="admin-nav-item" data-section="bookings" onclick="adminNavigateTo('bookings')" role="tab" aria-selected="false" aria-controls="admin-bookings" id="admin-bookings-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          Bookings
        </button>
        <button class="admin-nav-item" data-section="rooms" onclick="adminNavigateTo('rooms')" role="tab" aria-selected="false" aria-controls="admin-rooms" id="admin-rooms-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          Rooms
        </button>
        <button class="admin-nav-item" data-section="users" onclick="adminNavigateTo('users')" role="tab" aria-selected="false" aria-controls="admin-users" id="admin-users-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          Users
        </button>
        <button class="admin-nav-item" data-section="reports" onclick="adminNavigateTo('reports')" role="tab" aria-selected="false" aria-controls="admin-reports" id="admin-reports-tab">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          Reports
        </button>
      </div>
      
      <!-- Admin Sections -->
      <div id="admin-overview" class="admin-section" style="display: block;" role="tabpanel" aria-labelledby="admin-overview-tab" aria-hidden="false">
        <div class="admin-section-header">
          <div>
            <h2>System Overview</h2>
            <p>Welcome back! Here's what's happening at Kina Resort today.</p>
          </div>
        </div>
        
        <div class="admin-content">
          <!-- Quick Stats Grid -->
          <div class="overview-stats-grid">
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(220, 38, 38, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #ef4444;">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${stats.pendingBookings}</div>
                <div class="overview-stat-label">Pending Bookings</div>
                <div class="overview-stat-change">Requires attention</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #10b981;">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${stats.availableRooms}</div>
                <div class="overview-stat-label">Available Rooms</div>
                <div class="overview-stat-change">Ready for booking</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(2, 132, 199, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #0ea5e9;">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">${stats.activeUsers}</div>
                <div class="overview-stat-label">Active Users</div>
                <div class="overview-stat-change">Registered accounts</div>
              </div>
            </div>
            
            <div class="overview-stat-card">
              <div class="overview-stat-icon" style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #f59e0b;">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <div class="overview-stat-content">
                <div class="overview-stat-value">₱${stats.totalRevenue.toLocaleString()}</div>
                <div class="overview-stat-label">Total Revenue</div>
                <div class="overview-stat-change">All time</div>
              </div>
            </div>
          </div>
          
          <!-- Recent Activity & Quick Actions -->
          <div class="overview-content-grid">
            <!-- Quick Actions -->
            <div class="overview-card">
              <div class="overview-card-header">
                <h3>Quick Actions</h3>
                <p>Common administrative tasks</p>
              </div>
              <div class="overview-card-body">
                <div class="quick-actions-grid">
                  <button class="quick-action-btn" onclick="adminNavigateTo('bookings')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>View Bookings</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('rooms')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                    <span>Manage Rooms</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('users')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>Manage Users</span>
                  </button>
                  <button class="quick-action-btn" onclick="adminNavigateTo('reports')">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="20" x2="18" y2="10"></line>
                      <line x1="12" y1="20" x2="12" y2="4"></line>
                      <line x1="6" y1="20" x2="6" y2="14"></line>
                    </svg>
                    <span>View Reports</span>
                  </button>
                </div>
              </div>
            </div>
            
            <!-- System Status -->
            <div class="overview-card">
              <div class="overview-card-header">
                <h3>System Status</h3>
                <p>Current system health</p>
              </div>
              <div class="overview-card-body">
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Database</div>
                    <div class="status-value">Connected</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Authentication</div>
                    <div class="status-value">Active</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator status-online"></div>
                  <div class="status-content">
                    <div class="status-label">Storage</div>
                    <div class="status-value">Operational</div>
                  </div>
                </div>
                <div class="status-item">
                  <div class="status-indicator" style="background: ${stats.occupancyRate > 80 ? '#ef4444' : stats.occupancyRate > 60 ? '#f59e0b' : '#10b981'};"></div>
                  <div class="status-content">
                    <div class="status-label">Occupancy Rate</div>
                    <div class="status-value">${stats.occupancyRate.toFixed(1)}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Summary Info -->
          <div class="overview-summary">
            <div class="overview-summary-card">
              <h4>Total Bookings</h4>
              <div class="overview-summary-value">${stats.totalBookings}</div>
              <p>All time bookings</p>
            </div>
            <div class="overview-summary-card">
              <h4>Occupancy Rate</h4>
              <div class="overview-summary-value">${stats.occupancyRate.toFixed(1)}%</div>
              <p>Last 30 days</p>
            </div>
            <div class="overview-summary-card">
              <h4>Revenue</h4>
              <div class="overview-summary-value">₱${(stats.totalRevenue / 1000).toFixed(0)}K</div>
              <p>Total confirmed</p>
            </div>
          </div>
        </div>
      </div>
      
      <div id="admin-bookings" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-bookings-tab" aria-hidden="true">
        <div id="admin-bookings-content"></div>
      </div>
      
      <div id="admin-rooms" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-rooms-tab" aria-hidden="true">
        <div id="admin-rooms-content"></div>
      </div>
      
      <div id="admin-users" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-users-tab" aria-hidden="true">
        <div id="admin-users-content"></div>
      </div>
      
      <div id="admin-reports" class="admin-section" style="display: none;" role="tabpanel" aria-labelledby="admin-reports-tab" aria-hidden="true">
        <div id="admin-reports-content"></div>
      </div>
    </section>
  `;
}

