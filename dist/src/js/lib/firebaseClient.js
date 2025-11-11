// Firebase client initialization and utilities
// This file provides a centralized Firebase client setup similar to supabaseClient.js

import { app, analytics, db, auth, storage, functions } from '../config/firebaseConfig.js';

// Export Firebase services for use throughout the application
export { app, analytics, db, auth, storage, functions };

// Expose Firebase services globally for debugging (similar to Supabase pattern)
try {
  if (typeof window !== 'undefined') {
    window.firebase = {
      app,
      analytics,
      db,
      auth,
      storage,
      functions
    };
  }
} catch (error) {
  // Silently fail if window is not available
}

// Debug logging helper (similar to Supabase DEBUG_AUTH pattern)
const DEBUG_FIREBASE = localStorage.getItem('DEBUG_FIREBASE') === 'true';

if (DEBUG_FIREBASE) {
  try {
    console.log('[FirebaseDBG] Firebase client initialized', {
      projectId: app.options.projectId,
      authDomain: app.options.authDomain,
      storageBucket: app.options.storageBucket,
      analyticsEnabled: analytics !== null
    });
  } catch (error) {
    console.warn('[FirebaseDBG] Debug logging failed:', error);
  }
}

