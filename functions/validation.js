/**
 * Booking Schedule Validation System
 * Comprehensive validation rules to prevent double-bookings and conflicts
 */

const admin = require("firebase-admin");
const logger = require("firebase-functions/logger");

// Resort configuration constants
const RESORT_CONFIG = {
  CHECKIN_START_HOUR: 14, // 2:00 PM
  CHECKOUT_END_HOUR: 12, // 12:00 PM
  MIN_STAY_NIGHTS: 1,
  MAX_STAY_NIGHTS: 14,
  CLEANING_BUFFER_HOURS: 1, // 1 hour buffer between bookings
  PAYMENT_TIMEOUT_MINUTES: 10, // 10 minutes for payment completion
};

/**
 * Check if two date ranges overlap
 * @param {Date} start1 - Start date of first range
 * @param {Date} end1 - End date of first range
 * @param {Date} start2 - Start date of second range
 * @param {Date} end2 - End date of second range
 * @return {boolean} - True if ranges overlap
 */
function hasDateOverlap(start1, end1, start2, end2) {
  return start1 < end2 && end1 > start2;
}

/**
 * Check if a booking overlaps with existing bookings
 */
async function checkNoOverlapBooking(bookingData, excludeBookingId = null) {
  const db = admin.firestore();
  const conflicts = [];

  // Determine what to check based on booking type
  let queryField = "roomId";
  let queryValue = bookingData.roomId;

  if (bookingData.category === "cottages") {
    queryField = "selectedCottages";
    // For cottages, check if any selected cottage overlaps
    const selectedCottages = bookingData.selectedCottages || [];
    if (selectedCottages.length === 0) {
      return {valid: false, error: "No cottages selected"};
    }
  } else if (bookingData.category === "function-halls") {
    queryValue = bookingData.hallId || bookingData.selectedHall;
  }

  // Convert dates
  const checkInDate = bookingData.checkIn instanceof Date ?
    bookingData.checkIn :
    new Date(bookingData.checkIn);
  const checkOutDate = bookingData.checkOut instanceof Date ?
    bookingData.checkOut :
    new Date(bookingData.checkOut);

  // Query for conflicting bookings (pending and confirmed block slots)
  const bookingsRef = db.collection("bookings");
  let query = bookingsRef
      .where("status", "in", ["pending", "confirmed", "waiting_payment"]);

  // For rooms, query by roomId
  if (bookingData.category === "rooms" && queryValue) {
    query = query.where("roomId", "==", queryValue);
  }

  const bookingsSnapshot = await query.get();

  bookingsSnapshot.forEach((doc) => {
    // Skip the booking being updated
    if (excludeBookingId && doc.id === excludeBookingId) {
      return;
    }

    const existingBooking = doc.data();

    // For cottages, check if any selected cottage overlaps
    if (bookingData.category === "cottages") {
      const existingCottages = existingBooking.selectedCottages || [];
      const newCottages = bookingData.selectedCottages || [];
      const hasCommonCottage = existingCottages.some((cottage) =>
        newCottages.includes(cottage));

      if (!hasCommonCottage) {
        return; // No common cottage, no conflict
      }
    }

    // For function halls, check hallId match
    if (bookingData.category === "function-halls") {
      const existingHallId = existingBooking.hallId ||
        existingBooking.selectedHall;
      const newHallId = bookingData.hallId || bookingData.selectedHall;

      if (existingHallId !== newHallId) {
        return; // Different halls, no conflict
      }

      // For function halls, also check time overlap
      const existingStartTime = existingBooking.eventStartTime ?
        existingBooking.eventStartTime.toDate() : null;
      const existingEndTime = existingBooking.eventEndTime ?
        existingBooking.eventEndTime.toDate() : null;

      if (existingStartTime && existingEndTime) {
        const newStartTime = bookingData.startTime ?
          new Date(bookingData.startTime) : checkInDate;
        const newEndTime = bookingData.endTime ?
          new Date(bookingData.endTime) : checkOutDate;

        if (hasDateOverlap(existingStartTime, existingEndTime,
            newStartTime, newEndTime)) {
          conflicts.push({
            bookingId: doc.id,
            type: "time_overlap",
            existing: {
              start: existingStartTime,
              end: existingEndTime,
            },
            conflicting: {
              start: newStartTime,
              end: newEndTime,
            },
          });
        }
      }
    }

    // Get existing booking dates
    const existingCheckIn = existingBooking.checkIn ?
      existingBooking.checkIn.toDate() : null;
    const existingCheckOut = existingBooking.checkOut ?
      existingBooking.checkOut.toDate() : null;

    if (!existingCheckIn || !existingCheckOut) {
      return;
    }

    // Check for date overlap with cleaning buffer
    const checkInWithBuffer = new Date(checkInDate);
    checkInWithBuffer.setHours(
        checkInWithBuffer.getHours() - RESORT_CONFIG.CLEANING_BUFFER_HOURS);

    const checkOutWithBuffer = new Date(checkOutDate);
    checkOutWithBuffer.setHours(
        checkOutWithBuffer.getHours() + RESORT_CONFIG.CLEANING_BUFFER_HOURS);

    if (hasDateOverlap(existingCheckIn, existingCheckOut,
        checkInWithBuffer, checkOutWithBuffer)) {
      conflicts.push({
        bookingId: doc.id,
        type: "date_overlap",
        existing: {
          checkIn: existingCheckIn,
          checkOut: existingCheckOut,
        },
        conflicting: {
          checkIn: checkInDate,
          checkOut: checkOutDate,
        },
      });
    }
  });

  return {
    valid: conflicts.length === 0,
    conflicts,
  };
}

/**
 * Validate stay duration (min/max nights)
 * @param {Date} checkIn - Check-in date
 * @param {Date} checkOut - Check-out date
 * @return {Object} Validation result with valid flag and nights count
 */
function validateStayDuration(checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  const nights = Math.ceil(
      (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

  if (nights < RESORT_CONFIG.MIN_STAY_NIGHTS) {
    return {
      valid: false,
      error: `Minimum stay is ${RESORT_CONFIG.MIN_STAY_NIGHTS} night(s)`,
    };
  }

  if (nights > RESORT_CONFIG.MAX_STAY_NIGHTS) {
    return {
      valid: false,
      error: `Maximum stay is ${RESORT_CONFIG.MAX_STAY_NIGHTS} nights. ` +
        "Please contact admin for longer stays.",
    };
  }

  return {valid: true, nights};
}

/**
 * Validate check-in/check-out times
 * @param {Date} checkIn - Check-in date
 * @param {Date} checkOut - Check-out date
 * @return {Object} Validation result
 */
function validateCheckInCheckOutTimes(checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  // Check-in must be at or after 2:00 PM
  const checkInHour = checkInDate.getHours();
  if (checkInHour < RESORT_CONFIG.CHECKIN_START_HOUR) {
    return {
      valid: false,
      error: `Check-in time must be at or after ` +
        `${RESORT_CONFIG.CHECKIN_START_HOUR}:00 PM`,
    };
  }

  // Check-out must be at or before 12:00 PM
  const checkOutHour = checkOutDate.getHours();
  if (checkOutHour > RESORT_CONFIG.CHECKOUT_END_HOUR &&
    checkOutDate.getDate() === checkInDate.getDate()) {
    return {
      valid: false,
      error: `Check-out time must be at or before ` +
        `${RESORT_CONFIG.CHECKOUT_END_HOUR}:00 PM`,
    };
  }

  return {valid: true};
}

/**
 * Check if facility is under maintenance
 * @param {string} facilityId - Facility ID
 * @param {string} category - Facility category
 * @return {Object} Validation result
 */
async function checkMaintenanceStatus(facilityId, category) {
  const db = admin.firestore();
  let collectionName = "rooms";

  if (category === "cottages") {
    collectionName = "packages"; // Cottages might be in packages
  } else if (category === "function-halls") {
    collectionName = "packages"; // Function halls might be in packages
  }

  try {
    const facilityRef = db.collection(collectionName).doc(facilityId);
    const facilityDoc = await facilityRef.get();

    if (!facilityDoc.exists) {
      return {valid: false, error: "Facility not found"};
    }

    const facility = facilityDoc.data();

    if (facility.status === "maintenance" ||
      facility.available === false) {
      return {
        valid: false,
        error: "This facility is under maintenance and unavailable",
      };
    }

    return {valid: true};
  } catch (error) {
    logger.error("Error checking maintenance status:", error);
    return {valid: true}; // Fail open - allow booking if check fails
  }
}

/**
 * Validate date range (start < end, dates in future)
 * @param {Date} checkIn - Check-in date
 * @param {Date} checkOut - Check-out date
 * @return {Object} Validation result
 */
function validateDateRange(checkIn, checkOut) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const checkInDate = new Date(checkIn);
  checkInDate.setHours(0, 0, 0, 0);

  const checkOutDate = new Date(checkOut);
  checkOutDate.setHours(0, 0, 0, 0);

  // Check if start date is before end date
  if (checkInDate >= checkOutDate) {
    return {
      valid: false,
      error: "Check-in date must be before check-out date",
    };
  }

  // Check if dates are in the future
  if (checkInDate < now) {
    return {
      valid: false,
      error: "Check-in date cannot be in the past",
    };
  }

  return {valid: true};
}

/**
 * Check if user has active overlapping bookings
 * @param {string} userId - User ID
 * @param {Date} checkIn - Check-in date
 * @param {Date} checkOut - Check-out date
 * @param {string|null} excludeBookingId - Booking ID to exclude
 * @return {Object} Validation result
 */
async function checkSingleGuestActiveBooking(userId, checkIn, checkOut,
    excludeBookingId = null) {
  const db = admin.firestore();

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  const bookingsSnapshot = await db.collection("bookings")
      .where("userId", "==", userId)
      .where("status", "in", ["pending", "confirmed", "waiting_payment"])
      .get();

  const conflicts = [];

  bookingsSnapshot.forEach((doc) => {
    if (excludeBookingId && doc.id === excludeBookingId) {
      return;
    }

    const booking = doc.data();
    const bookingCheckIn = booking.checkIn ?
      booking.checkIn.toDate() : null;
    const bookingCheckOut = booking.checkOut ?
      booking.checkOut.toDate() : null;

    if (!bookingCheckIn || !bookingCheckOut) {
      return;
    }

    if (hasDateOverlap(checkInDate, checkOutDate,
        bookingCheckIn, bookingCheckOut)) {
      conflicts.push({
        bookingId: doc.id,
        checkIn: bookingCheckIn,
        checkOut: bookingCheckOut,
      });
    }
  });

  return {
    valid: conflicts.length === 0,
    conflicts,
  };
}

/**
 * Check guest capacity
 * @param {string} facilityId - Facility ID
 * @param {string} category - Facility category
 * @param {number} guestCount - Number of guests
 * @return {Object} Validation result
 */
async function checkMaxCapacity(facilityId, category, guestCount) {
  const db = admin.firestore();
  let collectionName = "rooms";

  if (category === "cottages" || category === "function-halls") {
    collectionName = "packages";
  }

  try {
    const facilityRef = db.collection(collectionName).doc(facilityId);
    const facilityDoc = await facilityRef.get();

    if (!facilityDoc.exists) {
      return {valid: true}; // Fail open if facility not found
    }

    const facility = facilityDoc.data();
    const capacity = facility.capacity || facility.maxGuests || 999;

    if (guestCount > capacity) {
      return {
        valid: false,
        error: `Maximum capacity is ${capacity} guests. ` +
          `You selected ${guestCount} guests.`,
      };
    }

    return {valid: true};
  } catch (error) {
    logger.error("Error checking capacity:", error);
    return {valid: true}; // Fail open
  }
}

/**
 * Find alternative available slots
 * @param {Object} bookingData - Booking data
 * @param {Array} conflicts - Array of conflicts
 * @return {Array} Array of alternative slots
 */
async function suggestAlternatives(bookingData, conflicts) {
  const db = admin.firestore();
  const suggestions = [];

  try {
    // For rooms, suggest other available rooms
    if (bookingData.category === "rooms") {
      const roomsSnapshot = await db.collection("rooms")
          .where("available", "==", true)
          .where("status", "!=", "maintenance")
          .get();

      for (const roomDoc of roomsSnapshot.docs) {
        const room = roomDoc.data();
        if (room.id === bookingData.roomId) {
          continue; // Skip the conflicted room
        }

        // Check if this room is available
        const availabilityCheck = await checkNoOverlapBooking({
          ...bookingData,
          roomId: room.id || roomDoc.id,
        });

        if (availabilityCheck.valid) {
          suggestions.push({
            type: "alternative_room",
            roomId: room.id || roomDoc.id,
            roomName: room.name || `Room ${room.id}`,
            checkIn: bookingData.checkIn,
            checkOut: bookingData.checkOut,
          });
        }
      }

      // Suggest alternative dates (next available dates)
      const checkInDate = new Date(bookingData.checkIn);
      const checkOutDate = new Date(bookingData.checkOut);
      const nights = Math.ceil(
          (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

      // Try dates 1, 2, 3 days later
      for (let daysLater = 1; daysLater <= 3; daysLater++) {
        const altCheckIn = new Date(checkInDate);
        altCheckIn.setDate(altCheckIn.getDate() + daysLater);

        const altCheckOut = new Date(altCheckIn);
        altCheckOut.setDate(altCheckOut.getDate() + nights);

        const availabilityCheck = await checkNoOverlapBooking({
          ...bookingData,
          checkIn: altCheckIn.toISOString().split("T")[0],
          checkOut: altCheckOut.toISOString().split("T")[0],
        });

        if (availabilityCheck.valid) {
          suggestions.push({
            type: "alternative_dates",
            roomId: bookingData.roomId,
            checkIn: altCheckIn.toISOString().split("T")[0],
            checkOut: altCheckOut.toISOString().split("T")[0],
          });
        }
      }
    }

    return {suggestions: suggestions.slice(0, 5)}; // Limit to 5 suggestions
  } catch (error) {
    logger.error("Error suggesting alternatives:", error);
    return {suggestions: []};
  }
}

/**
 * Comprehensive booking validation
 * @param {Object} bookingData - Booking data to validate
 * @param {string|null} excludeBookingId - Optional booking ID to exclude
 * @return {Object} Validation result
 */
async function validateBooking(bookingData, excludeBookingId = null) {
  const errors = [];
  const warnings = [];

  // 1. Validate date range
  const dateRangeCheck = validateDateRange(
      bookingData.checkIn, bookingData.checkOut);
  if (!dateRangeCheck.valid) {
    errors.push(dateRangeCheck.error);
    return {valid: false, errors, warnings: []};
  }

  // 2. Validate stay duration
  const durationCheck = validateStayDuration(
      bookingData.checkIn, bookingData.checkOut);
  if (!durationCheck.valid) {
    errors.push(durationCheck.error);
    return {valid: false, errors, warnings: []};
  }

  // 3. Validate check-in/check-out times
  const timeCheck = validateCheckInCheckOutTimes(
      bookingData.checkIn, bookingData.checkOut);
  if (!timeCheck.valid) {
    errors.push(timeCheck.error);
    return {valid: false, errors, warnings: []};
  }

  // 4. Check maintenance status
  const facilityId = bookingData.roomId ||
    bookingData.hallId ||
    bookingData.selectedHall;
  if (facilityId) {
    const maintenanceCheck = await checkMaintenanceStatus(
        facilityId, bookingData.category);
    if (!maintenanceCheck.valid) {
      errors.push(maintenanceCheck.error);
      return {valid: false, errors, warnings: []};
    }
  }

  // 5. Check capacity
  const guestCount = typeof bookingData.guests === "object" ?
    (bookingData.guests.adults || 0) + (bookingData.guests.children || 0) :
    bookingData.guests || 0;

  if (facilityId && guestCount > 0) {
    const capacityCheck = await checkMaxCapacity(
        facilityId, bookingData.category, guestCount);
    if (!capacityCheck.valid) {
      errors.push(capacityCheck.error);
      return {valid: false, errors, warnings: []};
    }
  }

  // 6. Check for overlapping bookings
  const overlapCheck = await checkNoOverlapBooking(
      bookingData, excludeBookingId);
  if (!overlapCheck.valid) {
    errors.push("⚠️ This facility is already booked for the selected dates.");
    if (overlapCheck.conflicts && overlapCheck.conflicts.length > 0) {
      const suggestions = await suggestAlternatives(
          bookingData, overlapCheck.conflicts);
      return {
        valid: false,
        errors,
        warnings,
        conflicts: overlapCheck.conflicts,
        suggestions: suggestions.suggestions || [],
      };
    }
    return {valid: false, errors, warnings, conflicts: overlapCheck.conflicts};
  }

  // 7. Check single guest active booking (prevent spam holds)
  if (bookingData.userId) {
    const singleBookingCheck = await checkSingleGuestActiveBooking(
        bookingData.userId,
        bookingData.checkIn,
        bookingData.checkOut,
        excludeBookingId,
    );

    if (!singleBookingCheck.valid) {
      warnings.push(
          "You already have an active booking during this period. " +
        "Please complete or cancel your existing booking first.",
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

module.exports = {
  validateBooking,
  checkNoOverlapBooking,
  validateStayDuration,
  validateCheckInCheckOutTimes,
  validateDateRange,
  checkMaintenanceStatus,
  checkSingleGuestActiveBooking,
  checkMaxCapacity,
  suggestAlternatives,
  RESORT_CONFIG,
};

