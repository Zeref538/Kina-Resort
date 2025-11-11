// Firebase Authentication Manager
import { setAuthState } from './state.js';
import { 
  signInWithEmail, 
  registerWithEmail, 
  signInWithGoogle, 
  signOut as firebaseSignOut,
  resetPassword,
  onAuthStateChange,
  getCurrentUser
} from '../services/authService.js';

class AuthManager {
  constructor() {
    this.currentUser = null;
    this.unsubscribeAuth = null;
    this.init();
  }

  init() {
    // Listen to Firebase auth state changes
    // Note: onAuthStateChanged fires immediately with the current user if they're logged in
    this.unsubscribeAuth = onAuthStateChange((user) => {
      if (user) {
        this.currentUser = user;
        this.updateHeaderForLoggedInUser();
        
        // Store user data
        localStorage.setItem('auth_user', JSON.stringify(user));
        
        // Sync with global auth state
        setAuthState({
          isLoggedIn: true,
          user: this.currentUser,
          role: this.currentUser.role || this.currentUser.userType || 'customer'
        });
        
        // Update homepage buttons after a short delay to ensure DOM is ready
        setTimeout(() => {
          this.updateHomepageButtons();
        }, 100);
        
        // If admin user is on a customer page, redirect to admin (but only on initial load)
        const isAdmin = (this.currentUser.userType === 'admin') || (this.currentUser.role === 'admin');
        if (isAdmin) {
          const hashPath = location.hash.replace('#', '') || '/';
          const currentPath = hashPath.split('?')[0];
          
          // Only redirect if on homepage or packages page (not on auth pages or already on admin)
          if (currentPath === '/' || currentPath === '/packages') {
            // Small delay to avoid conflicts with router
            setTimeout(() => {
              if (location.hash === '#/' || location.hash === '#/packages' || !location.hash) {
                location.hash = '#/admin';
              }
            }, 200);
          }
        }
      } else {
        this.currentUser = null;
        localStorage.removeItem('auth_user');
        localStorage.removeItem('auth_token');
        this.updateHeaderForLoggedOut();
        
        // Sync with global auth state
        setAuthState({
          isLoggedIn: false,
          user: null,
          role: 'guest'
        });
      }
    });
  }

  // Test credentials for development
  getTestUsers() {
    return [
      {
        id: 'test1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@test.com',
        password: 'password123',
        memberSince: '2024-01-15',
        loyaltyPoints: 1250,
        totalBookings: 3
      },
      {
        id: 'test2',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@test.com',
        password: 'password123',
        memberSince: '2024-03-20',
        loyaltyPoints: 850,
        totalBookings: 2
      }
    ];
  }

  async login(email, password) {
    try {
      const result = await signInWithEmail(email, password);
      
      if (result.success) {
        // Store token
        if (result.token) {
          localStorage.setItem('auth_token', result.token);
        }
        
        // User data is already stored by auth state listener
        return { success: true, user: result.user };
      }
      
      return result;
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: error.message || 'Failed to sign in' };
    }
  }

  async register(userData) {
    try {
      const result = await registerWithEmail(
        userData.email,
        userData.password,
        {
          firstName: userData.firstName,
          lastName: userData.lastName
        }
      );
      
      if (result.success) {
        // Store token
        if (result.token) {
          localStorage.setItem('auth_token', result.token);
        }
        
        // User data is already stored by auth state listener
        return { success: true, user: result.user };
      }
      
      return result;
    } catch (error) {
      console.error('Register error:', error);
      const res = { success: false, message: error?.message || 'Failed to create account' };
      if (error?.field) res.field = error.field;
      if (error?.code) res.code = error.code;
      return res;
    }
  }

  async signInWithGoogle() {
    try {
      const result = await signInWithGoogle();
      
      if (result.success) {
        // Store token
        if (result.token) {
          localStorage.setItem('auth_token', result.token);
        }
        
        // User data is already stored by auth state listener
        return { success: true, user: result.user };
      }
      
      return result;
    } catch (error) {
      console.error('Google sign in error:', error);
      return { success: false, message: error.message || 'Failed to sign in with Google' };
    }
  }

  async forgotPassword(email) {
    try {
      return await resetPassword(email);
    } catch (error) {
      console.error('Password reset error:', error);
      return { success: false, message: error.message || 'Failed to send password reset email' };
    }
  }

  async logout() {
    try {
      await firebaseSignOut();
    } catch (error) {
      console.error('Logout error:', error);
    }
    
    // Clear tokens in local storage
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    localStorage.removeItem('kina_user');
    
    this.currentUser = null;
    this.updateHeaderForLoggedOut();
    
    // Clear global auth state
    setAuthState({
      isLoggedIn: false,
      user: null,
      role: 'guest'
    });
    
    // Update homepage buttons if on homepage
    this.updateHomepageButtons();
    
    location.hash = '#/';
    location.reload();
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  updateHeaderForLoggedInUser() {
    const menu = document.getElementById('primary-menu');
    if (!menu) return;
    
    // Get all navigation items from menu
    const packagesLink = menu.querySelector('a[data-nav="packages"]');
    const bookingsLink = menu.querySelector('a[data-nav="bookings"]');
    const weatherLink = menu.querySelector('a[data-nav="weather"]');
    const aboutLink = menu.querySelector('a[data-nav="about"]');
    
    // Get account button from nav-actions (not from primary-menu)
    const navActions = document.querySelector('.nav-actions');
    const accountLink = navActions ? navActions.querySelector('a[data-nav="account"], .account-btn') : null;
    
    // Change "Weather" to "Calendar"
    if (weatherLink) {
      weatherLink.textContent = 'Calendar';
    }
    
    // Show Bookings link
    if (bookingsLink && bookingsLink.parentElement) {
      bookingsLink.parentElement.style.display = '';
      bookingsLink.style.display = '';
    }
    
    // Update account button with user info
    if (accountLink && this.currentUser) {
      const displayName = this.currentUser.firstName || this.currentUser.displayName || 'User';
      accountLink.innerHTML = `
        <div class="user-menu" style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span class="user-name" style="font-weight: 600;">${displayName}</span>
        </div>
      `;
      
      // Remove href to prevent navigation
      accountLink.removeAttribute('href');
      
      // Add click handler to open profile modal
      accountLink.onclick = (e) => {
        e.preventDefault();
        import('../components/profileModal.js').then(module => {
          module.openProfileModal();
        });
      };
    }
  }

  updateHeaderForLoggedOut() {
    const menu = document.getElementById('primary-menu');
    if (!menu) return;
    
    // Get all navigation items from menu
    const packagesLink = menu.querySelector('a[data-nav="packages"]');
    const bookingsLink = menu.querySelector('a[data-nav="bookings"]');
    const weatherLink = menu.querySelector('a[data-nav="weather"]');
    const aboutLink = menu.querySelector('a[data-nav="about"]');
    
    // Get account button from nav-actions (not from primary-menu)
    const navActions = document.querySelector('.nav-actions');
    const accountLink = navActions ? navActions.querySelector('a[data-nav="account"], .account-btn') : null;
    
    // Change "Calendar" back to "Weather"
    if (weatherLink) {
      weatherLink.textContent = 'Weather';
    }
    
    // Hide Bookings link
    if (bookingsLink && bookingsLink.parentElement) {
      bookingsLink.parentElement.style.display = 'none';
      bookingsLink.style.display = 'none';
    }
    
    // Update account button to show "Login"
    if (accountLink) {
      accountLink.innerHTML = 'Login';
      accountLink.setAttribute('href', '#/auth');
      accountLink.onclick = null;
    }
  }

  updateHomepageButtons() {
    // Dynamically import to avoid circular dependencies
    import('../pages/home.js').then(module => {
      if (module.updateHomepageButtonsOnAuthChange) {
        module.updateHomepageButtonsOnAuthChange();
      }
    }).catch(() => {
      // If homepage module not loaded, ignore
    });
  }
}

// Create global auth instance
window.kinaAuth = new AuthManager();

// Export for use in other modules
export { AuthManager };
