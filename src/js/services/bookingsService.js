// Firebase-based Booking Service
// Uses Firebase Functions and Firestore directly

import { functions } from '../lib/firebaseClient.js';
import { httpsCallable } from 'firebase/functions';
import { getUserBookings, createBooking as createFirestoreBooking, updateBooking as updateFirestoreBooking, cancelBooking as cancelFirestoreBooking, getBooking } from './firebaseService.js';
import { auth } from '../lib/firebaseClient.js';

// Cloud Functions - only initialize if functions is available
let checkAvailabilityFn = null;
let cancelBookingFn = null;

if (functions && !functions._error) {
  try {
    checkAvailabilityFn = httpsCallable(functions, 'checkAvailability');
    cancelBookingFn = httpsCallable(functions, 'cancelBooking');
  } catch (error) {
    console.warn('Failed to initialize Cloud Functions:', error);
  }
}

/**
 * Check room availability using Firebase Function
 */
export async function getAvailability(roomId, checkIn, checkOut, category = null) {
  try {
    if (!checkAvailabilityFn) {
      throw new Error('Cloud Functions not available');
    }
    const result = await checkAvailabilityFn({
      roomId: roomId,
      checkIn: checkIn,
      checkOut: checkOut,
      category: category
    });
    return result.data;
  } catch (error) {
    console.error('Error checking availability:', error);
    throw error;
  }
}

/**
 * Get all bookings for current user
 */
export async function listBookings() {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    const bookings = await getUserBookings(user.uid);
    
    // Transform Firestore data to match expected format
    return bookings.map(booking => ({
      id: booking.id,
      packageId: booking.packageId,
      roomId: booking.roomId,
      check_in: booking.checkIn?.toDate?.()?.toISOString()?.split('T')[0] || booking.checkIn,
      check_out: booking.checkOut?.toDate?.()?.toISOString()?.split('T')[0] || booking.checkOut,
      guests: booking.guests,
      totalCost: booking.totalAmount,
      status: booking.status,
      user_id: booking.userId,
      email: booking.contactEmail || '',
      guest_email: booking.contactEmail || '',
      contactNumber: booking.contactNumber,
      specialRequests: booking.specialRequests,
      createdAt: booking.createdAt?.toDate?.()?.toISOString() || booking.createdAt,
      ...booking
    }));
  } catch (error) {
    console.error('Error fetching bookings:', error);
    throw error;
  }
}

/**
 * Create a new booking
 */
export async function createBooking(payload) {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    // Transform payload to Firestore format - include ALL data
    const bookingData = {
      userId: user.uid,
      packageId: payload.packageId || null,
      roomId: payload.roomId || null,
      checkIn: payload.checkIn,
      checkOut: payload.checkOut || payload.checkIn, // Use checkIn if checkOut not provided
      visitDate: payload.visitDate || payload.checkIn,
      guests: typeof payload.guests === 'object' ? payload.guests : { adults: payload.guests || 1, children: 0 },
      totalAmount: payload.totalCost || payload.totalAmount || 0,
      status: 'pending',
      specialRequests: payload.specialRequests || '',
      paymentStatus: 'pending',
      paymentMode: payload.paymentMode || '',
      contactNumber: payload.contactNumber || '',
      bookingItems: payload.bookingItems || [],
      perRoomGuests: payload.perRoomGuests || [],
      category: payload.category || 'rooms',
      contactEmail: user.email || '',
      
      // Cottage-specific fields
      selectedCottages: payload.selectedCottages || [],
      cottageDates: payload.cottageDates || [],
      usage_date: payload.usage_date || null,
      duration_type: payload.duration_type || null,
      start_time: payload.start_time || null,
      end_time: payload.end_time || null,
      
      // Function hall-specific fields
      hallId: payload.hallId || payload.selectedHall || null,
      hallName: payload.hallName || null,
      eventName: payload.eventName || null,
      eventType: payload.eventType || null,
      setupType: payload.setupType || null,
      decorationTheme: payload.decorationTheme || null,
      organization: payload.organization || null,
      soundSystemRequired: payload.soundSystemRequired || false,
      projectorRequired: payload.projectorRequired || false,
      cateringRequired: payload.cateringRequired || false,
      equipmentAddons: payload.equipmentAddons || [],
      startTime: payload.startTime || null,
      endTime: payload.endTime || null
    };
    
    console.log('[BookingsService] Creating booking with full payload:', bookingData);
    
    const booking = await createFirestoreBooking(bookingData);
    
    return {
      success: true,
      data: {
        id: booking.id,
        ...booking
      }
    };
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
}

/**
 * Update an existing booking
 */
export async function updateBooking(bookingId, updates) {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    // Transform date strings to proper format
    const firestoreUpdates = { ...updates };
    if (updates.check_in) {
      firestoreUpdates.checkIn = updates.check_in;
      delete firestoreUpdates.check_in;
    }
    if (updates.check_out) {
      firestoreUpdates.checkOut = updates.check_out;
      delete firestoreUpdates.check_out;
    }
    if (updates.totalCost) {
      firestoreUpdates.totalAmount = updates.totalCost;
      delete firestoreUpdates.totalCost;
    }
    
    const updated = await updateFirestoreBooking(bookingId, firestoreUpdates);
    
    return {
      success: true,
      data: updated
    };
  } catch (error) {
    console.error('Error updating booking:', error);
    throw error;
  }
}

/**
 * Cancel a booking
 */
export async function cancelBooking(bookingId) {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('User not authenticated');
    }
    
    // Use Cloud Function for cancellation (handles refunds, notifications)
          if (cancelBookingFn) {
            try {
              const result = await cancelBookingFn({ bookingId });
              return {
                success: true,
                message: result.data.message || 'Booking cancelled successfully'
              };
            } catch (fnError) {
              // Fallback to direct Firestore update if function fails
              console.warn('Cloud Function failed, using direct update:', fnError);
              await cancelFirestoreBooking(bookingId);
              return {
                success: true,
                message: 'Booking cancelled successfully'
              };
            }
          } else {
            // No Cloud Function available, use direct Firestore update
            await cancelFirestoreBooking(bookingId);
            return {
              success: true,
              message: 'Booking cancelled successfully'
            };
          }
  } catch (error) {
    console.error('Error cancelling booking:', error);
    throw error;
  }
}



