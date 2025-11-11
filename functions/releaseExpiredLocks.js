/**
 * Release expired booking locks
 * Auto-releases unpaid bookings after timeout
 */

const admin = require("firebase-admin");
const logger = require("firebase-functions/logger");
const {RESORT_CONFIG} = require("./validation");

/**
 * Release expired booking locks
 * Runs every 5 minutes to clean up expired pending bookings
 */
async function releaseExpiredLocks() {
  const db = admin.firestore();
  const now = new Date();
  const timeoutMinutes = RESORT_CONFIG.PAYMENT_TIMEOUT_MINUTES;
  const timeoutDate = new Date(now.getTime() - timeoutMinutes * 60 * 1000);

  try {
    // Find bookings that are pending/waiting_payment and older than timeout
    const expiredBookingsSnapshot = await db.collection("bookings")
        .where("status", "in", ["pending", "waiting_payment"])
        .where("createdAt", "<",
            admin.firestore.Timestamp.fromDate(timeoutDate))
        .get();

    if (expiredBookingsSnapshot.empty) {
      logger.info("No expired booking locks to release");
      return {released: 0};
    }

    const batch = db.batch();
    let releasedCount = 0;

    expiredBookingsSnapshot.forEach((doc) => {
      const booking = doc.data();

      // Only release if payment is still pending
      if (booking.paymentStatus === "pending" ||
        booking.paymentStatus === "waiting_payment") {
        batch.update(doc.ref, {
          status: "expired",
          expiredAt: admin.firestore.FieldValue.serverTimestamp(),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
        releasedCount++;

        logger.info(`Releasing expired booking lock: ${doc.id}`);
      }
    });

    if (releasedCount > 0) {
      await batch.commit();
      logger.info(`Released ${releasedCount} expired booking locks`);
    }

    return {released: releasedCount};
  } catch (error) {
    logger.error("Error releasing expired locks:", error);
    throw error;
  }
}

module.exports = {releaseExpiredLocks};

