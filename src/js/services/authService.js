// Firebase Authentication Service
// Handles email/password and Google OAuth authentication

import { auth } from '../lib/firebaseClient.js';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { saveUser } from '../services/firebaseService.js';

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

/**
 * Sign in with email and password
 */
export async function signInWithEmail(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Get user data from Firestore
    const { getUser } = await import('../services/firebaseService.js');
    const userData = await getUser(user.uid);
    
    return {
      success: true,
      user: {
        id: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        photoURL: user.photoURL,
        ...userData
      },
      token: await user.getIdToken()
    };
  } catch (error) {
    console.error('Sign in error:', error);
    let message = 'Failed to sign in';
    
    switch (error.code) {
      case 'auth/user-not-found':
        message = 'No account found with this email';
        break;
      case 'auth/wrong-password':
        message = 'Incorrect password';
        break;
      case 'auth/invalid-email':
        message = 'Invalid email address';
        break;
      case 'auth/user-disabled':
        message = 'This account has been disabled';
        break;
      case 'auth/too-many-requests':
        message = 'Too many failed attempts. Please try again later';
        break;
      default:
        message = error.message || 'Failed to sign in';
    }
    
    return { success: false, message };
  }
}

/**
 * Register new user with email and password
 */
export async function registerWithEmail(email, password, userData = {}) {
  try {
    // Create user account
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Update display name if provided
    if (userData.firstName || userData.lastName) {
      const displayName = `${userData.firstName || ''} ${userData.lastName || ''}`.trim();
      await updateProfile(user, { displayName });
    }
    
    // Send email verification
    try {
      await sendEmailVerification(user);
    } catch (verifyError) {
      console.warn('Failed to send verification email:', verifyError);
    }
    
    // Create user document in Firestore
    const firestoreUserData = {
      email: user.email,
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      displayName: user.displayName || '',
      emailVerified: false,
      userType: 'customer',
      role: 'customer',
      createdAt: new Date().toISOString(),
      memberSince: new Date().toISOString(),
      loyaltyPoints: 0,
      totalBookings: 0,
      avatar_url: user.photoURL || ''
    };
    
    await saveUser(user.uid, firestoreUserData);
    
    return {
      success: true,
      user: {
        id: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        photoURL: user.photoURL,
        ...firestoreUserData
      },
      token: await user.getIdToken()
    };
  } catch (error) {
    console.error('Registration error:', error);
    let message = 'Failed to create account';
    let field = null;
    
    switch (error.code) {
      case 'auth/email-already-in-use':
        message = 'An account with this email already exists';
        field = 'email';
        break;
      case 'auth/invalid-email':
        message = 'Invalid email address';
        field = 'email';
        break;
      case 'auth/weak-password':
        message = 'Password is too weak. Please use at least 6 characters';
        field = 'password';
        break;
      default:
        message = error.message || 'Failed to create account';
    }
    
    return { success: false, message, field };
  }
}

/**
 * Sign in with Google
 */
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Get user data from Firestore or create if doesn't exist
    const { getUser, saveUser } = await import('../services/firebaseService.js');
    let userData = await getUser(user.uid);
    
    // If user doesn't exist in Firestore, create them
    if (!userData) {
      const nameParts = user.displayName?.split(' ') || [];
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      userData = {
        email: user.email,
        firstName,
        lastName,
        displayName: user.displayName || '',
        emailVerified: user.emailVerified,
        userType: 'customer',
        role: 'customer',
        createdAt: new Date().toISOString(),
        memberSince: new Date().toISOString(),
        loyaltyPoints: 0,
        totalBookings: 0,
        avatar_url: user.photoURL || ''
      };
      
      await saveUser(user.uid, userData);
    }
    
    return {
      success: true,
      user: {
        id: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
        displayName: user.displayName,
        photoURL: user.photoURL,
        ...userData
      },
      token: await user.getIdToken()
    };
  } catch (error) {
    console.error('Google sign in error:', error);
    let message = 'Failed to sign in with Google';
    
    switch (error.code) {
      case 'auth/popup-closed-by-user':
        message = 'Sign in cancelled';
        break;
      case 'auth/popup-blocked':
        message = 'Popup was blocked. Please allow popups and try again';
        break;
      case 'auth/cancelled-popup-request':
        message = 'Sign in cancelled';
        break;
      default:
        message = error.message || 'Failed to sign in with Google';
    }
    
    return { success: false, message };
  }
}

/**
 * Sign out current user
 */
export async function signOutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    console.error('Sign out error:', error);
    return { success: false, message: error.message };
  }
}

// Export as signOut for convenience
export { signOutUser as signOut };

/**
 * Send password reset email
 */
export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Password reset email sent' };
  } catch (error) {
    console.error('Password reset error:', error);
    let message = 'Failed to send password reset email';
    
    switch (error.code) {
      case 'auth/user-not-found':
        message = 'No account found with this email';
        break;
      case 'auth/invalid-email':
        message = 'Invalid email address';
        break;
      default:
        message = error.message || 'Failed to send password reset email';
    }
    
    return { success: false, message };
  }
}

/**
 * Get current user
 */
export function getCurrentUser() {
  return auth.currentUser;
}

/**
 * Listen to auth state changes
 */
export function onAuthStateChange(callback) {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      // Get user data from Firestore
      try {
        const { getUser } = await import('../services/firebaseService.js');
        const userData = await getUser(firebaseUser.uid);
        
        callback({
          id: firebaseUser.uid,
          email: firebaseUser.email,
          emailVerified: firebaseUser.emailVerified,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
          ...userData
        });
      } catch (error) {
        console.error('Error fetching user data:', error);
        callback(null);
      }
    } else {
      callback(null);
    }
  });
}

/**
 * Get ID token for current user
 */
export async function getIdToken(forceRefresh = false) {
  const user = auth.currentUser;
  if (!user) return null;
  return await user.getIdToken(forceRefresh);
}

export default {
  signInWithEmail,
  registerWithEmail,
  signInWithGoogle,
  signOut: signOutUser,
  resetPassword,
  getCurrentUser,
  onAuthStateChange,
  getIdToken
};

