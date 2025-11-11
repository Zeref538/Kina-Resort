#!/usr/bin/env node

/**
 * Script to create Firestore user documents from Firebase Auth users
 * and optionally set one as admin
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
const auth = admin.auth();

async function createUsersFromAuth() {
  console.log('='.repeat(70));
  console.log('👥 Creating Firestore User Documents from Firebase Auth');
  console.log('='.repeat(70));

  try {
    // Get all users from Firebase Auth
    const listUsersResult = await auth.listUsers();
    const users = listUsersResult.users;

    if (users.length === 0) {
      console.log('\n⚠️  No users found in Firebase Authentication');
      console.log('   Please sign in to your app first, then run this script again.');
      return;
    }

    console.log(`\n📋 Found ${users.length} user(s) in Firebase Auth:`);
    users.forEach((user, index) => {
      console.log(`   ${index + 1}. ${user.email || user.uid} (${user.uid})`);
    });

    // Process each user
    const created = [];
    const updated = [];
    const errors = [];

    for (const authUser of users) {
      try {
        const userRef = db.collection('users').doc(authUser.uid);
        const userDoc = await userRef.get();

        // Extract name from displayName
        const nameParts = (authUser.displayName || '').split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';

        const userData = {
          email: authUser.email || '',
          firstName,
          lastName,
          displayName: authUser.displayName || '',
          emailVerified: authUser.emailVerified || false,
          userType: 'customer', // Default, will be updated if admin
          role: 'customer',
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          memberSince: authUser.metadata.creationTime 
            ? admin.firestore.Timestamp.fromDate(
                authUser.metadata.creationTime instanceof Date 
                  ? authUser.metadata.creationTime 
                  : new Date(authUser.metadata.creationTime)
              )
            : admin.firestore.FieldValue.serverTimestamp(),
          loyaltyPoints: 0,
          totalBookings: 0,
          avatar_url: authUser.photoURL || ''
        };

        if (userDoc.exists) {
          // Update existing user (preserve userType if already set)
          const existingData = userDoc.data();
          if (existingData.userType === 'admin' || existingData.role === 'admin') {
            userData.userType = 'admin';
            userData.role = 'admin';
          }
          
          await userRef.update({
            ...userData,
            createdAt: existingData.createdAt || admin.firestore.FieldValue.serverTimestamp()
          });
          updated.push({ email: authUser.email, uid: authUser.uid });
          console.log(`   ✓ Updated: ${authUser.email || authUser.uid}`);
        } else {
          // Create new user
          await userRef.set(userData);
          created.push({ email: authUser.email, uid: authUser.uid });
          console.log(`   ✓ Created: ${authUser.email || authUser.uid}`);
        }
      } catch (error) {
        errors.push({ email: authUser.email, uid: authUser.uid, error: error.message });
        console.error(`   ✗ Error processing ${authUser.email || authUser.uid}:`, error.message);
      }
    }

    // Summary
    console.log('\n' + '='.repeat(70));
    console.log('✅ User creation completed!');
    console.log('='.repeat(70));
    console.log(`\n📊 Summary:`);
    console.log(`   • Created: ${created.length}`);
    console.log(`   • Updated: ${updated.length}`);
    console.log(`   • Errors: ${errors.length}`);

    if (created.length > 0 || updated.length > 0) {
      console.log('\n💡 To set a user as admin:');
      console.log('   1. Go to Firebase Console → Firestore Database');
      console.log('   2. Open the "users" collection');
      console.log('   3. Click on the user document you want to make admin');
      console.log('   4. Edit the document and set:');
      console.log('      - userType: "admin"');
      console.log('      - role: "admin"');
      console.log('   5. Save the document');
      console.log('   6. Sign out and sign back in on your app');
      console.log('   7. The admin panel will be accessible at /#/admin');
    }

    if (errors.length > 0) {
      console.log('\n⚠️  Errors encountered:');
      errors.forEach(err => {
        console.log(`   • ${err.email || err.uid}: ${err.error}`);
      });
    }

  } catch (error) {
    console.error('\n❌ Error:', error);
    process.exit(1);
  }
}

// Run the script
createUsersFromAuth()
  .then(() => {
    console.log('\n✅ Script completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Script failed:', error);
    process.exit(1);
  });

