/**
 * Kina Resort Cloud Functions
 * Handles booking management, weather API, notifications, and admin operations
 */

const {setGlobalOptions} = require("firebase-functions/v2");
const {onCall} = require("firebase-functions/v2/https");
const {
  onDocumentCreated,
  onDocumentUpdated,
} = require("firebase-functions/v2/firestore");
const {onSchedule} = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
const logger = require("firebase-functions/logger");
const axios = require("axios");

// Initialize Firebase Admin
admin.initializeApp();
const db = admin.firestore();

// Global options for cost control
setGlobalOptions({maxInstances: 10, region: "asia-east1"});

// =============================================================================
// BOOKING MANAGEMENT FUNCTIONS
// =============================================================================

const validation = require("./validation");

/**
 * Check room availability for a date range
 * Comprehensive validation to prevent double bookings and conflicts
 */
exports.checkAvailability = onCall(
    {region: "asia-east1"},
    async (request) => {
      try {
        const {
          roomId,
          checkIn,
          checkOut,
          category = "rooms",
          packageId,
          hallId,
          selectedCottages,
          excludeBookingId,
        } = request.data;

        if (!checkIn || !checkOut) {
          throw new Error("Missing required parameters: checkIn and checkOut");
        }

        // Build booking data object for validation
        const bookingData = {
          roomId: roomId || null,
          packageId: packageId || null,
          hallId: hallId || null,
          selectedHall: hallId || null,
          selectedCottages: selectedCottages || [],
          checkIn,
          checkOut,
          category,
        };

        // Run comprehensive validation
        const validationResult = await validation.validateBooking(
            bookingData,
            excludeBookingId,
        );

        if (!validationResult.valid) {
          return {
            available: false,
            errors: validationResult.errors,
            warnings: validationResult.warnings || [],
            conflicts: validationResult.conflicts || [],
            suggestions: validationResult.suggestions || [],
          };
        }

        return {
          available: true,
          errors: [],
          warnings: validationResult.warnings || [],
          conflicts: [],
          suggestions: [],
        };
      } catch (error) {
        logger.error("Error checking availability:", error);
        throw new Error("Failed to check availability: " + error.message);
      }
    });

/**
 * Confirm booking and send notifications
 * Triggered when a booking is created
 * Validates booking before confirming
 */
exports.onBookingCreated = onDocumentCreated(
    {
      document: "bookings/{bookingId}",
      region: "asia-east1",
    },
    async (event) => {
      try {
        const booking = event.data.data();
        const bookingId = event.params.bookingId;

        logger.info("New booking created:", bookingId, booking);

        // Re-validate booking on creation (double-check)
        const bookingData = {
          roomId: booking.roomId,
          packageId: booking.packageId,
          hallId: booking.hallId || booking.selectedHall,
          selectedCottages: booking.selectedCottages || [],
          checkIn: booking.checkIn?.toDate?.() || booking.checkIn,
          checkOut: booking.checkOut?.toDate?.() || booking.checkOut,
          category: booking.category || "rooms",
          guests: booking.guests,
          userId: booking.userId,
        };

        const validationResult = await validation.validateBooking(
            bookingData,
            bookingId,
        );

        if (!validationResult.valid) {
          logger.error("Booking validation failed:", {
            bookingId,
            errors: validationResult.errors,
            conflicts: validationResult.conflicts,
          });

          // Update booking status to indicate validation failure
          await db.collection("bookings").doc(bookingId).update({
            status: "validation_failed",
            validationErrors: validationResult.errors,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          });

          return {success: false, errors: validationResult.errors};
        }

        // Send confirmation email (implement with your email service)
        // await sendBookingConfirmationEmail(user, booking, room);

        // Log booking for analytics
        logger.info("Booking confirmed", {
          bookingId,
          userId: booking.userId,
          roomId: booking.roomId,
          totalAmount: booking.totalAmount,
        });

        return {success: true};
      } catch (error) {
        logger.error("Error processing booking creation:", error);
        throw error;
      }
    });

/**
 * Handle booking status changes
 * Triggered when a booking is updated
 */
exports.onBookingUpdated = onDocumentUpdated(
    "bookings/{bookingId}",
    async (event) => {
      try {
        const before = event.data.before.data();
        const after = event.data.after.data();
        const bookingId = event.params.bookingId;

        // Check if status changed
        if (before.status !== after.status) {
          const msg = `Booking ${bookingId} status changed from ` +
          `${before.status} to ${after.status}`;
          logger.info(msg);

          // Handle different status changes
          switch (after.status) {
            case "confirmed":
            // Send confirmation email
              logger.info("Booking confirmed, sending notification");
              break;
            case "cancelled":
            // Send cancellation email and process refund if needed
              logger.info("Booking cancelled, processing refund");
              break;
            case "completed":
            // Send thank you email and request review
              logger.info("Booking completed, sending thank you email");
              break;
          }
        }

        return {success: true};
      } catch (error) {
        logger.error("Error processing booking update:", error);
        throw error;
      }
    });

/**
 * Cancel booking
 */
exports.cancelBooking = onCall(async (request) => {
  try {
    const {bookingId} = request.data;
    const userId = request.auth?.uid;

    if (!userId) {
      throw new Error("Authentication required");
    }

    if (!bookingId) {
      throw new Error("Booking ID is required");
    }

    const bookingRef = db.collection("bookings").doc(bookingId);
    const bookingDoc = await bookingRef.get();

    if (!bookingDoc.exists) {
      throw new Error("Booking not found");
    }

    const booking = bookingDoc.data();

    // Check if user owns the booking or is admin
    const userDoc = await db.collection("users").doc(userId).get();
    const user = userDoc.data();
    const isAdmin = user.userType === "admin";

    if (booking.userId !== userId && !isAdmin) {
      throw new Error("Permission denied");
    }

    // Update booking status
    await bookingRef.update({
      status: "cancelled",
      cancelledAt: admin.firestore.FieldValue.serverTimestamp(),
      cancelledBy: userId,
    });

    logger.info(`Booking ${bookingId} cancelled by ${userId}`);

    return {
      success: true,
      message: "Booking cancelled successfully",
    };
  } catch (error) {
    logger.error("Error cancelling booking:", error);
    throw new Error("Failed to cancel booking: " + error.message);
  }
});

// =============================================================================
// WEATHER API FUNCTION
// =============================================================================

/**
 * Fetch weather data from Weatherstack API
 * Implements caching to avoid rate limits
 */
exports.getWeather = onCall(
    {region: "asia-east1"},
    async (request) => {
      try {
        const {location = "Island Province, Philippines"} = request.data;

        // Check cache first
        const cacheRef = db.collection("weather_cache").doc(location);
        const cacheDoc = await cacheRef.get();

        if (cacheDoc.exists) {
          const cacheData = cacheDoc.data();
          const expiresAt = cacheData.expiresAt.toDate();

          // Return cached data if not expired
          if (new Date() < expiresAt) {
            logger.info("Returning cached weather data for", location);
            return {
              success: true,
              data: cacheData.data,
              cached: true,
            };
          }
        }

        // Fetch fresh data from Weatherstack
        const apiKey = process.env.WEATHERSTACK_API_KEY;

        if (!apiKey) {
          throw new Error("Weatherstack API key not configured");
        }

        const response = await axios.get("http://api.weatherstack.com/current", {
          params: {
            access_key: apiKey,
            query: location,
          },
        });

        if (response.data.error) {
          throw new Error(response.data.error.info);
        }

        const weatherData = {
          location: response.data.location,
          current: response.data.current,
          timestamp: new Date().toISOString(),
        };

        // Cache for 1 hour
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 1);

        await cacheRef.set({
          location,
          data: weatherData,
          timestamp: admin.firestore.FieldValue.serverTimestamp(),
          expiresAt: admin.firestore.Timestamp.fromDate(expiresAt),
        });

        logger.info("Weather data fetched and cached for", location);

        return {
          success: true,
          data: weatherData,
          cached: false,
        };
      } catch (error) {
        logger.error("Error fetching weather:", error);
        throw new Error("Failed to fetch weather: " + error.message);
      }
    });

// =============================================================================
// ADMIN REPORTING FUNCTIONS
// =============================================================================

/**
 * Calculate occupancy rate for a date range
 */
exports.getOccupancyReport = onCall(
    {region: "asia-east1"},
    async (request) => {
      try {
        const userId = request.auth?.uid;

        // Check if user is admin
        if (!userId) {
          throw new Error("Authentication required");
        }

        const userDoc = await db.collection("users").doc(userId).get();
        if (!userDoc.exists) {
          throw new Error("User not found");
        }

        const user = userDoc.data();

        if (user.userType !== "admin" && user.role !== "admin") {
          throw new Error("Admin access required");
        }

        const {startDate, endDate} = request.data;

        if (!startDate || !endDate) {
          throw new Error("Start date and end date are required");
        }

        // Get all rooms
        const roomsSnapshot = await db.collection("rooms").get();
        const totalRooms = roomsSnapshot.size;

        // Get bookings for the period
        const startTimestamp = admin.firestore.Timestamp
            .fromDate(new Date(startDate));
        const endTimestamp = admin.firestore.Timestamp
            .fromDate(new Date(endDate));

        const bookingsSnapshot = await db.collection("bookings")
            .where("status", "in", ["confirmed", "completed"])
            .where("checkIn", ">=", startTimestamp)
            .where("checkIn", "<=", endTimestamp)
            .get();

        const totalBookings = bookingsSnapshot.size;

        // Calculate occupancy rate
        const msPerDay = 1000 * 60 * 60 * 24;
        const days = Math.ceil(
            (new Date(endDate) - new Date(startDate)) / msPerDay);
        const totalRoomNights = totalRooms * days;

        let bookedNights = 0;
        bookingsSnapshot.forEach((doc) => {
          const booking = doc.data();
          const checkIn = booking.checkIn.toDate();
          const checkOut = booking.checkOut.toDate();
          const nights = Math.ceil(
              (checkOut - checkIn) / (1000 * 60 * 60 * 24));
          bookedNights += nights;
        });

        const occupancyRate = (bookedNights / totalRoomNights) * 100;

        return {
          success: true,
          data: {
            startDate,
            endDate,
            totalRooms,
            totalBookings,
            bookedNights,
            totalRoomNights,
            occupancyRate: occupancyRate.toFixed(2),
          },
        };
      } catch (error) {
        logger.error("Error generating occupancy report:", error);
        throw new Error("Failed to generate report: " + error.message);
      }
    });

/**
 * Get revenue report
 */
exports.getRevenueReport = onCall(
    {region: "asia-east1"},
    async (request) => {
      try {
        const userId = request.auth?.uid;

        // Check if user is admin
        if (!userId) {
          throw new Error("Authentication required");
        }

        const userDoc = await db.collection("users").doc(userId).get();
        if (!userDoc.exists) {
          throw new Error("User not found");
        }

        const user = userDoc.data();

        if (user.userType !== "admin" && user.role !== "admin") {
          throw new Error("Admin access required");
        }

        const {startDate, endDate} = request.data;

        if (!startDate || !endDate) {
          throw new Error("Start date and end date are required");
        }

        // Get bookings for the period
        const startTimestamp = admin.firestore.Timestamp
            .fromDate(new Date(startDate));
        const endTimestamp = admin.firestore.Timestamp
            .fromDate(new Date(endDate));

        const bookingsSnapshot = await db.collection("bookings")
            .where("createdAt", ">=", startTimestamp)
            .where("createdAt", "<=", endTimestamp)
            .get();

        let totalRevenue = 0;
        let confirmedRevenue = 0;
        let pendingRevenue = 0;
        const revenueByRoom = {};

        bookingsSnapshot.forEach((doc) => {
          const booking = doc.data();
          const amount = booking.totalAmount || 0;

          totalRevenue += amount;

          const isConfirmed = booking.status === "confirmed" ||
              booking.status === "completed";
          if (isConfirmed) {
            confirmedRevenue += amount;
          } else if (booking.status === "pending") {
            pendingRevenue += amount;
          }

          // Group by room
          const roomId = booking.roomId || "unknown";
          if (!revenueByRoom[roomId]) {
            revenueByRoom[roomId] = 0;
          }
          revenueByRoom[roomId] += amount;
        });

        const totalBookings = bookingsSnapshot.size;
        const averageBooking = totalBookings > 0 ?
          totalRevenue / totalBookings : 0;

        return {
          success: true,
          data: {
            startDate,
            endDate,
            totalBookings,
            totalRevenue,
            confirmedRevenue,
            pendingRevenue,
            averageBooking: Math.round(averageBooking * 100) / 100,
            revenueByRoom,
          },
        };
      } catch (error) {
        logger.error("Error generating revenue report:", error);
        throw new Error("Failed to generate report: " + error.message);
      }
    });

/**
 * Scheduled function to clean up expired weather cache
 * Runs daily at midnight
 */
exports.cleanupWeatherCache = onSchedule(
    {schedule: "every day 00:00", region: "asia-east1"},
    async (event) => {
      try {
        const now = new Date();
        const expiredCacheSnapshot = await db.collection("weather_cache")
            .where("expiresAt", "<", now)
            .get();

        if (expiredCacheSnapshot.empty) {
          logger.info("No expired weather cache to clean up");
          return;
        }

        const batch = db.batch();
        expiredCacheSnapshot.docs.forEach((doc) => {
          batch.delete(doc.ref);
        });

        await batch.commit();
        const count = expiredCacheSnapshot.size;
        logger.info(`Cleaned up ${count} expired weather cache entries`);
      } catch (error) {
        logger.error("Error cleaning up weather cache:", error);
      }
    });

/**
 * Create a new user (Admin only)
 * Uses Admin SDK to create users without signing out the current admin
 */
exports.createUser = onCall(
    {region: "asia-east1"},
    async (request) => {
      try {
        const {auth} = request;
        if (!auth || !auth.uid) {
          throw new Error("Unauthorized: User must be authenticated");
        }

        // Check if user is admin
        const userDoc = await db.collection("users").doc(auth.uid).get();
        if (!userDoc.exists) {
          throw new Error("Unauthorized: User not found");
        }

        const userData = userDoc.data();
        if (userData.userType !== "admin" && userData.role !== "admin") {
          throw new Error("Unauthorized: Admin access required");
        }

        const {
          email,
          password,
          firstName,
          lastName,
          phone,
          role = "customer",
        } = request.data;

        if (!email || !password) {
          throw new Error("Email and password are required");
        }

        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }

        // Normalize role: only allow 'admin' or 'customer'
        const normalizedRole = (role === "admin") ? "admin" : "customer";

        // Create user in Firebase Auth using Admin SDK
        const userRecord = await admin.auth().createUser({
          email,
          password,
          displayName: `${firstName || ""} ${lastName || ""}`.trim(),
          emailVerified: false,
        });

        // Create user document in Firestore
        const firestoreUserData = {
          email,
          firstName: firstName || "",
          lastName: lastName || "",
          displayName: userRecord.displayName || "",
          phoneNumber: phone || "",
          contactNumber: phone || "",
          emailVerified: false,
          userType: normalizedRole,
          role: normalizedRole,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          memberSince: admin.firestore.FieldValue.serverTimestamp(),
          loyaltyPoints: 0,
          totalBookings: 0,
        };

        await db.collection("users").doc(userRecord.uid).set(firestoreUserData);

        logger.info(
            `User created: ${userRecord.uid} (${email}) by admin ${auth.uid}`,
        );

        return {
          success: true,
          userId: userRecord.uid,
          email: userRecord.email,
          message: "User created successfully",
        };
      } catch (error) {
        logger.error("Error creating user:", error);
        throw new Error("Failed to create user: " + error.message);
      }
    });

exports.sendDailyReport = onSchedule("every day 08:00", async (event) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get bookings for today
    const todayBookingsSnapshot = await db.collection("bookings")
        .where("checkIn", ">=", today)
        .where("checkIn", "<", tomorrow)
        .where("status", "==", "confirmed")
        .get();

    // Get admins
    const adminsSnapshot = await db.collection("users")
        .where("userType", "==", "admin")
        .get();

    logger.info(`Daily report: ${todayBookingsSnapshot.size} check-ins today`);

    // TODO: Send email to admins with summary
    // This would use a service like SendGrid or Firebase Extensions

    return {
      success: true,
      checkInsToday: todayBookingsSnapshot.size,
      adminCount: adminsSnapshot.size,
    };
  } catch (error) {
    logger.error("Error sending daily report:", error);
    throw error;
  }
});
