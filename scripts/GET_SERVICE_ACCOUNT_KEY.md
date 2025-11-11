# How to Get Firebase Service Account Key

## Step-by-Step Instructions

### 1. Go to Firebase Console
- Visit: https://console.firebase.google.com/
- Select your project: **Kina Resort Reservation**

### 2. Navigate to Project Settings
- Click the **gear icon** (⚙️) next to "Project Overview"
- Select **Project Settings**

### 3. Go to Service Accounts Tab
- Click on the **Service Accounts** tab
- You'll see a section titled "Firebase Admin SDK"

### 4. Generate New Private Key
- Click the **"Generate New Private Key"** button
- A warning dialog will appear - click **"Generate Key"**
- A JSON file will be downloaded automatically

### 5. Save the File
- Save the downloaded file as: `serviceAccountKey.json`
- Place it in the `scripts/` directory:
  ```
  scripts/
    ├── serviceAccountKey.json  ← Place it here
    ├── seed-firestore.js
    └── migrate-data.js
  ```

## File Structure
The `serviceAccountKey.json` file should look like this:

```json
{
  "type": "service_account",
  "project_id": "kina-resort-reservation-ae796",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@kina-resort-reservation-ae796.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "...",
  "universe_domain": "googleapis.com"
}
```

## Security Warning
⚠️ **IMPORTANT**: Never commit this file to Git!
- Add `serviceAccountKey.json` to `.gitignore`
- Keep it secure and private
- This key has full admin access to your Firebase project

## Verify Setup
After placing the file, verify it's in the correct location:

```bash
cd scripts
ls serviceAccountKey.json
```

You should see the file listed.

## Next Steps
Once you have the service account key:

1. **Install dependencies:**
   ```bash
   cd scripts
   npm install firebase-admin
   ```

2. **Run the seed script:**
   ```bash
   node seed-firestore.js
   ```

## Troubleshooting

### Error: "Cannot find module 'firebase-admin'"
```bash
cd scripts
npm install firebase-admin
```

### Error: "serviceAccountKey.json not found"
- Make sure the file is in the `scripts/` directory
- Check the file name is exactly `serviceAccountKey.json` (case-sensitive)

### Error: "Permission denied"
- Make sure your service account has **Editor** or **Owner** role
- Check Firebase Console → IAM & Admin → Service Accounts

