# 📜 Scripts Directory

This directory contains utility scripts for managing the Kina Resort Firebase database.

## 📋 Available Scripts

### 1. `seed-firestore.js`
**Purpose**: Seed Firestore with initial rooms and packages data.

**Usage**:
```bash
npm run seed
# or
node scripts/seed-firestore.js
```

**What it does**:
- Creates sample rooms (Standard, Deluxe, Cottages, Function Halls)
- Creates sample packages for each room type
- Uses existing room IDs to maintain consistency

**Prerequisites**:
- `scripts/serviceAccountKey.json` must exist
- Firebase Admin SDK installed (`npm install firebase-admin`)

---

### 2. `generate-test-bookings.js`
**Purpose**: Generate realistic test booking data for testing the booking system and admin dashboard.

**Usage**:
```bash
# Generate 50 bookings (default)
npm run generate-bookings

# Generate specific number of bookings
node scripts/generate-test-bookings.js --count=100

# Clear existing bookings and generate new ones
npm run generate-bookings:clear
# or
node scripts/generate-test-bookings.js --count=50 --clear
```

**Options**:
- `--count=N` - Number of bookings to generate (default: 50)
- `--clear` - Clear all existing bookings before generating new ones

**What it does**:
- Fetches existing users and rooms from Firestore
- Generates realistic bookings with:
  - Various statuses (pending, confirmed, cancelled, completed)
  - Different categories (rooms, cottages, function-halls)
  - Realistic date ranges (past, present, future)
  - Proper guest counts and pricing
  - Category-specific fields (cottage dates, function hall details)
  - Payment statuses and modes
  - Contact information

**Prerequisites**:
- `scripts/serviceAccountKey.json` must exist
- Users must exist in Firestore (sign up in app or run `create-users-from-auth.js`)
- Rooms must exist (run `seed-firestore.js` first)

**Example Output**:
```
📅 Kina Resort - Test Booking Data Generator
======================================================================

📊 Generating 50 test bookings...

👥 Fetching users from Firestore...
   ✓ Found 5 users

🏨 Fetching rooms from Firestore...
   ✓ Found 5 rooms

📦 Fetching packages from Firestore...
   ✓ Found 4 packages

🔄 Generating bookings...
💾 Writing bookings to Firestore...
   ✓ Committed final batch of 50 bookings

✅ Test booking data generation completed!

📊 Summary:
   • Total bookings generated: 50

📈 Status breakdown:
   • pending: 15
   • confirmed: 12
   • cancelled: 10
   • completed: 13

🏨 Category breakdown:
   • rooms: 20
   • cottages: 18
   • function-halls: 12
```

---

### 3. `create-users-from-auth.js`
**Purpose**: Create Firestore user documents from Firebase Authentication users.

**Usage**:
```bash
node scripts/create-users-from-auth.js
```

**What it does**:
- Fetches all users from Firebase Authentication
- Creates corresponding documents in Firestore `users` collection
- Provides instructions for setting a user as admin

**Prerequisites**:
- `scripts/serviceAccountKey.json` must exist
- Users must exist in Firebase Authentication (sign up in app first)

---

## 🔧 Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Get Service Account Key
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `kina-resort-reservation-ae796`
3. Go to **Project Settings** → **Service Accounts**
4. Click **Generate New Private Key**
5. Save the JSON file as `scripts/serviceAccountKey.json`

⚠️ **Important**: Never commit `serviceAccountKey.json` to version control!

### 3. Run Scripts in Order
```bash
# 1. Seed rooms and packages
npm run seed

# 2. Create user documents (if needed)
node scripts/create-users-from-auth.js

# 3. Generate test bookings
npm run generate-bookings
```

---

## 📊 Data Structure

### Booking Document Structure
```javascript
{
  bookingId: "BK1234567890",
  userId: "user-uid",
  roomId: "room-01",
  packageId: "standard-room-package",
  category: "rooms", // or "cottages", "function-halls"
  checkIn: Timestamp,
  checkOut: Timestamp,
  visitDate: Timestamp,
  guests: {
    adults: 2,
    children: 1,
    total: 3
  },
  totalAmount: 4500,
  status: "confirmed", // pending, confirmed, cancelled, completed
  paymentStatus: "paid", // pending, paid, refunded
  paymentMode: "credit_card",
  contactEmail: "user@example.com",
  contactNumber: "09123456789",
  specialRequests: "Late check-in requested",
  createdAt: Timestamp,
  updatedAt: Timestamp,
  
  // Cottage-specific fields
  selectedCottages: ["cottage-01"],
  cottageDates: [Timestamp],
  usage_date: Timestamp,
  duration_type: "single" | "multi",
  start_time: "09:00",
  end_time: "17:00",
  
  // Function hall-specific fields
  hallId: "hall-01",
  hallName: "Function Hall",
  eventName: "Wedding - John Doe",
  eventType: "Wedding",
  setupType: "Banquet Style",
  decorationTheme: "Tropical",
  organization: "John Doe Events",
  soundSystemRequired: true,
  projectorRequired: false,
  cateringRequired: true,
  equipmentAddons: ["Sound System", "Catering"],
  startTime: "10:00",
  endTime: "22:00"
}
```

---

## 🎯 Use Cases

### Testing Admin Dashboard
```bash
# Generate 100 bookings with various statuses
node scripts/generate-test-bookings.js --count=100
```
This will populate the admin dashboard with:
- Booking management table
- Revenue reports
- Occupancy reports
- Status filters

### Testing User Bookings
```bash
# Generate bookings for existing users
node scripts/generate-test-bookings.js --count=30
```
Users will see their bookings in:
- My Bookings page
- Dashboard
- Booking history

### Testing Reports
```bash
# Generate bookings across different date ranges
node scripts/generate-test-bookings.js --count=200
```
This provides data for:
- Occupancy reports (last 30 days, this month, etc.)
- Revenue reports
- Date range filters

### Fresh Start
```bash
# Clear all bookings and generate new test data
npm run generate-bookings:clear --count=50
```

---

## ⚠️ Important Notes

1. **Service Account Key**: Keep `serviceAccountKey.json` secure and never commit it to Git
2. **Data Overwrite**: Using `--clear` will delete ALL existing bookings
3. **User Requirements**: Users must exist in Firestore before generating bookings
4. **Room Requirements**: Rooms must exist before generating bookings
5. **Date Ranges**: Generated bookings span from 90 days ago to 90 days in the future

---

## 🐛 Troubleshooting

### Error: "serviceAccountKey.json not found"
- Download the service account key from Firebase Console
- Save it as `scripts/serviceAccountKey.json`

### Error: "No users found in Firestore"
- Sign up users in the app first, OR
- Run `create-users-from-auth.js` to sync Auth users to Firestore

### Error: "No rooms found in Firestore"
- Run `npm run seed` first to create rooms and packages

### Error: "Cannot find module 'firebase-admin'"
- Run `npm install firebase-admin` in the project root

---

## 📝 Script Development

When creating new scripts:
1. Use Firebase Admin SDK for server-side operations
2. Include proper error handling
3. Provide clear console output
4. Support CLI arguments for flexibility
5. Add to `package.json` scripts for easy access
6. Document in this README

---

*Last updated: $(Get-Date -Format "yyyy-MM-dd")*

