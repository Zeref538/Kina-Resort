// assets/js/app.js
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { showToast } from './components/toast.js';
import { setBusy } from './components/loader.js';
import { HomePage } from './pages/home.js';
import { PackagesPage, initLuxuryPackages } from './pages/packages.js';
import { MyBookingsPage } from './pages/myBookings.js';
import { DashboardPage } from './pages/dashboard.js';
import { AdminPage } from './pages/admin.js';
import { AuthPage } from './pages/auth.js';
import { RegisterPage } from './pages/register.js';
import { ForgotPasswordPage } from './pages/forgotPassword.js';
import { WeatherPage } from './pages/weather.js';
import { CheckoutPage } from './pages/checkout.js';
import { AboutPage } from './pages/about.js';
import { TermsPage } from './pages/terms.js';
import { getAuthState } from './utils/state.js';
import { initSmoothScroll, destroySmoothScroll, scrollToTop } from './utils/smoothScroll.js';
import { initHomepageScrollAnimations, cleanupScrollAnimations } from './utils/scrollAnimation.js';
import { setupLazyLoading } from './utils/lazyLoad.js';
import './lib/firebaseClient.js'; // Initialize Firebase services
import './utils/auth.js'; // Initialize auth system
import './components/aiChat.js'; // AI Chat functionality

// Global variables for smooth scrolling and animations
let lenisInstance = null;
let scrollAnimations = null;

const routes = {
  '/': HomePage,
  '/packages': PackagesPage,
  '/my-bookings': MyBookingsPage, // My Bookings page (with Re-Edit feature)
  '/dashboard': DashboardPage,
  '/admin': AdminPage,
  '/auth': AuthPage,
  '/register': RegisterPage,
  '/forgot-password': ForgotPasswordPage,
  '/weather': WeatherPage,
  '/checkout': CheckoutPage,
  '/about': AboutPage,
  '/terms': TermsPage
};

/**
 * Wait for Firebase Auth to initialize and restore session
 */
async function waitForAuthInit() {
  return new Promise(async (resolve) => {
    // Check if auth is already initialized
    if (window.kinaAuth && window.kinaAuth.isLoggedIn()) {
      resolve();
      return;
    }
    
    // Wait for auth state to be restored (Firebase Auth persists automatically)
    const { auth } = await import('./lib/firebaseClient.js');
    
    // Use a timeout to ensure we don't wait forever
    const timeout = setTimeout(() => {
      console.warn('Auth initialization timeout - proceeding anyway');
      resolve();
    }, 3000);
    
    // Check if auth is available
    if (!auth || auth._error) {
      clearTimeout(timeout);
      resolve();
      return;
    }
    
    // Wait for auth state to be restored (onAuthStateChanged fires immediately with current state)
    const { onAuthStateChanged } = await import('firebase/auth');
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      clearTimeout(timeout);
      unsubscribe(); // Unsubscribe after first state
      
      // Give a small delay to ensure auth manager has processed the state
      setTimeout(() => {
        resolve();
      }, 150);
    });
  });
}

/**
 * Handle initial redirect for logged-in users (especially admins)
 * This runs BEFORE routing to prevent flash to customer page
 */
async function handleInitialAuthRedirect() {
  try {
    const { auth } = await import('./lib/firebaseClient.js');
    const user = auth.currentUser;
    
    if (!user) {
      return; // Not logged in, no redirect needed
    }
    
    // Also check auth manager as fallback (faster check)
    const authManagerUser = window.kinaAuth?.getCurrentUser();
    if (authManagerUser) {
      const isAdmin = (authManagerUser.userType === 'admin') || (authManagerUser.role === 'admin');
      const hashPath = location.hash.replace('#', '') || '/';
      const currentPath = hashPath.split('?')[0];
      
      // If admin is on a customer page, redirect IMMEDIATELY before routing
      if (isAdmin && currentPath !== '/admin' && !currentPath.startsWith('/auth')) {
        location.hash = '#/admin';
        // Wait a moment to ensure hash change is processed
        await new Promise(resolve => setTimeout(resolve, 50));
        return; // Exit early to prevent routing to customer page
      }
    }
    
    // Get user data from Firestore to check role (more reliable)
    const { getDoc, doc } = await import('firebase/firestore');
    const { db } = await import('./lib/firebaseClient.js');
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    
    if (!userDoc.exists()) {
      return; // User document doesn't exist yet
    }
    
    const userData = userDoc.data();
    const isAdmin = (userData?.userType === 'admin') || (userData?.role === 'admin');
    
    // Get current route
    const hashPath = location.hash.replace('#', '') || '/';
    const currentPath = hashPath.split('?')[0];
    
    // If admin is on a customer page, redirect to admin IMMEDIATELY
    if (isAdmin && currentPath !== '/admin' && !currentPath.startsWith('/auth')) {
      // Redirect immediately before any routing happens
      location.hash = '#/admin';
      // Wait a moment to ensure hash change is processed
      await new Promise(resolve => setTimeout(resolve, 50));
      return;
    }
    
    // If customer is on admin page, redirect to packages
    if (!isAdmin && currentPath === '/admin') {
      location.hash = '#/packages';
      await new Promise(resolve => setTimeout(resolve, 50));
      return;
    }
  } catch (error) {
    console.error('Error handling initial auth redirect:', error);
    // Don't block navigation if there's an error
  }
}

function updateAdminVisibility(){
  // Check if user is admin and show/hide admin features
  const user = window.kinaAuth?.getCurrentUser();
  const isAdmin = user?.userType === 'admin' || user?.role === 'admin';
  
  const adminLinks = document.querySelectorAll('.admin-only');
  adminLinks.forEach(node => {
    node.style.display = isAdmin ? 'block' : 'none';
    node.hidden = !isAdmin;
  });
  
  // Update admin menu visibility
  const adminMenuItems = document.querySelectorAll('[data-admin-only]');
  adminMenuItems.forEach(item => {
    item.style.display = isAdmin ? 'block' : 'none';
  });
}

async function router(){
  const hashPath = location.hash.replace('#','') || '/';
  const path = hashPath.split('?')[0]; // Extract path without query params
  
  // Scroll to top when navigating
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Cleanup previous scroll animations
  if (scrollAnimations) {
    cleanupScrollAnimations(scrollAnimations);
    scrollAnimations = null;
  }
  
  // Handle auth modal globally
  if(path === '/auth'){
    const authModalHTML = await AuthPage();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = authModalHTML;
    const authModal = tempDiv.firstElementChild;
    document.body.appendChild(authModal);
    return;
  }
  
  // Handle register modal globally
  if(path === '/register'){
    const registerModalHTML = await RegisterPage();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = registerModalHTML;
    const registerModal = tempDiv.firstElementChild;
    document.body.appendChild(registerModal);
    return;
  }
  
  // Handle forgot password modal globally
  if(path === '/forgot-password'){
    const forgotPasswordModalHTML = await ForgotPasswordPage();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = forgotPasswordModalHTML;
    const forgotPasswordModal = tempDiv.firstElementChild;
    document.body.appendChild(forgotPasswordModal);
    return;
  }
  
  // Route protection: Check authentication for protected routes
  const protectedRoutes = ['/admin', '/dashboard', '/my-bookings'];
  const isProtectedRoute = protectedRoutes.includes(path);
  
  if (isProtectedRoute) {
    // Wait a bit for auth state to be ready (in case it's still initializing)
    await new Promise(resolve => setTimeout(resolve, 50));
    
    const { auth } = await import('./lib/firebaseClient.js');
    const user = auth.currentUser;
    
    // Also check window.kinaAuth as a fallback
    const authManagerUser = window.kinaAuth?.getCurrentUser();
    const isLoggedIn = user !== null || authManagerUser !== null;
    
    if (!isLoggedIn) {
      // Not logged in - redirect to login with return URL
      showToast('Please log in to access this page', 'info');
      location.hash = `#/auth?return=${encodeURIComponent(path)}`;
      return;
    }
    
    // Use the user from auth manager if available (has Firestore data)
    const currentUser = authManagerUser || user;
    
    // For admin route, check admin status
    if (path === '/admin') {
      try {
        const { getDoc, doc } = await import('firebase/firestore');
        const { db } = await import('./lib/firebaseClient.js');
        const userId = currentUser?.uid || user?.uid;
        
        if (!userId) {
          showToast('User profile not found', 'error');
          location.hash = '#/packages';
          return;
        }
        
        const userDoc = await getDoc(doc(db, 'users', userId));
        
        if (!userDoc.exists()) {
          showToast('User profile not found', 'error');
          location.hash = '#/packages';
          return;
        }
        
        const userData = userDoc.data();
        const isAdmin = (userData?.userType === 'admin') || (userData?.role === 'admin');
        
        if (!isAdmin) {
          showToast('Access denied. Admin privileges required.', 'error');
          location.hash = '#/packages';
          return;
        }
      } catch (error) {
        console.error('Error checking admin status:', error);
        showToast('Error verifying access. Please try again.', 'error');
        location.hash = '#/packages';
        return;
      }
    }
  }
  
  const Page = routes[path] || (() => {
    const section = document.createElement('section');
    section.className = 'container';
    section.innerHTML = '<h2>Not Found</h2>';
    return section;
  });
  const main = document.getElementById('main');
  setBusy(true);
  try{
    const out = await Page();
    if(typeof out === 'string'){
      main.innerHTML = out;
    } else if(out instanceof Node){
      main.innerHTML = '';
      main.appendChild(out);
    } else {
      main.innerHTML = '';
    }
    
    // Initialize scroll animations for homepage (excluding section-why)
    if (path === '/' || path === '') {
      setTimeout(() => {
        scrollAnimations = initHomepageScrollAnimations();
      }, 100); // Small delay to ensure DOM is ready
    }
    
    // Initialize luxury packages for packages page
    if (path === '/packages') {
      setTimeout(() => {
        initLuxuryPackages();
      }, 100); // Small delay to ensure DOM is ready
    }
    
    // Initialize calendar page for weather page
    if (path === '/weather') {
      setTimeout(() => {
        if (window.initCalendarPage) {
          window.initCalendarPage();
        }
      }, 100); // Small delay to ensure DOM is ready
    }
  }catch(err){
    console.error(err);
    showToast('Something went wrong loading this page.', 'error');
    main.innerHTML = `<section class="container"><h2>Error</h2><p>Please try again.</p></section>`;
  }finally{
    setBusy(false);
    updateAdminVisibility();
    // Update header after route change to ensure login button state is correct
    if (window.kinaAuth) {
      if (window.kinaAuth.isLoggedIn()) {
        window.kinaAuth.updateHeaderForLoggedInUser();
      } else {
        window.kinaAuth.updateHeaderForLoggedOut();
      }
    }
    // Update navbar background color detection after route change
    setTimeout(() => {
      const nav = document.querySelector('.nav');
      if (nav && window.detectBackgroundColor) {
        window.detectBackgroundColor();
      }
    }, 100);
  }
}

function onReady(){
  // Initialize lazy loading for images
  setupLazyLoading();
  renderHeader();
  renderFooter();
  
  // Add scroll effect to header with white background detection
  let lastScroll = 0;
  const header = document.getElementById('site-header');
  const nav = document.querySelector('.nav');
  
  function detectBackgroundColor() {
    if (!nav) return;
    
    // Check if we're on admin page - disable white background detection on admin pages
    const hashPath = location.hash.replace('#', '') || '/';
    const currentPath = hashPath.split('?')[0];
    const isAdminPage = currentPath === '/admin';
    
    // On admin pages, never apply white background
    if (isAdminPage) {
      nav.classList.remove('on-white-background');
      return;
    }
    
    const scrollY = window.pageYOffset || window.scrollTop;
    
    // Disable white background when at the top (customer pages only)
    if (scrollY < 10) {
      nav.classList.remove('on-white-background');
      return;
    }
    
    // Check if scroll position is past hero section
    const heroSection = document.querySelector('#section-promo-hero, .promo-hero-section, .hero');
    const heroHeight = heroSection ? heroSection.offsetHeight : 0;
    const isPastHero = scrollY > heroHeight * 0.7;
    
    // Check for white/light sections by ID or class
    const whiteSections = [
      '#section-weather-video',
      '#section-gallery', 
      '#section-pool',
      '#section-cta',
      '.white-section'
    ];
    
    let isOnWhiteSection = false;
    whiteSections.forEach(selector => {
      const section = document.querySelector(selector);
      if (section) {
        const rect = section.getBoundingClientRect();
        const navBottom = nav.getBoundingClientRect().bottom;
        // Check if nav is overlapping with white section
        if (rect.top <= navBottom + 50 && rect.bottom >= 0) {
          isOnWhiteSection = true;
        }
      }
    });
    
    // Apply white background class if on white section or past hero (but not at top)
    if (isOnWhiteSection || isPastHero) {
      nav.classList.add('on-white-background');
    } else {
      nav.classList.remove('on-white-background');
    }
  }
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
    
    // Detect background color for nav bar
    detectBackgroundColor();
    
    lastScroll = currentScroll;
  }, { passive: true });
  
  // Initial check
  detectBackgroundColor();
  
  // Make auth state globally available
  window.getAuthState = getAuthState;
  
  // Make showToast globally available
  window.showToast = showToast;
  
  // Initialize smooth scrolling
  lenisInstance = initSmoothScroll();
  
  document.querySelector('.nav-toggle')?.addEventListener('click', () => {
    const menu = document.getElementById('primary-menu');
    const toggle = document.querySelector('.nav-toggle');
    const expanded = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
    
    // Change icon based on menu state
    if(expanded) {
      toggle.textContent = '×';
    } else {
      toggle.textContent = '☰';
    }
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('primary-menu');
    const toggle = document.querySelector('.nav-toggle');
    if(menu && toggle && !toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  });
  
  // Close menu when clicking on a menu link
  document.getElementById('primary-menu')?.addEventListener('click', (e) => {
    if(e.target.tagName === 'A') {
      const menu = document.getElementById('primary-menu');
      const toggle = document.querySelector('.nav-toggle');
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  });

  // Scroll to top for all anchor links
  document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
      // Small delay to allow hash change to process first
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  });
  // Wait for auth state to initialize before routing
  waitForAuthInit().then(async () => {
    // Check if user is logged in and redirect admin users appropriately BEFORE routing
    await handleInitialAuthRedirect();
    
    window.addEventListener('hashchange', router);
    router();
  });

  // Back to top behavior
  const backToTop = document.getElementById('back-to-top');
  if(backToTop){
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      backToTop.hidden = y < 320; // adjust reveal threshold if desired
    };
    // We'll bind click after scroller is initialized below
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Use Lenis smooth scrolling if available, otherwise fallback to native
  if(backToTop){
    backToTop.addEventListener('click', () => {
      if (lenisInstance) {
        scrollToTop();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  // AI Notification functionality
  initAINotification();

  // Lazy reveal for sections (exclude hero, why, footer)
  initSectionLazyLoad();
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', onReady);
} else {
  onReady();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (lenisInstance) {
    destroySmoothScroll();
  }
  if (scrollAnimations) {
    cleanupScrollAnimations(scrollAnimations);
  }
});

// Optimized lazy reveal for sections - reduced animation complexity
function initSectionLazyLoad(){
  const sections = Array.from(document.querySelectorAll('main > section'));
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -5% 0px', threshold: 0.1 });
  sections.forEach(s => {
    s.classList.add('lazy-in');
    io.observe(s);
  });
}

// AI Notification functionality
function initAINotification(){
  let notificationInterval;
  let isNotificationVisible = false;
  
  function showAINotification(){
    const notification = document.getElementById('ai-notification');
    if(notification && !isNotificationVisible){
      notification.style.display = 'block';
      isNotificationVisible = true;
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        hideAINotification();
      }, 5000);
    }
  }
  
  function hideAINotification(){
    const notification = document.getElementById('ai-notification');
    if(notification){
      notification.style.display = 'none';
      isNotificationVisible = false;
    }
  }
  
  // Global function for close button
  window.closeAINotification = hideAINotification;
  
  // Show notification every 1 minute
  function startNotificationInterval(){
    notificationInterval = setInterval(() => {
      showAINotification();
    }, 60000);
  }
  
  // Show notification immediately on site load
  setTimeout(() => {
    showAINotification();
    startNotificationInterval();
  }, 2000);
  
  // Pause notifications when user is interacting with the page
  let userActivityTimeout;
  function resetNotificationTimer(){
    clearTimeout(userActivityTimeout);
    userActivityTimeout = setTimeout(() => {
      if(notificationInterval){
        clearInterval(notificationInterval);
        startNotificationInterval();
      }
    }, 30000); // Resume after 30 seconds of inactivity
  }
  
  // Listen for user activity
  ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
    document.addEventListener(event, resetNotificationTimer, true);
  });
}