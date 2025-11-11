# Firebase Configuration Script
# Sets environment variables for Cloud Functions

# Usage:
# Run these commands to set configuration:

# Weatherstack API Key
firebase functions:config:set weatherstack.api_key="YOUR_API_KEY_HERE"

# Email configuration (if using custom SMTP)
firebase functions:config:set email.smtp_host="smtp.gmail.com"
firebase functions:config:set email.smtp_port="587"
firebase functions:config:set email.user="your-email@gmail.com"
firebase functions:config:set email.password="your-app-password"
firebase functions:config:set email.from="Kina Resort <noreply@kinaresort.com>"

# Application URLs
firebase functions:config:set app.url="https://kina-resort-reservation-ae796.web.app"
firebase functions:config:set app.name="Kina Resort Reservation System"

# Admin configuration
firebase functions:config:set admin.emails="admin@kinaresort.com,manager@kinaresort.com"

# Feature flags
firebase functions:config:set features.analytics="true"
firebase functions:config:set features.notifications="true"
firebase functions:config:set features.email_verification="true"

# View current configuration
# firebase functions:config:get

# Deploy after setting config
# firebase deploy --only functions

