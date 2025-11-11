#!/usr/bin/env node

/**
 * Seed Firestore Database with Initial Data
 * 
 * This script populates Firestore with initial rooms, packages, and sample data
 * for the Kina Resort Reservation System.
 * 
 * Usage:
 *   node scripts/seed-firestore.js
 * 
 * Prerequisites:
 *   1. Firebase Admin SDK service account key at scripts/serviceAccountKey.json
 *   2. Run: npm install firebase-admin (in scripts directory)
 */

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize Firebase Admin SDK
let serviceAccount;
try {
  const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
  if (!fs.existsSync(serviceAccountPath)) {
    console.error('❌ Error: serviceAccountKey.json not found!');
    console.error('   Please download it from Firebase Console:');
    console.error('   Project Settings → Service Accounts → Generate New Private Key');
    process.exit(1);
  }
  serviceAccount = require(serviceAccountPath);
} catch (error) {
  console.error('❌ Error loading service account:', error.message);
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: 'kina-resort-reservation-ae796.firebasestorage.app'
});

const db = admin.firestore();

// =============================================================================
// SEED DATA
// =============================================================================

const rooms = [
  {
    roomId: 'room-01',
    name: 'Standard Room',
    category: 'rooms',
    type: 'Standard',
    price: 1500,
    capacity: 4,
    maxGuests: 4,
    description: 'Comfortable rooms with air conditioning, family-sized bed and private bathroom.',
    imageUrl: 'images/hero/room.JPG',
    images: ['images/hero/room.JPG'],
    available: true,
    amenities: ['AC', 'Private Bathroom', 'Garden View', 'WiFi', 'TV'],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    roomId: 'room-02',
    name: 'Deluxe Room',
    category: 'rooms',
    type: 'Deluxe',
    price: 2500,
    capacity: 6,
    maxGuests: 6,
    description: 'Spacious deluxe rooms with modern amenities and beautiful views.',
    imageUrl: 'images/hero/room.JPG',
    images: ['images/hero/room.JPG'],
    available: true,
    amenities: ['AC', 'Private Bathroom', 'Ocean View', 'WiFi', 'TV', 'Mini Bar'],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    roomId: 'cottage-01',
    name: 'Beachfront Cottage',
    category: 'cottages',
    type: 'Cottage',
    price: 3500,
    capacity: 8,
    maxGuests: 8,
    description: 'Beautiful beachfront cottages perfect for families and groups.',
    imageUrl: 'images/hero/cottage-1.JPG',
    images: ['images/hero/cottage-1.JPG', 'images/hero/cottage-2.JPG', 'images/hero/cottage-3.JPG'],
    available: true,
    amenities: ['AC', 'Private Bathroom', 'Beach View', 'WiFi', 'TV', 'Kitchen', 'Living Area'],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    roomId: 'cottage-02',
    name: 'Garden Cottage',
    category: 'cottages',
    type: 'Cottage',
    price: 3000,
    capacity: 6,
    maxGuests: 6,
    description: 'Cozy garden cottages surrounded by tropical greenery.',
    imageUrl: 'images/hero/cottage-2.JPG',
    images: ['images/hero/cottage-2.JPG', 'images/hero/cottage-3.JPG'],
    available: true,
    amenities: ['AC', 'Private Bathroom', 'Garden View', 'WiFi', 'TV', 'Kitchen'],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    roomId: 'hall-01',
    name: 'Function Hall',
    category: 'function-halls',
    type: 'Function Hall',
    price: 10000,
    capacity: 100,
    maxGuests: 100,
    description: 'Spacious function hall perfect for events, weddings, and gatherings.',
    imageUrl: 'images/hero/function-hall.JPG',
    images: ['images/hero/function-hall.JPG'],
    available: true,
    amenities: ['AC', 'Sound System', 'Stage', 'Lighting', 'WiFi', 'Catering Area', 'Parking'],
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  }
];

const packages = [
  {
    packageId: 'standard-room-package',
    name: 'Standard Room Package',
    category: 'rooms',
    description: 'Comfortable rooms with modern amenities',
    price: 1500,
    duration: 'per night',
    capacity: 4,
    includes: ['AC', 'Private Bathroom', 'WiFi', 'TV'],
    images: ['images/hero/room.JPG'],
    available: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    packageId: 'deluxe-room-package',
    name: 'Deluxe Room Package',
    category: 'rooms',
    description: 'Spacious deluxe rooms with premium amenities',
    price: 2500,
    duration: 'per night',
    capacity: 6,
    includes: ['AC', 'Private Bathroom', 'Ocean View', 'WiFi', 'TV', 'Mini Bar'],
    images: ['images/hero/room.JPG'],
    available: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    packageId: 'beachfront-cottage-package',
    name: 'Beachfront Cottage Package',
    category: 'cottages',
    description: 'Beautiful beachfront cottages perfect for families',
    price: 3500,
    duration: 'per night',
    capacity: 8,
    includes: ['AC', 'Private Bathroom', 'Beach View', 'WiFi', 'TV', 'Kitchen'],
    images: ['images/hero/cottage-1.JPG', 'images/hero/cottage-2.JPG'],
    available: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    packageId: 'function-hall-package',
    name: 'Function Hall Package',
    category: 'function-halls',
    description: 'Spacious function hall for events and gatherings',
    price: 10000,
    duration: 'per event',
    capacity: 100,
    includes: ['AC', 'Sound System', 'Stage', 'Lighting', 'WiFi', 'Catering Area'],
    images: ['images/hero/function-hall.JPG'],
    available: true,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  }
];

// =============================================================================
// SEED FUNCTIONS
// =============================================================================

async function seedCollection(collectionName, data, idField = null) {
  console.log(`\n📦 Seeding ${collectionName}...`);
  
  const batch = db.batch();
  let count = 0;
  
  for (const item of data) {
    const docRef = idField && item[idField] 
      ? db.collection(collectionName).doc(item[idField])
      : db.collection(collectionName).doc();
    
    batch.set(docRef, item);
    count++;
    
    // Firestore batch limit is 500
    if (count >= 500) {
      await batch.commit();
      console.log(`   ✓ Committed batch of ${count} documents`);
      count = 0;
    }
  }
  
  if (count > 0) {
    await batch.commit();
    console.log(`   ✓ Committed final batch of ${count} documents`);
  }
  
  console.log(`✅ Seeded ${data.length} documents to ${collectionName}`);
}

// =============================================================================
// MAIN FUNCTION
// =============================================================================

async function main() {
  console.log('='.repeat(70));
  console.log('🌴 Kina Resort - Firestore Database Seeding');
  console.log('='.repeat(70));
  
  try {
    // Seed rooms
    await seedCollection('rooms', rooms, 'roomId');
    
    // Seed packages
    await seedCollection('packages', packages, 'packageId');
    
    console.log('\n' + '='.repeat(70));
    console.log('✅ Database seeding completed successfully!');
    console.log('='.repeat(70));
    console.log('\n📊 Summary:');
    console.log(`   • Rooms: ${rooms.length}`);
    console.log(`   • Packages: ${packages.length}`);
    console.log('\n💡 Next steps:');
    console.log('   1. Check Firebase Console → Firestore Database');
    console.log('   2. Verify collections: rooms, packages');
    console.log('   3. Test your app - rooms and packages should now be visible!');
    console.log('');
    
  } catch (error) {
    console.error('\n❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main().then(() => {
    process.exit(0);
  }).catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { seedCollection, rooms, packages };

