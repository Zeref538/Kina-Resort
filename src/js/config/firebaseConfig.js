// Firebase Configuration
// This file contains Firebase SDK initialization and configuration

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getStorage, connectStorageEmulator } from "firebase/storage";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBOYynR6kerLhgpzLbnmtEqWORVoptszw4",
  authDomain: "kina-resort-reservation-ae796.firebaseapp.com",
  projectId: "kina-resort-reservation-ae796",
  storageBucket: "kina-resort-reservation-ae796.firebasestorage.app",
  messagingSenderId: "137915745245",
  appId: "1:137915745245:web:0d7a6845f3ba1b96a4ac34",
  measurementId: "G-2M2XL903MR"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.error('Failed to initialize Firebase app:', error);
  // Create a minimal app object to prevent crashes
  app = { _error: 'Firebase app not available', options: firebaseConfig };
}

// Initialize Firebase services with error handling and retry logic
let analytics = null;
let db = null;
let auth = null;
let storage = null;
let functions = null;

// Helper function to safely initialize a service
function safeInitService(initFn, serviceName) {
  try {
    if (!app || app._error) {
      console.warn(`Firebase ${serviceName} not initialized: app not available`);
      return { _error: `${serviceName} not available` };
    }
    return initFn(app);
  } catch (error) {
    console.warn(`Firebase ${serviceName} initialization failed:`, error.message || error);
    return { _error: `${serviceName} not available` };
  }
}

// Initialize Analytics (only in browser, optional)
if (typeof window !== 'undefined') {
  try {
    analytics = safeInitService(getAnalytics, 'Analytics');
    if (analytics._error) analytics = null; // Analytics is optional
  } catch (error) {
    console.warn('Firebase Analytics module not available:', error);
  }
}

// Initialize Firestore
try {
  db = safeInitService(getFirestore, 'Firestore');
} catch (error) {
  console.warn('Firebase Firestore module not loaded:', error);
  db = { _error: 'Firestore not available' };
}

// Initialize Authentication
try {
  auth = safeInitService(getAuth, 'Auth');
} catch (error) {
  console.warn('Firebase Auth module not loaded:', error);
  auth = { _error: 'Auth not available' };
}

// Initialize Storage
try {
  storage = safeInitService(getStorage, 'Storage');
} catch (error) {
  console.warn('Firebase Storage module not loaded:', error);
  storage = { _error: 'Storage not available' };
}

// Initialize Functions with region (asia-east1 to match backend)
try {
  functions = safeInitService(() => getFunctions(app, 'asia-east1'), 'Functions');
} catch (error) {
  // Fallback: try without region (defaults to us-central1)
  try {
    functions = safeInitService(() => getFunctions(app), 'Functions');
  } catch (error2) {
    console.warn('Firebase Functions module not loaded:', error2);
    functions = { _error: 'Functions not available' };
  }
}

// Connect to emulators ONLY if USE_EMULATORS is set to true in localStorage
// By default, use production Firebase (where your seeded data is)
const useEmulators = typeof window !== 'undefined' && localStorage.getItem('USE_EMULATORS') === 'true';

if (useEmulators && typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
  try {
    // Connect to Firestore Emulator
    if (db && !db._error && connectFirestoreEmulator) {
      try {
        connectFirestoreEmulator(db, 'localhost', 8080);
        console.log('✅ Connected to Firestore Emulator');
      } catch (e) {
        // Already connected, ignore
      }
    }
    
    // Connect to Auth Emulator
    if (auth && !auth._error && connectAuthEmulator) {
      try {
        connectAuthEmulator(auth, 'http://localhost:9099');
        console.log('✅ Connected to Auth Emulator');
      } catch (e) {
        // Already connected, ignore
      }
    }
    
    // Connect to Storage Emulator
    if (storage && !storage._error && connectStorageEmulator) {
      try {
        connectStorageEmulator(storage, 'localhost', 9199);
        console.log('✅ Connected to Storage Emulator');
      } catch (e) {
        // Already connected, ignore
      }
    }
    
    // Connect to Functions Emulator
    if (functions && !functions._error && connectFunctionsEmulator) {
      try {
        connectFunctionsEmulator(functions, 'localhost', 5001);
        console.log('✅ Connected to Functions Emulator');
      } catch (e) {
        // Already connected, ignore
      }
    }
  } catch (error) {
    console.warn('Emulator connection failed:', error);
  }
} else if (typeof window !== 'undefined') {
  console.log('🌐 Using Production Firebase (seeded data available)');
}

// Export Firebase services
export { app, analytics, db, auth, storage, functions };
export default app;

