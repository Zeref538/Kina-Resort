# Quick Setup Guide - Seed Firestore Database

## Step 1: Get Service Account Key

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **Kina Resort Reservation**
3. Click **⚙️ Settings** → **Project Settings**
4. Go to **Service Accounts** tab
5. Click **Generate New Private Key**
6. Save the downloaded file as: `scripts/serviceAccountKey.json`

## Step 2: Install Dependencies

```bash
cd scripts
npm install firebase-admin
```

## Step 3: Run Seed Script

```bash
node seed-firestore.js
```

## Expected Output

```
======================================================================
🌴 Kina Resort - Firestore Database Seeding
======================================================================

📦 Seeding rooms...
   ✓ Committed batch of 5 documents
✅ Seeded 5 documents to rooms

📦 Seeding packages...
   ✓ Committed batch of 4 documents
✅ Seeded 4 documents to packages

======================================================================
✅ Database seeding completed successfully!
======================================================================

📊 Summary:
   • Rooms: 5
   • Packages: 4

💡 Next steps:
   1. Check Firebase Console → Firestore Database
   2. Verify collections: rooms, packages
   3. Test your app - rooms and packages should now be visible!
```

## Verify in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select **Kina Resort Reservation**
3. Go to **Firestore Database** → **Data** tab
4. You should see:
   - `rooms` collection with 5 documents
   - `packages` collection with 4 documents

## Troubleshooting

### Error: "serviceAccountKey.json not found"
- Make sure the file is in `scripts/` directory
- File name must be exactly `serviceAccountKey.json`

### Error: "Cannot find module 'firebase-admin'"
```bash
cd scripts
npm install firebase-admin
```

### Error: "Permission denied"
- Make sure service account has **Editor** or **Owner** role
- Check Firebase Console → IAM & Admin

## Security Note

⚠️ **Never commit `serviceAccountKey.json` to Git!**
- It's already added to `.gitignore`
- This file has full admin access to your Firebase project
- Keep it secure and private

