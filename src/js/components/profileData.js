// Profile Data Service - Firebase Integration
// Merges user data from Firebase Auth with Firestore user document

export async function getAndMergeUserProfile(user) {
  try {
    if (!user || !user.id) return user;
    
    // Fetch user document from Firestore
    const { getDoc, doc } = await import('firebase/firestore');
    const { db } = await import('../lib/firebaseClient.js');
    
    if (!db || db._error) {
      console.warn('[ProfileData] Firestore not available, using auth user data only');
      return user;
    }
    
    const userDocRef = doc(db, 'users', user.id);
    const userDoc = await getDoc(userDocRef);
    
    if (!userDoc.exists()) {
      // User document doesn't exist yet, return auth user data
      return user;
    }
    
    const userData = userDoc.data();
    
    // Merge Firestore data with auth user data
    const firstName = userData.firstName || user.firstName || user.displayName?.split(' ')[0] || 'Guest';
    const lastName = userData.lastName || user.lastName || user.displayName?.split(' ').slice(1).join(' ') || '';
    
    return {
      ...user,
      ...userData, // Include all Firestore fields (userType, role, etc.)
      firstName,
      lastName,
      email: userData.email || user.email,
      avatar_url: userData.avatar_url || user.photoURL || user.avatar_url,
      member_since: userData.createdAt?.toDate?.() || userData.member_since || user.metadata?.creationTime,
      loyalty_points: userData.loyalty_points || userData.loyaltyPoints || 0,
      total_bookings: userData.total_bookings || userData.totalBookings || 0,
      userType: userData.userType || user.userType,
      role: userData.role || user.role
    };
  } catch (error) {
    console.error('[ProfileData] Error fetching user profile:', error);
    // Return user data as-is if Firestore fetch fails
    return user;
  }
}



