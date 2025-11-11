// Admin Users Management Component

import { showToast } from './toast.js';
import { collection, getDocs, query, orderBy, updateDoc, doc, deleteDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebaseClient.js';

// Helper functions
const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A';
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return 'N/A';
  }
};

const formatName = (user) => {
  const firstName = user.firstName || '';
  const lastName = user.lastName || '';
  const displayName = user.displayName || '';
  if (firstName || lastName) {
    return `${firstName} ${lastName}`.trim() || displayName || 'N/A';
  }
  return displayName || user.email?.split('@')[0] || 'N/A';
};

const getRoleColor = (role) => {
  const roleMap = {
    'admin': '#ef4444',
    'staff': '#f59e0b',
    'customer': '#10b981',
    'guest': '#6b7280'
  };
  return roleMap[role] || '#6b7280';
};

const getRoleLabel = (user) => {
  const role = user.userType || user.role || 'customer';
  // Normalize roles: only allow 'admin' or 'customer'
  return (role === 'admin') ? 'admin' : 'customer';
};

export async function AdminUsersManager() {
  let users = [];
  let loading = true;
  
  try {
    const usersSnapshot = await getDocs(
      query(collection(db, 'users'), orderBy('createdAt', 'desc'))
    );
    
    users = usersSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt
    }));
    
    loading = false;
  } catch (error) {
    console.error('Error fetching users:', error);
    showToast('Failed to load users', 'error');
    loading = false;
  }
  
  // Search and filter handlers
  window.adminSearchUsers = (searchValue) => {
    const rows = document.querySelectorAll('.admin-user-row');
    const lowerSearch = searchValue.toLowerCase();
    
    rows.forEach(row => {
      const name = row.dataset.name?.toLowerCase() || '';
      const email = row.dataset.email?.toLowerCase() || '';
      const matches = !lowerSearch || name.includes(lowerSearch) || email.includes(lowerSearch);
      row.style.display = matches ? '' : 'none';
    });
    
    updateUsersCount();
  };

  window.adminFilterUsers = (filter) => {
    const rows = document.querySelectorAll('.admin-user-row');
    const searchValue = document.getElementById('users-search-input')?.value?.toLowerCase() || '';
    
    rows.forEach(row => {
      const matchesFilter = filter === 'all' || row.dataset.role === filter;
      const name = row.dataset.name?.toLowerCase() || '';
      const email = row.dataset.email?.toLowerCase() || '';
      const matchesSearch = !searchValue || name.includes(searchValue) || email.includes(searchValue);
      
      if (matchesFilter && matchesSearch) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
    
    document.querySelectorAll('.users-filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`)?.classList.add('active');
    
    updateUsersCount();
  };

  function updateUsersCount() {
    const visible = document.querySelectorAll('.admin-user-row:not([style*="display: none"])').length;
    const total = document.querySelectorAll('.admin-user-row').length;
    const countEl = document.getElementById('users-count');
    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${total} users`;
    }
  }

  // View user details
  window.adminViewUserDetails = (userId) => {
    const user = users.find(u => u.id === userId);
    if (!user) {
      showToast('User not found', 'error');
      return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'admin-modal-overlay';
    modal.innerHTML = `
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>User Details</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <div style="display: grid; gap: 16px;">
            <div>
              <strong>Name:</strong> ${formatName(user)}
            </div>
            <div>
              <strong>Email:</strong> ${user.email || 'N/A'}
            </div>
            <div>
              <strong>Phone:</strong> ${user.phoneNumber || user.contactNumber || 'N/A'}
            </div>
            <div>
              <strong>Role:</strong> <span style="background: ${getRoleColor(getRoleLabel(user))}15; color: ${getRoleColor(getRoleLabel(user))}; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; border: 1px solid ${getRoleColor(getRoleLabel(user))}40;">${getRoleLabel(user).toUpperCase()}</span>
            </div>
            <div>
              <strong>User ID:</strong> <code style="background: var(--border); padding: 4px 8px; border-radius: 4px; font-size: 12px;">${user.id}</code>
            </div>
            <div>
              <strong>Created:</strong> ${formatDate(user.createdAt)}
            </div>
            ${user.lastLogin ? `<div><strong>Last Login:</strong> ${formatDate(user.lastLogin)}</div>` : ''}
          </div>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-primary" onclick="this.closest('.admin-modal-overlay').remove()">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  };

  // Update user role
  window.adminUpdateUserRole = async (userId, newRole) => {
    try {
      // Normalize role: only allow 'admin' or 'customer'
      const normalizedRole = (newRole === 'admin') ? 'admin' : 'customer';
      
      const { serverTimestamp } = await import('firebase/firestore');
      await updateDoc(doc(db, 'users', userId), {
        userType: normalizedRole,
        role: normalizedRole,
        updatedAt: serverTimestamp()
      });
      
      showToast('User role updated successfully', 'success');
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error updating user:', error);
      showToast('Failed to update user: ' + (error.message || 'Unknown error'), 'error');
    }
  };
  
  // Delete user
  window.adminDeleteUser = async (userId) => {
    const user = users.find(u => u.id === userId);
    const userName = formatName(user || {});
    
    if (!confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      return;
    }
    
    try {
      await deleteDoc(doc(db, 'users', userId));
      showToast('User deleted successfully', 'success');
      setTimeout(() => location.reload(), 1000);
    } catch (error) {
      console.error('Error deleting user:', error);
      showToast('Failed to delete user: ' + (error.message || 'Unknown error'), 'error');
    }
  };

  // Show add user modal
  window.adminShowAddUserModal = () => {
    const modal = document.createElement('div');
    modal.className = 'admin-modal-overlay';
    modal.innerHTML = `
      <div class="admin-modal" style="max-width: 600px;">
        <div class="admin-modal-header">
          <h3>Add New User</h3>
          <button class="admin-modal-close" onclick="this.closest('.admin-modal-overlay').remove()" aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="admin-modal-body">
          <form id="add-user-form" onsubmit="adminAddUser(event)">
            <div class="form-group">
              <input type="text" id="user-first-name" name="firstName" class="form-input" placeholder=" " required>
              <label for="user-first-name">First Name *</label>
            </div>
            <div class="form-group">
              <input type="text" id="user-last-name" name="lastName" class="form-input" placeholder=" " required>
              <label for="user-last-name">Last Name *</label>
            </div>
            <div class="form-group">
              <input type="email" id="user-email" name="email" class="form-input" placeholder=" " required>
              <label for="user-email">Email Address *</label>
            </div>
            <div class="form-group">
              <input type="tel" id="user-phone" name="phone" class="form-input" placeholder=" ">
              <label for="user-phone">Phone Number</label>
            </div>
            <div class="form-group">
              <input type="password" id="user-password" name="password" class="form-input" placeholder=" " required minlength="6">
              <label for="user-password">Password * (min. 6 characters)</label>
            </div>
            <div class="form-group">
              <label for="user-role" style="display: block; margin-bottom: 8px; font-weight: 600; font-size: 14px; color: var(--color-text); font-family: 'Inter', sans-serif;">Role *</label>
              <select id="user-role" name="role" class="form-select" required style="width: 100%; padding: 12px 14px; border: 2px solid var(--border); border-radius: 10px; font-size: 16px; font-family: 'Inter', sans-serif; background: var(--color-surface); color: var(--color-text);">
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </form>
        </div>
        <div class="admin-modal-footer">
          <button type="button" class="btn btn-secondary" onclick="this.closest('.admin-modal-overlay').remove()">Cancel</button>
          <button type="submit" form="add-user-form" class="btn btn-primary">Add User</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  };

  // Add new user
  window.adminAddUser = async (event) => {
    event.preventDefault();
    
    const form = event.target;
    const firstName = form.querySelector('#user-first-name').value.trim();
    const lastName = form.querySelector('#user-last-name').value.trim();
    const email = form.querySelector('#user-email').value.trim();
    const phone = form.querySelector('#user-phone').value.trim();
    const password = form.querySelector('#user-password').value;
    const role = form.querySelector('#user-role').value;
    
    // Validate
    if (!firstName || !lastName || !email || !password) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    
    if (password.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    
    try {
      showToast('Creating user...', 'info');
      
      // Use Cloud Function to create user (prevents signing out admin)
      const { httpsCallable } = await import('firebase/functions');
      const { functions } = await import('../lib/firebaseClient.js');
      
      if (!functions || functions._error) {
        throw new Error('Firebase Functions not available');
      }
      
      const createUserFn = httpsCallable(functions, 'createUser');
      const result = await createUserFn({
        email,
        password,
        firstName,
        lastName,
        phone,
        role
      });
      
      if (result.data?.success) {
        showToast('User created successfully', 'success');
        const modal = form.closest('.admin-modal-overlay');
        if (modal) {
          modal.remove();
        }
        setTimeout(() => location.reload(), 1000);
      } else {
        throw new Error(result.data?.message || 'Failed to create user');
      }
    } catch (error) {
      console.error('Error creating user:', error);
      let errorMessage = 'Failed to create user';
      
      if (error.message) {
        errorMessage = error.message;
      } else if (error.code === 'functions/not-found') {
        errorMessage = 'Create user function not available. Please deploy Cloud Functions.';
      }
      
      showToast(errorMessage, 'error');
    }
  };

  if (loading) {
    return '<div class="admin-loading">Loading users...</div>';
  }

  if (users.length === 0) {
    return `
      <div class="admin-section-header">
        <div>
          <h2>Users Management</h2>
          <p>Manage user roles and permissions</p>
        </div>
      </div>
      <div class="admin-empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted); margin-bottom: 16px;">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
        <h3>No Users Yet</h3>
        <p>Users will appear here once they register.</p>
      </div>
    `;
  }
  
  // Count users by role
  const roleCounts = {
    all: users.length,
    admin: users.filter(u => getRoleLabel(u) === 'admin').length,
    customer: users.filter(u => getRoleLabel(u) === 'customer').length
  };
  
  return `
    <div class="admin-section-header">
      <div>
        <h2>Users Management</h2>
        <p>Manage user roles and permissions</p>
      </div>
      <div class="admin-actions">
        <button class="btn btn-primary" onclick="adminShowAddUserModal()" aria-label="Add new user">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="margin-right: 8px;">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add User
        </button>
      </div>
    </div>
    
    <!-- Search and Filters -->
    <div class="bookings-controls">
      <div class="bookings-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--color-muted);">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
        <input type="text" id="users-search-input" placeholder="Search by name or email..." class="form-input" onkeyup="adminSearchUsers(this.value)">
      </div>
      <div class="admin-filters">
        <button class="users-filter-btn filter-btn active" data-filter="all" onclick="adminFilterUsers('all')">
          All <span class="filter-count">(${roleCounts.all})</span>
        </button>
        <button class="users-filter-btn filter-btn" data-filter="admin" onclick="adminFilterUsers('admin')">
          Admin <span class="filter-count">(${roleCounts.admin})</span>
        </button>
        <button class="users-filter-btn filter-btn" data-filter="customer" onclick="adminFilterUsers('customer')">
          Customer <span class="filter-count">(${roleCounts.customer})</span>
        </button>
      </div>
    </div>
    
    <div id="users-count" style="margin: 16px 0; color: var(--color-muted); font-size: 14px;">
      Showing ${users.length} of ${users.length} users
    </div>
    
    <div class="admin-table-container">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${users.map(user => {
            const role = getRoleLabel(user);
            const roleColor = getRoleColor(role);
            return `
            <tr class="admin-user-row" data-name="${formatName(user).toLowerCase()}" data-email="${(user.email || '').toLowerCase()}" data-role="${role}">
              <td class="booking-guest-cell">
                <div class="guest-email" style="font-weight: 600;">${formatName(user)}</div>
                ${user.phoneNumber || user.contactNumber ? `<div class="guest-phone" style="font-size: 12px; color: var(--color-muted);">${user.phoneNumber || user.contactNumber}</div>` : ''}
              </td>
              <td class="booking-guest-cell">
                <div class="guest-email">${user.email || 'N/A'}</div>
              </td>
              <td>
                <select class="status-select" onchange="adminUpdateUserRole('${user.id}', this.value)" style="background: ${roleColor}15; border-color: ${roleColor}40; color: ${roleColor};">
                  <option value="customer" ${role === 'customer' ? 'selected' : ''}>Customer</option>
                  <option value="admin" ${role === 'admin' ? 'selected' : ''}>Admin</option>
                </select>
              </td>
              <td class="booking-date-cell">${formatDate(user.createdAt)}</td>
              <td class="booking-actions">
                <button class="btn btn-sm btn-primary" onclick="adminViewUserDetails('${user.id}')" title="View Details">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  View
                </button>
                <button class="btn btn-sm btn-danger" onclick="adminDeleteUser('${user.id}')" title="Delete User">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  Delete
                </button>
              </td>
            </tr>
          `;
          }).join('')}
        </tbody>
      </table>
    </div>
    
    <!-- Users Summary -->
    <div class="bookings-summary" style="margin-top: 24px;">
      <div class="bookings-summary-item">
        <span class="summary-label">Total Users:</span>
        <span class="summary-value">${roleCounts.all}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Admins:</span>
        <span class="summary-value" style="color: ${getRoleColor('admin')};">${roleCounts.admin}</span>
      </div>
      <div class="bookings-summary-item">
        <span class="summary-label">Customers:</span>
        <span class="summary-value" style="color: ${getRoleColor('customer')};">${roleCounts.customer}</span>
      </div>
    </div>
  `;
}

