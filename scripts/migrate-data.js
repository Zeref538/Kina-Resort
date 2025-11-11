#!/usr/bin/env node

/**
 * Data Migration Script: Supabase/MongoDB to Firebase
 * 
 * This script helps migrate data from Supabase (PostgreSQL) or MongoDB
 * to Firebase Firestore and Storage.
 * 
 * Usage:
 *   node migrate-data.js --source=supabase --input=data.json
 *   node migrate-data.js --source=mongodb --input=data.ndjson
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Firebase Admin SDK
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: 'kina-resort-reservation-ae796.appspot.com'
});

const db = admin.firestore();
const storage = admin.storage().bucket();

// =============================================================================
// CONFIGURATION
// =============================================================================

const BATCH_SIZE = 500; // Firestore batch write limit
const COLLECTIONS = {
  users: 'users',
  rooms: 'rooms',
  packages: 'packages',
  bookings: 'bookings'
};

// =============================================================================
// DATA TRANSFORMATION FUNCTIONS
// =============================================================================

/**
 * Transform user data from Supabase/MongoDB format to Firestore format
 */
function transformUser(sourceUser) {
  return {
    userId: sourceUser.id || sourceUser._id || sourceUser.user_id,
    email: sourceUser.email,
    firstName: sourceUser.first_name || sourceUser.firstName || '',
    lastName: sourceUser.last_name || sourceUser.lastName || '',
    phone: sourceUser.phone || '',
    userType: sourceUser.user_type || sourceUser.userType || 'customer',
    createdAt: admin.firestore.Timestamp.fromDate(
      new Date(sourceUser.created_at || sourceUser.createdAt || Date.now())
    ),
    lastLogin: sourceUser.last_login ? 
      admin.firestore.Timestamp.fromDate(new Date(sourceUser.last_login)) : null,
    memberSince: admin.firestore.Timestamp.fromDate(
      new Date(sourceUser.created_at || sourceUser.createdAt || Date.now())
    ),
    loyaltyPoints: sourceUser.loyalty_points || sourceUser.loyaltyPoints || 0,
    totalBookings: sourceUser.total_bookings || sourceUser.totalBookings || 0
  };
}

/**
 * Transform room data from Supabase/MongoDB format to Firestore format
 */
function transformRoom(sourceRoom) {
  return {
    roomId: sourceRoom.id || sourceRoom._id || sourceRoom.room_id,
    name: sourceRoom.name || sourceUser.room_name,
    type: sourceRoom.type || sourceRoom.room_type,
    description: sourceRoom.description || '',
    price: parseFloat(sourceRoom.price || 0),
    capacity: parseInt(sourceRoom.capacity || 2),
    maxGuests: parseInt(sourceRoom.max_guests || sourceRoom.maxGuests || sourceRoom.capacity || 2),
    amenities: sourceRoom.amenities || [],
    images: sourceRoom.images || [],
    available: sourceRoom.available !== false,
    createdAt: admin.firestore.Timestamp.fromDate(
      new Date(sourceRoom.created_at || sourceRoom.createdAt || Date.now())
    ),
    updatedAt: admin.firestore.Timestamp.fromDate(
      new Date(sourceRoom.updated_at || sourceRoom.updatedAt || Date.now())
    )
  };
}

/**
 * Transform booking data from Supabase/MongoDB format to Firestore format
 */
function transformBooking(sourceBooking) {
  return {
    bookingId: sourceBooking.id || sourceBooking._id || sourceBooking.booking_id,
    userId: sourceBooking.user_id || sourceBooking.userId,
    roomId: sourceBooking.room_id || sourceBooking.roomId,
    packageId: sourceBooking.package_id || sourceBooking.packageId || null,
    checkIn: admin.firestore.Timestamp.fromDate(
      new Date(sourceBooking.check_in || sourceBooking.checkIn)
    ),
    checkOut: admin.firestore.Timestamp.fromDate(
      new Date(sourceBooking.check_out || sourceBooking.checkOut)
    ),
    guests: parseInt(sourceBooking.guests || 1),
    totalAmount: parseFloat(sourceBooking.total_amount || sourceBooking.totalAmount || 0),
    status: sourceBooking.status || 'pending',
    specialRequests: sourceBooking.special_requests || sourceBooking.specialRequests || '',
    paymentStatus: sourceBooking.payment_status || sourceBooking.paymentStatus || 'pending',
    createdAt: admin.firestore.Timestamp.fromDate(
      new Date(sourceBooking.created_at || sourceBooking.createdAt || Date.now())
    ),
    updatedAt: admin.firestore.Timestamp.fromDate(
      new Date(sourceBooking.updated_at || sourceBooking.updatedAt || Date.now())
    )
  };
}

// =============================================================================
// MIGRATION FUNCTIONS
// =============================================================================

/**
 * Import data in batches to Firestore
 */
async function importToFirestore(collectionName, documents, transformFn) {
  console.log(`\nImporting ${documents.length} documents to ${collectionName}...`);
  
  const batches = [];
  let currentBatch = db.batch();
  let operationCount = 0;
  let totalImported = 0;

  for (const doc of documents) {
    try {
      const transformed = transformFn(doc);
      const docId = transformed[Object.keys(transformed)[0]]; // Use first field as ID
      const docRef = db.collection(collectionName).doc(docId.toString());
      
      currentBatch.set(docRef, transformed);
      operationCount++;
      
      // Commit batch when it reaches the limit
      if (operationCount === BATCH_SIZE) {
        batches.push(currentBatch.commit());
        currentBatch = db.batch();
        operationCount = 0;
      }
    } catch (error) {
      console.error(`Error transforming document:`, error);
      console.error('Document:', doc);
    }
  }

  // Commit remaining operations
  if (operationCount > 0) {
    batches.push(currentBatch.commit());
  }

  // Wait for all batches to complete
  await Promise.all(batches);
  totalImported = documents.length;
  
  console.log(`✓ Successfully imported ${totalImported} documents to ${collectionName}`);
  return totalImported;
}

/**
 * Load data from JSON file
 */
function loadJSONData(filePath) {
  console.log(`Loading data from ${filePath}...`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  console.log(`✓ Loaded ${Object.keys(data).length} collections`);
  return data;
}

/**
 * Load data from NDJSON file (newline-delimited JSON)
 */
function loadNDJSONData(filePath) {
  console.log(`Loading data from ${filePath}...`);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.trim().split('\n');
  const documents = lines.map(line => JSON.parse(line));
  console.log(`✓ Loaded ${documents.length} documents`);
  return documents;
}

/**
 * Upload media files to Firebase Storage
 */
async function uploadMedia(sourcePath, destinationPath) {
  console.log(`\nUploading media from ${sourcePath} to ${destinationPath}...`);
  
  const files = fs.readdirSync(sourcePath);
  let uploadCount = 0;

  for (const file of files) {
    try {
      const filePath = path.join(sourcePath, file);
      const destination = `${destinationPath}/${file}`;
      
      await storage.upload(filePath, {
        destination,
        metadata: {
          cacheControl: 'public, max-age=31536000',
        }
      });
      
      uploadCount++;
      if (uploadCount % 10 === 0) {
        console.log(`  Uploaded ${uploadCount}/${files.length} files...`);
      }
    } catch (error) {
      console.error(`Error uploading ${file}:`, error.message);
    }
  }

  console.log(`✓ Successfully uploaded ${uploadCount} files to Storage`);
  return uploadCount;
}

// =============================================================================
// MAIN MIGRATION FUNCTION
// =============================================================================

async function runMigration(inputFile, mediaPath = null) {
  console.log('='.repeat(70));
  console.log('Firebase Data Migration Tool');
  console.log('='.repeat(70));

  try {
    // Load data
    const ext = path.extname(inputFile);
    let data;

    if (ext === '.json') {
      data = loadJSONData(inputFile);
    } else if (ext === '.ndjson') {
      // For NDJSON, we expect separate files per collection
      console.error('For NDJSON files, please run migration for each collection separately');
      process.exit(1);
    } else {
      console.error('Unsupported file format. Use .json or .ndjson');
      process.exit(1);
    }

    // Migrate users
    if (data.users && data.users.length > 0) {
      await importToFirestore(COLLECTIONS.users, data.users, transformUser);
    }

    // Migrate rooms
    if (data.rooms && data.rooms.length > 0) {
      await importToFirestore(COLLECTIONS.rooms, data.rooms, transformRoom);
    }

    // Migrate packages
    if (data.packages && data.packages.length > 0) {
      await importToFirestore(COLLECTIONS.packages, data.packages, transformRoom);
    }

    // Migrate bookings
    if (data.bookings && data.bookings.length > 0) {
      await importToFirestore(COLLECTIONS.bookings, data.bookings, transformBooking);
    }

    // Upload media if path provided
    if (mediaPath && fs.existsSync(mediaPath)) {
      await uploadMedia(mediaPath, 'rooms');
    }

    console.log('\n' + '='.repeat(70));
    console.log('✓ Migration completed successfully!');
    console.log('='.repeat(70));
    
  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  }
}

// =============================================================================
// CLI INTERFACE
// =============================================================================

// Parse command line arguments
const args = process.argv.slice(2);
const inputFileArg = args.find(arg => arg.startsWith('--input='));
const mediaPathArg = args.find(arg => arg.startsWith('--media='));

if (!inputFileArg) {
  console.error('Usage: node migrate-data.js --input=data.json [--media=./media]');
  console.error('\nExample:');
  console.error('  node migrate-data.js --input=export.json --media=./images');
  process.exit(1);
}

const inputFile = inputFileArg.split('=')[1];
const mediaPath = mediaPathArg ? mediaPathArg.split('=')[1] : null;

// Run migration
runMigration(inputFile, mediaPath)
  .then(() => process.exit(0))
  .catch(error => {
    console.error('Migration error:', error);
    process.exit(1);
  });

