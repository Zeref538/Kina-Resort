// Firebase Service Layer
// Provides Firestore operations for bookings, rooms, packages, and users

import { db } from '../lib/firebaseClient.js';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp,
  serverTimestamp,
  writeBatch,
  setDoc
} from 'firebase/firestore';

// Collections reference
const COLLECTIONS = {
  BOOKINGS: 'bookings',
  ROOMS: 'rooms',
  PACKAGES: 'packages',
  USERS: 'users',
  WEATHER_CACHE: 'weather_cache'
};

// =============================================================================
// BOOKINGS SERVICE
// =============================================================================

/**
 * Get all bookings for a specific user
 */
export async function getUserBookings(userId) {
  try {
    const bookingsRef = collection(db, COLLECTIONS.BOOKINGS);
    const q = query(
      bookingsRef,
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    throw error;
  }
}

/**
 * Get a single booking by ID
 */
export async function getBooking(bookingId) {
  try {
    const bookingRef = doc(db, COLLECTIONS.BOOKINGS, bookingId);
    const bookingSnap = await getDoc(bookingRef);
    
    if (!bookingSnap.exists()) {
      throw new Error('Booking not found');
    }
    
    return {
      id: bookingSnap.id,
      ...bookingSnap.data()
    };
  } catch (error) {
    console.error('Error fetching booking:', error);
    throw error;
  }
}

/**
 * Create a new booking
 */
export async function createBooking(bookingData) {
  try {
    // Validate booking before creating
    const { httpsCallable } = await import('firebase/functions');
    const { functions } = await import('../lib/firebaseClient.js');
    
    if (functions && !functions._error) {
      try {
        const checkAvailabilityFn = httpsCallable(functions, 'checkAvailability');
        const validationResult = await checkAvailabilityFn({
          roomId: bookingData.roomId,
          packageId: bookingData.packageId,
          hallId: bookingData.hallId || bookingData.selectedHall,
          selectedCottages: bookingData.selectedCottages || [],
          checkIn: bookingData.checkIn,
          checkOut: bookingData.checkOut,
          category: bookingData.category || 'rooms',
        });
        
        if (validationResult.data && !validationResult.data.available) {
          const errors = validationResult.data.errors || [];
          const suggestions = validationResult.data.suggestions || [];
          throw new Error(errors.join(' ') + (suggestions.length > 0 ? 
            ' Suggestions: ' + JSON.stringify(suggestions) : ''));
        }
      } catch (validationError) {
        console.error('[Firestore] Booking validation failed:', validationError);
        throw validationError;
      }
    }
    
    const bookingsRef = collection(db, COLLECTIONS.BOOKINGS);
    
    // Helper function to convert date string to Timestamp
    const toTimestamp = (dateStr) => {
      if (!dateStr) return null;
      try {
        return Timestamp.fromDate(new Date(dateStr));
      } catch (e) {
        console.warn('Invalid date format:', dateStr, e);
        return null;
      }
    };
    
    // Build comprehensive booking document with all data
    const booking = {
      userId: bookingData.userId,
      packageId: bookingData.packageId || null,
      roomId: bookingData.roomId || null,
      category: bookingData.category || 'rooms',
      
      // Dates - convert to Timestamps
      checkIn: toTimestamp(bookingData.checkIn),
      checkOut: toTimestamp(bookingData.checkOut),
      visitDate: toTimestamp(bookingData.visitDate),
      
      // Guest information
      guests: bookingData.guests || 1,
      perRoomGuests: bookingData.perRoomGuests || [],
      
      // Financial
      totalAmount: bookingData.totalAmount || bookingData.totalCost || 0,
      paymentStatus: bookingData.paymentStatus || 'pending',
      paymentMode: bookingData.paymentMode || '',
      
      // Status
      status: bookingData.status || 'pending',
      
      // Contact information
      contactNumber: bookingData.contactNumber || '',
      contactEmail: bookingData.contactEmail || '',
      
      // Booking details
      specialRequests: bookingData.specialRequests || '',
      bookingItems: bookingData.bookingItems || [],
      
      // Cottage-specific data
      selectedCottages: bookingData.selectedCottages || [],
      cottageDates: bookingData.cottageDates || [],
      usage_date: bookingData.usage_date ? toTimestamp(bookingData.usage_date) : null,
      duration_type: bookingData.duration_type || null,
      start_time: bookingData.start_time || null,
      end_time: bookingData.end_time || null,
      
      // Function hall-specific data
      hallId: bookingData.hallId || bookingData.selectedHall || null,
      hallName: bookingData.hallName || null,
      eventName: bookingData.eventName || null,
      eventType: bookingData.eventType || null,
      setupType: bookingData.setupType || null,
      decorationTheme: bookingData.decorationTheme || null,
      organization: bookingData.organization || null,
      soundSystemRequired: bookingData.soundSystemRequired || false,
      projectorRequired: bookingData.projectorRequired || false,
      cateringRequired: bookingData.cateringRequired || false,
      equipmentAddons: bookingData.equipmentAddons || [],
      eventStartTime: bookingData.startTime ? toTimestamp(bookingData.startTime) : null,
      eventEndTime: bookingData.endTime ? toTimestamp(bookingData.endTime) : null,
      
      // Timestamps
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };
    
    console.log('[Firestore] Creating booking with data:', {
      ...booking,
      checkIn: booking.checkIn?.toDate?.()?.toISOString(),
      checkOut: booking.checkOut?.toDate?.()?.toISOString(),
      createdAt: 'serverTimestamp',
      updatedAt: 'serverTimestamp'
    });
    
    const docRef = await addDoc(bookingsRef, booking);
    
    console.log('[Firestore] ✅ Booking created successfully with ID:', docRef.id);
    
    return {
      id: docRef.id,
      ...booking
    };
  } catch (error) {
    console.error('[Firestore] ❌ Error creating booking:', error);
    throw error;
  }
}

/**
 * Update an existing booking
 */
export async function updateBooking(bookingId, updates) {
  try {
    const bookingRef = doc(db, COLLECTIONS.BOOKINGS, bookingId);
    
    // Helper function to convert date string to Timestamp
    const toTimestamp = (dateStr) => {
      if (!dateStr) return null;
      try {
        return Timestamp.fromDate(new Date(dateStr));
      } catch (e) {
        console.warn('Invalid date format:', dateStr, e);
        return null;
      }
    };
    
    // Convert date strings to Timestamps if present and preserve all other fields
    const firestoreUpdates = { ...updates };
    
    // Convert date fields
    if (updates.checkIn) {
      firestoreUpdates.checkIn = toTimestamp(updates.checkIn);
    }
    if (updates.checkOut) {
      firestoreUpdates.checkOut = toTimestamp(updates.checkOut);
    }
    if (updates.visitDate) {
      firestoreUpdates.visitDate = toTimestamp(updates.visitDate);
    }
    if (updates.usage_date) {
      firestoreUpdates.usage_date = toTimestamp(updates.usage_date);
    }
    if (updates.startTime) {
      firestoreUpdates.eventStartTime = toTimestamp(updates.startTime);
      delete firestoreUpdates.startTime;
    }
    if (updates.endTime) {
      firestoreUpdates.eventEndTime = toTimestamp(updates.endTime);
      delete firestoreUpdates.endTime;
    }
    
    // Ensure totalAmount is set if totalCost is provided
    if (updates.totalCost && !updates.totalAmount) {
      firestoreUpdates.totalAmount = updates.totalCost;
      delete firestoreUpdates.totalCost;
    }
    
    // Ensure guests object is properly formatted
    if (updates.guests && typeof updates.guests === 'object' && !updates.guests.adults) {
      // If guests is an object but doesn't have adults, preserve it as is
      firestoreUpdates.guests = updates.guests;
    }
    
    // Add updatedAt timestamp
    firestoreUpdates.updatedAt = serverTimestamp();
    
    console.log('[Firestore] Updating booking:', bookingId, {
      ...firestoreUpdates,
      checkIn: firestoreUpdates.checkIn?.toDate?.()?.toISOString(),
      checkOut: firestoreUpdates.checkOut?.toDate?.()?.toISOString(),
      updatedAt: 'serverTimestamp'
    });
    
    await updateDoc(bookingRef, firestoreUpdates);
    
    console.log('[Firestore] ✅ Booking updated successfully');
    
    return getBooking(bookingId);
  } catch (error) {
    console.error('[Firestore] ❌ Error updating booking:', error);
    throw error;
  }
}

/**
 * Cancel a booking (soft delete by updating status)
 */
export async function cancelBooking(bookingId) {
  return updateBooking(bookingId, { 
    status: 'cancelled',
    updatedAt: serverTimestamp()
  });
}

/**
 * Check room availability for a date range
 */
export async function checkRoomAvailability(roomId, checkIn, checkOut) {
  try {
    const bookingsRef = collection(db, COLLECTIONS.BOOKINGS);
    const checkInDate = Timestamp.fromDate(new Date(checkIn));
    const checkOutDate = Timestamp.fromDate(new Date(checkOut));
    
    // Query for bookings that overlap with the requested dates
    const q = query(
      bookingsRef,
      where('roomId', '==', roomId),
      where('status', 'in', ['pending', 'confirmed'])
    );
    
    const querySnapshot = await getDocs(q);
    const conflictingBookings = querySnapshot.docs.filter(doc => {
      const booking = doc.data();
      const bookingCheckIn = booking.checkIn?.toDate();
      const bookingCheckOut = booking.checkOut?.toDate();
      
      if (!bookingCheckIn || !bookingCheckOut) return false;
      
      // Check for overlap
      return (
        (checkInDate.toDate() >= bookingCheckIn && checkInDate.toDate() < bookingCheckOut) ||
        (checkOutDate.toDate() > bookingCheckIn && checkOutDate.toDate() <= bookingCheckOut) ||
        (checkInDate.toDate() <= bookingCheckIn && checkOutDate.toDate() >= bookingCheckOut)
      );
    });
    
    return {
      available: conflictingBookings.length === 0,
      conflictingBookings: conflictingBookings.length
    };
  } catch (error) {
    console.error('Error checking room availability:', error);
    throw error;
  }
}

/**
 * Get availability for multiple rooms in a date range
 */
export async function checkAvailability(packageId, checkIn, checkOut, category = null) {
  try {
    // Get all rooms/packages based on category
    let items = [];
    if (category === 'rooms') {
      items = await getAllRooms();
    } else if (category === 'packages') {
      items = await getAllPackages();
    } else {
      // Get both
      const [rooms, packages] = await Promise.all([
        getAllRooms(),
        getAllPackages()
      ]);
      items = [...rooms, ...packages];
    }
    
    // Check availability for each item
    const availability = {};
    const availableItems = [];
    
    for (const item of items) {
      const itemId = item.id || item.roomId || item.packageId;
      const result = await checkRoomAvailability(itemId, checkIn, checkOut);
      availability[itemId] = result.available;
      
      if (result.available) {
        availableItems.push(itemId);
      }
    }
    
    return {
      dateAvailability: {
        [checkIn]: {
          availableRooms: availableItems,
          availablePackages: availableItems
        }
      },
      rangeAvailableRooms: availableItems,
      rangeAvailablePackages: availableItems
    };
  } catch (error) {
    console.error('Error checking availability:', error);
    throw error;
  }
}

// =============================================================================
// ROOMS SERVICE
// =============================================================================

/**
 * Get all rooms
 */
export async function getAllRooms() {
  try {
    const roomsRef = collection(db, COLLECTIONS.ROOMS);
    const q = query(roomsRef, where('available', '==', true));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      roomId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching rooms:', error);
    throw error;
  }
}

/**
 * Get a single room by ID
 */
export async function getRoom(roomId) {
  try {
    const roomRef = doc(db, COLLECTIONS.ROOMS, roomId);
    const roomSnap = await getDoc(roomRef);
    
    if (!roomSnap.exists()) {
      throw new Error('Room not found');
    }
    
    return {
      id: roomSnap.id,
      roomId: roomSnap.id,
      ...roomSnap.data()
    };
  } catch (error) {
    console.error('Error fetching room:', error);
    throw error;
  }
}

// =============================================================================
// PACKAGES SERVICE
// =============================================================================

/**
 * Get all packages
 */
export async function getAllPackages() {
  try {
    const packagesRef = collection(db, COLLECTIONS.PACKAGES);
    const q = query(packagesRef, where('available', '==', true));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      packageId: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching packages:', error);
    throw error;
  }
}

/**
 * Get a single package by ID
 */
export async function getPackage(packageId) {
  try {
    const packageRef = doc(db, COLLECTIONS.PACKAGES, packageId);
    const packageSnap = await getDoc(packageRef);
    
    if (!packageSnap.exists()) {
      throw new Error('Package not found');
    }
    
    return {
      id: packageSnap.id,
      packageId: packageSnap.id,
      ...packageSnap.data()
    };
  } catch (error) {
    console.error('Error fetching package:', error);
    throw error;
  }
}

// =============================================================================
// USERS SERVICE
// =============================================================================

/**
 * Get user data from Firestore
 */
export async function getUser(userId) {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      return null;
    }
    
    return {
      id: userSnap.id,
      ...userSnap.data()
    };
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
}

/**
 * Create or update user data
 */
export async function saveUser(userId, userData) {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      // Update existing user
      await updateDoc(userRef, {
        ...userData,
        updatedAt: serverTimestamp()
      });
    } else {
      // Create new user with required fields to satisfy security rules
      const initialData = {
        email: userData.email || '',
        userType: userData.userType || userData.role || 'customer',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...userData
      };
      await setDoc(userRef, initialData, { merge: true });
    }
    
    return getUser(userId);
  } catch (error) {
    console.error('Error saving user:', error);
    throw error;
  }
}

// =============================================================================
// WEATHER CACHE SERVICE
// =============================================================================

/**
 * Get cached weather data
 */
export async function getWeatherCache(location) {
  try {
    const cacheRef = doc(db, COLLECTIONS.WEATHER_CACHE, location);
    const cacheSnap = await getDoc(cacheRef);
    
    if (!cacheSnap.exists()) {
      return null;
    }
    
    const cacheData = cacheSnap.data();
    const expiresAt = cacheData.expiresAt?.toDate();
    
    // Check if cache is expired
    if (expiresAt && expiresAt < new Date()) {
      return null;
    }
    
    return cacheData.data;
  } catch (error) {
    console.error('Error fetching weather cache:', error);
    return null;
  }
}

/**
 * Set weather cache (typically called by Cloud Functions)
 */
export async function setWeatherCache(location, data, ttlMinutes = 60) {
  try {
    const cacheRef = doc(db, COLLECTIONS.WEATHER_CACHE, location);
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + ttlMinutes);
    
    await updateDoc(cacheRef, {
      location,
      data,
      timestamp: serverTimestamp(),
      expiresAt: Timestamp.fromDate(expiresAt)
    });
  } catch (error) {
    console.error('Error setting weather cache:', error);
    throw error;
  }
}

// Export all services
export default {
  // Bookings
  getUserBookings,
  getBooking,
  createBooking,
  updateBooking,
  cancelBooking,
  checkRoomAvailability,
  checkAvailability,
  
  // Rooms
  getAllRooms,
  getRoom,
  
  // Packages
  getAllPackages,
  getPackage,
  
  // Users
  getUser,
  saveUser,
  
  // Weather
  getWeatherCache,
  setWeatherCache
};

