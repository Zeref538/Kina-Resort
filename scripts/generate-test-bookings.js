#!/usr/bin/env node

/**
 * Generate Test Booking Data for Kina Resort
 * 
 * This script generates realistic test booking data for testing the booking system,
 * admin dashboard, and reports functionality.
 * 
 * Usage:
 *   node scripts/generate-test-bookings.js [--count=50] [--clear]
 * 
 * Options:
 *   --count=N    Number of bookings to generate (default: 50)
 *   --clear      Clear all existing bookings before generating new ones
 * 
 * Prerequisites:
 *   1. Firebase Admin SDK service account key at scripts/serviceAccountKey.json
 *   2. Run: npm install firebase-admin (in scripts directory)
 *   3. Ensure rooms and users exist in Firestore (run seed-firestore.js first)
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
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get random element from array
 */
function randomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Get random number between min and max (inclusive)
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Get random date between start and end
 */
function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

/**
 * Format date as YYYY-MM-DD
 */
function formatDate(date) {
  return date.toISOString().split('T')[0];
}

/**
 * Add days to date
 */
function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

// =============================================================================
// TEST DATA GENERATION
// =============================================================================

const statuses = ['pending', 'confirmed', 'cancelled', 'completed'];
const paymentStatuses = ['pending', 'paid', 'refunded'];
const paymentModes = ['cash', 'credit_card', 'bank_transfer', 'online'];
const categories = ['rooms', 'cottages', 'function-halls'];

const firstNames = [
  'John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'Robert', 'Jessica',
  'William', 'Ashley', 'James', 'Amanda', 'Christopher', 'Melissa', 'Daniel',
  'Michelle', 'Matthew', 'Kimberly', 'Anthony', 'Amy', 'Mark', 'Angela',
  'Donald', 'Stephanie', 'Steven', 'Nicole', 'Paul', 'Elizabeth', 'Andrew',
  'Helen', 'Joshua', 'Sandra', 'Kenneth', 'Donna', 'Kevin', 'Carol', 'Brian',
  'Ruth', 'George', 'Sharon', 'Edward', 'Laura', 'Ronald', 'Lisa', 'Timothy',
  'Nancy', 'Jason', 'Karen', 'Jeffrey', 'Betty'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris',
  'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen',
  'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green',
  'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter',
  'Roberts', 'Gomez', 'Phillips'
];

const specialRequests = [
  'Late check-in requested',
  'Early check-out needed',
  'Extra towels please',
  'Quiet room preferred',
  'Room with view preferred',
  'Accessible room needed',
  'Celebrating anniversary',
  'Honeymoon suite preferred',
  'Business trip',
  'Family vacation',
  '',
  '',
  '' // Empty requests for variety
];

const eventTypes = [
  'Wedding', 'Birthday Party', 'Corporate Event', 'Conference', 'Seminar',
  'Anniversary', 'Graduation', 'Reunion', 'Product Launch', 'Workshop'
];

const setupTypes = [
  'Theater Style', 'Classroom Style', 'Banquet Style', 'U-Shape', 'Boardroom',
  'Cocktail Style', 'Reception Style', 'Custom'
];

const decorationThemes = [
  'Tropical', 'Elegant', 'Modern', 'Rustic', 'Beach', 'Garden', 'Classic', 'Minimalist'
];

/**
 * Generate a single test booking
 */
function generateBooking(users, rooms, packages, index) {
  const user = randomElement(users);
  const room = randomElement(rooms);
  const category = room.category || randomElement(categories);
  
  // Generate dates
  const today = new Date();
  const pastDate = addDays(today, -90); // 90 days ago
  const futureDate = addDays(today, 90); // 90 days from now
  
  // Random booking date (can be past, present, or future)
  const bookingDate = randomDate(pastDate, futureDate);
  
  // Determine status based on date
  let status;
  if (bookingDate < addDays(today, -7)) {
    // Past booking - likely completed or cancelled
    status = randomElement(['completed', 'cancelled', 'completed', 'completed']);
  } else if (bookingDate < today) {
    // Recent past - could be completed or cancelled
    status = randomElement(['completed', 'cancelled', 'confirmed']);
  } else if (bookingDate < addDays(today, 7)) {
    // Near future - likely confirmed or pending
    status = randomElement(['confirmed', 'pending', 'confirmed']);
  } else {
    // Far future - likely pending or confirmed
    status = randomElement(['pending', 'confirmed', 'pending']);
  }
  
  // Generate check-in and check-out dates
  let checkIn, checkOut;
  const stayDuration = randomInt(1, 7); // 1-7 nights
  
  if (category === 'rooms') {
    checkIn = new Date(bookingDate);
    checkOut = addDays(checkIn, stayDuration);
  } else if (category === 'cottages') {
    // Cottages can be single day or multi-day
    const isSingleDay = Math.random() > 0.5;
    if (isSingleDay) {
      checkIn = new Date(bookingDate);
      checkOut = new Date(bookingDate);
    } else {
      checkIn = new Date(bookingDate);
      checkOut = addDays(checkIn, stayDuration);
    }
  } else {
    // Function halls - single day events
    checkIn = new Date(bookingDate);
    checkOut = new Date(bookingDate);
  }
  
  // Generate guests
  const maxGuests = room.capacity || room.maxGuests || 4;
  const adults = randomInt(1, Math.min(maxGuests, 6));
  const children = randomInt(0, Math.min(maxGuests - adults, 3));
  const totalGuests = adults + children;
  
  // Calculate total amount
  const basePrice = room.price || 1500;
  let totalAmount;
  
  if (category === 'rooms') {
    totalAmount = basePrice * stayDuration;
  } else if (category === 'cottages') {
    if (checkIn.getTime() === checkOut.getTime()) {
      totalAmount = basePrice; // Single day
    } else {
      totalAmount = basePrice * stayDuration;
    }
  } else {
    // Function halls - flat rate
    totalAmount = basePrice;
  }
  
  // Payment status based on booking status
  let paymentStatus;
  if (status === 'completed' || status === 'confirmed') {
    paymentStatus = randomElement(['paid', 'paid', 'paid', 'pending']); // Mostly paid
  } else if (status === 'cancelled') {
    paymentStatus = randomElement(['refunded', 'refunded', 'pending', 'paid']);
  } else {
    paymentStatus = 'pending';
  }
  
  // Generate contact info
  const firstName = randomElement(firstNames);
  const lastName = randomElement(lastNames);
  const contactEmail = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`;
  const contactNumber = `09${randomInt(100000000, 999999999)}`;
  
  // Base booking data
  const booking = {
    userId: user.id,
    roomId: room.id || room.roomId,
    packageId: room.packageId || null,
    category: category,
    checkIn: admin.firestore.Timestamp.fromDate(checkIn),
    checkOut: admin.firestore.Timestamp.fromDate(checkOut),
    visitDate: admin.firestore.Timestamp.fromDate(checkIn),
    guests: {
      adults: adults,
      children: children,
      total: totalGuests
    },
    totalAmount: totalAmount,
    status: status,
    paymentStatus: paymentStatus,
    paymentMode: paymentStatus === 'paid' ? randomElement(paymentModes) : '',
    contactEmail: contactEmail,
    contactNumber: contactNumber,
    specialRequests: randomElement(specialRequests),
    createdAt: admin.firestore.Timestamp.fromDate(randomDate(addDays(bookingDate, -30), bookingDate)),
    updatedAt: admin.firestore.Timestamp.fromDate(randomDate(bookingDate, today)),
    bookingId: `BK${Date.now()}${index}${randomInt(1000, 9999)}`
  };
  
  // Add category-specific fields
  if (category === 'cottages') {
    booking.selectedCottages = [room.id || room.roomId];
    booking.cottageDates = [admin.firestore.Timestamp.fromDate(checkIn)];
    booking.usage_date = admin.firestore.Timestamp.fromDate(checkIn);
    booking.duration_type = checkIn.getTime() === checkOut.getTime() ? 'single' : 'multi';
    booking.start_time = '09:00';
    booking.end_time = '17:00';
  } else if (category === 'function-halls') {
    booking.hallId = room.id || room.roomId;
    booking.hallName = room.name;
    booking.eventName = `${randomElement(eventTypes)} - ${firstName} ${lastName}`;
    booking.eventType = randomElement(eventTypes);
    booking.setupType = randomElement(setupTypes);
    booking.decorationTheme = randomElement(decorationThemes);
    booking.organization = `${firstName} ${lastName} Events`;
    booking.soundSystemRequired = Math.random() > 0.3;
    booking.projectorRequired = Math.random() > 0.5;
    booking.cateringRequired = Math.random() > 0.4;
    booking.equipmentAddons = [];
    if (booking.soundSystemRequired) booking.equipmentAddons.push('Sound System');
    if (booking.projectorRequired) booking.equipmentAddons.push('Projector');
    if (booking.cateringRequired) booking.equipmentAddons.push('Catering');
    booking.startTime = '10:00';
    booking.endTime = '22:00';
  }
  
  return booking;
}

// =============================================================================
// MAIN FUNCTION
// =============================================================================

async function generateTestBookings(count = 50, clearExisting = false) {
  console.log('='.repeat(70));
  console.log('📅 Kina Resort - Test Booking Data Generator');
  console.log('='.repeat(70));
  console.log(`\n📊 Generating ${count} test bookings...\n`);
  
  try {
    // Clear existing bookings if requested
    if (clearExisting) {
      console.log('🗑️  Clearing existing bookings...');
      const existingBookings = await db.collection('bookings').get();
      const batch = db.batch();
      let deleteCount = 0;
      
      existingBookings.forEach((doc) => {
        batch.delete(doc.ref);
        deleteCount++;
        
        if (deleteCount % 500 === 0) {
          batch.commit();
        }
      });
      
      if (deleteCount % 500 !== 0) {
        await batch.commit();
      }
      
      console.log(`   ✓ Deleted ${deleteCount} existing bookings\n`);
    }
    
    // Fetch existing users
    console.log('👥 Fetching users from Firestore...');
    const usersSnapshot = await db.collection('users').limit(100).get();
    const users = [];
    usersSnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    
    if (users.length === 0) {
      console.error('❌ No users found in Firestore!');
      console.error('   Please create users first (sign up in the app or run create-users-from-auth.js)');
      process.exit(1);
    }
    console.log(`   ✓ Found ${users.length} users\n`);
    
    // Fetch existing rooms
    console.log('🏨 Fetching rooms from Firestore...');
    const roomsSnapshot = await db.collection('rooms').get();
    const rooms = [];
    roomsSnapshot.forEach((doc) => {
      rooms.push({ id: doc.id, ...doc.data() });
    });
    
    if (rooms.length === 0) {
      console.error('❌ No rooms found in Firestore!');
      console.error('   Please run seed-firestore.js first to create rooms');
      process.exit(1);
    }
    console.log(`   ✓ Found ${rooms.length} rooms\n`);
    
    // Fetch existing packages (optional)
    console.log('📦 Fetching packages from Firestore...');
    const packagesSnapshot = await db.collection('packages').get();
    const packages = [];
    packagesSnapshot.forEach((doc) => {
      packages.push({ id: doc.id, ...doc.data() });
    });
    console.log(`   ✓ Found ${packages.length} packages\n`);
    
    // Generate bookings
    console.log('🔄 Generating bookings...');
    const bookings = [];
    for (let i = 0; i < count; i++) {
      bookings.push(generateBooking(users, rooms, packages, i));
    }
    
    // Write to Firestore in batches
    console.log('💾 Writing bookings to Firestore...');
    const batch = db.batch();
    let batchCount = 0;
    let totalWritten = 0;
    
    for (const booking of bookings) {
      const docRef = db.collection('bookings').doc();
      batch.set(docRef, booking);
      batchCount++;
      totalWritten++;
      
      // Firestore batch limit is 500
      if (batchCount >= 500) {
        await batch.commit();
        console.log(`   ✓ Committed batch of ${batchCount} bookings`);
        batchCount = 0;
      }
    }
    
    if (batchCount > 0) {
      await batch.commit();
      console.log(`   ✓ Committed final batch of ${batchCount} bookings`);
    }
    
    // Statistics
    const statusCounts = {};
    const categoryCounts = {};
    bookings.forEach(booking => {
      statusCounts[booking.status] = (statusCounts[booking.status] || 0) + 1;
      categoryCounts[booking.category] = (categoryCounts[booking.category] || 0) + 1;
    });
    
    console.log('\n' + '='.repeat(70));
    console.log('✅ Test booking data generation completed!');
    console.log('='.repeat(70));
    console.log('\n📊 Summary:');
    console.log(`   • Total bookings generated: ${totalWritten}`);
    console.log('\n📈 Status breakdown:');
    Object.entries(statusCounts).forEach(([status, count]) => {
      console.log(`   • ${status}: ${count}`);
    });
    console.log('\n🏨 Category breakdown:');
    Object.entries(categoryCounts).forEach(([category, count]) => {
      console.log(`   • ${category}: ${count}`);
    });
    console.log('\n💡 Next steps:');
    console.log('   1. Check Firebase Console → Firestore Database → bookings collection');
    console.log('   2. Test admin dashboard - bookings should be visible');
    console.log('   3. Test reports - occupancy and revenue data should be available');
    console.log('   4. Test user bookings - users should see their bookings');
    console.log('');
    
  } catch (error) {
    console.error('\n❌ Generation failed:', error);
    console.error(error.stack);
    process.exit(1);
  }
}

// =============================================================================
// CLI ARGUMENT PARSING
// =============================================================================

let count = 50;
let clearExisting = false;

process.argv.forEach(arg => {
  if (arg.startsWith('--count=')) {
    count = parseInt(arg.split('=')[1], 10);
    if (isNaN(count) || count < 1) {
      console.error('❌ Invalid count. Must be a positive number.');
      process.exit(1);
    }
  } else if (arg === '--clear') {
    clearExisting = true;
  }
});

// Run if called directly
if (require.main === module) {
  generateTestBookings(count, clearExisting).then(() => {
    process.exit(0);
  }).catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { generateTestBookings, generateBooking };

