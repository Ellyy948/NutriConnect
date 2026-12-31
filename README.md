# NutriConnect

A community wellness platform for discovering healthy recipes, finding local health and nutrition events, and connecting with people interested in healthy living.

## Demo Video

[Watch the NutriConnect demo](https://tinyurl.com/m/4psv2wx7)

## Overview

NutriConnect brings community recipes and wellness events together in one web app. Visitors can explore recipes and events, view event locations on a map. Registered users can share recipes, book events, and manage their bookings, while administrators manage users and events and review platform reports.

The application is built with Vue 3 and Vite. Firebase Authentication handles sign-in, and Cloud Firestore stores users, recipes, events, and appointments. Firebase Cloud Functions support contact emails, recipe review moderation, and recipe counts.

## Key Features

- **Community Recipes:** Browse recipe listings and details, and let signed-in users add recipes.
- **Wellness Events:** Explore searchable event listings, view event details and locations, and book event sessions.
- **Booking Management:** Save event bookings to a user's account and check for duplicate bookings and schedule conflicts.
- **Account Access:** Register and sign in with Firebase Authentication, then manage a profile and personal bookings.
- **Maps and Search:** View event locations with Mapbox and search recipes and events.
- **Admin Dashboard:** Review dashboard charts, manage users and events, and export user and event reports as CSV or PDF.
- **Contact and Review Tools:** Send contact form emails through SendGrid and automatically flag inappropriate recipe reviews.

## Tech Stack

### Frontend

- **Framework:** Vue 3
- **Build Tool:** Vite
- **Routing:** Vue Router
- **Styling and Components:** Bootstrap 5, PrimeVue, PrimeIcons, and custom CSS
- **Maps:** Mapbox GL JS
- **Charts and Calendars:** Chart.js and FullCalendar
- **Reports:** jsPDF and jsPDF-AutoTable

### Backend

- **Authentication:** Firebase Authentication
- **Database:** Cloud Firestore
- **Serverless API and Events:** Firebase Cloud Functions for contact email, recipe counts, and review moderation
- **Email:** SendGrid
- **Standalone Server:** Node.js and Express (`server.js`)

### DevOps

- **Frontend Hosting and Deployment:** Cloudflare
- **Backend Services:** Firebase
- **Functions Runtime:** Node.js 22
- **Frontend Runtime:** Node.js 20.19 or later, or Node.js 22.12 or later
- **Configuration:** Firebase project configuration and Vite environment variables, including the Mapbox access token
- **Functions Deployment:** Firebase CLI

## Project Structure

```text
NutriConnect/
├── functions/
│   ├── index.js             # Firebase Cloud Functions
│   └── package.json         # Functions dependencies and scripts
├── public/                  # Static assets
├── src/
│   ├── assets/              # Styles, images, and local data
│   ├── components/          # Shared and admin UI components
│   ├── firebase/
│   │   └── init.js          # Firebase client setup
│   ├── router/              # Application and admin routes
│   ├── utils/               # Shared utilities and report exports
│   ├── views/               # Recipe, event, account, and admin pages
│   ├── App.vue              # Root Vue component
│   └── main.js              # Application entry point
├── firestore.rules          # Firestore access rules
├── firebase.json            # Firebase project configuration
├── package.json             # Frontend dependencies and scripts
└── vite.config.js           # Vite configuration
```

### Architecture Flow

1. Cloudflare hosts the Vite-built Vue application, and Vue Router displays public, account, and admin views.
2. Users authenticate with Firebase Authentication; the app reads and writes recipes, events, profiles, and appointment records in Cloud Firestore.
3. Mapbox displays event locations, while the app provides recipe and event search and event booking.
4. Firebase Cloud Functions handle contact email delivery through SendGrid, count recipes, and moderate new recipe ratings.
5. Administrators use dashboard views to manage users and events, view reports, and export report data.

## Supported Support Topics

NutriConnect focuses on these community health and nutrition areas:

- **Healthy recipes:** Discover and share community recipes.
- **Wellness events:** Find local workshops, seminars, and community gatherings.
- **Event bookings:** Reserve a place at an event and review personal bookings.
- **Healthy living information:** Explore wellness and nutrition information presented by the app.
- **Community participation:** Create an account, manage a profile, and contribute recipes and reviews.
