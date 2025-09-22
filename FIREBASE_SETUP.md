# 🔥 Firebase Setup Guide for E-Learning Platform

This guide will walk you through setting up Firebase for your multimedia course platform.

## 📋 Prerequisites

- Node.js installed on your machine
- A Google account for Firebase
- Your React application ready (already done!)

## Phase 1: Firebase Project Creation

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `multimedia-course-platform` (or your preferred name)
4. Choose whether to enable Google Analytics (recommended: Yes)
5. Follow the setup wizard to completion

### Step 2: Register Your Web App

1. In your Firebase project dashboard, click the web icon (`</>`)
2. Give your app a nickname: `multimedia-course-app`
3. Check "Also set up Firebase Hosting" (we'll use this later)
4. Click "Register app"
5. **Copy the firebaseConfig object** - you'll need this next!

### Step 3: Update Firebase Configuration

1. Open `src/firebase.ts` in your project
2. Replace the placeholder config with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id", 
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### Step 4: Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** authentication
3. Enable **Google** authentication
4. For Google auth, you may need to add your domain to authorized domains

## Phase 2: Firestore Database Setup

### Step 1: Initialize Firestore

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** (we'll add security rules later)
4. Choose your preferred location (closest to your users)

### Step 2: Install Dependencies and Seed Database

1. Install the additional TypeScript dependencies:
```bash
npm install typescript tsx --save-dev
```

2. Update the seed script configuration in `scripts/seed.ts`:
   - Replace the Firebase config with your actual config (same as in Step 3 above)

3. Run the database seeding script:
```bash
npm run seed
```

You should see output like:
```
Starting database seeding...
Course document created
Module Introduction to Multimedia created
4 lessons created for Introduction to Multimedia
...
✅ Database seeding completed successfully!
```

### Step 3: Verify Database Structure

In Firebase Console > Firestore Database, you should see:
- `courses` collection with your course document
- Nested `modules` subcollections
- Nested `lessons` subcollections under each module

## Phase 3: Firebase Storage (Optional)

If you want to upload your own video files:

1. Go to **Storage** in Firebase Console
2. Click **Get started**
3. Start in test mode
4. Create folders: `/videos`, `/slides`, `/images`
5. Upload your multimedia content
6. Copy the download URLs to update in your seed script

## Phase 4: Test Your Setup

1. Start your development server:
```bash
npm run dev
```

2. Test the authentication:
   - Try signing up with email/password
   - Try signing in with Google
   - Verify users appear in Authentication > Users

3. Test the course data:
   - Navigate through the course modules
   - Check that lessons load properly
   - Verify video URLs work

## 🔧 Troubleshooting

### Common Issues:

**Authentication not working:**
- Check your Firebase config is correct
- Verify authentication methods are enabled
- Check browser console for errors

**Database not loading:**
- Verify Firestore is in test mode
- Check that the seed script ran successfully
- Look for network errors in browser dev tools

**Videos not loading:**
- The sample videos use Google's demo URLs
- For production, upload your own videos to Firebase Storage
- Update the videoUrl fields in your seed data

## 🚀 Ready for Development

Your Firebase integration is now complete! The application includes:

✅ **Authentication System**
- Email/password registration and login
- Google OAuth integration
- User session management

✅ **Course Data Management**
- Complete course structure in Firestore
- 5 modules with 30+ lessons
- Quiz data and lesson slides

✅ **Progress Tracking**
- User progress stored in Firestore
- Lesson completion tracking
- Course progress calculation

✅ **Real-time Data**
- Firebase real-time listeners
- Automatic UI updates
- Offline support

## 📁 Project Structure

```
src/
├── firebase.ts              # Firebase configuration
├── hooks/
│   └── useAuth.ts           # Authentication hook
├── services/
│   ├── authService.ts       # Authentication functions
│   └── courseService.ts     # Course data functions
└── components/
    ├── HomePage.tsx         # Updated with Firebase auth
    ├── Dashboard.tsx        # User dashboard
    ├── CoursePage.tsx       # Course modules view
    └── LessonPlayer.tsx     # Video lesson player

scripts/
├── seed.js                  # Database seeding (JavaScript)
└── seed.ts                  # Database seeding (TypeScript)
```

## 🎯 Next Steps

Now you can:
1. Customize the course content in the seed script
2. Add your own videos and multimedia content
3. Implement additional features like certificates, discussions, etc.
4. Deploy to Firebase Hosting (see Phase 4 in the main plan)

## 🆘 Need Help?

If you encounter issues:
1. Check the browser console for error messages
2. Verify your Firebase configuration
3. Ensure all dependencies are installed
4. Check that Firestore is in test mode

Happy coding! 🚀