# Content Upload System - Angular 20 + Firebase

A modern content management system built with Angular 20 and Firebase, featuring a sophisticated data table interface for managing video, audio, and image uploads with real-time storage integration.

## Features

- ✅ Dark-themed sidebar navigation
- ✅ Material Design components
- ✅ Data table with sorting and pagination
- ✅ Multi-select functionality
- ✅ Firebase Firestore integration
- ✅ Responsive filters and search
- ✅ Status toggles and action buttons
- ✅ Tab-based content organization

## Prerequisites

- Angular CLI (`npm install -g @angular/cli`)
- Firebase account

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Navigate to Project Settings → General
4. Scroll down to "Your apps" and click the web icon (</>)
5. Register your app and copy the Firebase configuration
6. **Create a Firestore Database:**
   - Go to Firestore Database in the left menu
   - Click "Create database"
   - Start in test mode (you can configure security rules later)
   - Choose your region
7. **Enable Firebase Storage:**
   - Go to Storage in the left menu
   - Click "Get Started"
   - Start in test mode
   - Choose your region (same as Firestore for better performance)

**Important: Security Rules**

For development, you can use these test rules ( NOT for production):

**Firestore Rules:**
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // Development only
    }
  }
}
```

**Storage Rules:**
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true; // Development only
    }
  }
}
```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Firebase:**
   
   Open `src/environments/environment.ts` and replace with your Firebase config:
   ```typescript
   export const environment = {
     production: false,
     firebase: {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
     }
   };
   ```

3. **Run the application:**
   ```bash
   ng serve
   ```

4. **Open browser:**
   Navigate to `http://localhost:4200/`

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── video.model.ts          # Video interface
│   ├── services/
│   │   └── video.service.ts
│   │   └── upload.service.ts       # Firebase service
│   ├── app.ts            # Main component
│   ├── app.html          # Template
│   └── app.scss          # Styles
├── environments/
│   └── environment.ts              # Firebase config
└── main.ts                         # Bootstrap file
```

## Firebase Data Structure

The app uses a `videos` collection in Firestore with the following structure:

```javascript
{
  title: string,
  duration: string,
  size: number,
  status: 'Visible' | 'Hidden',
  converted: boolean,
  tags: string[],
  uploadedAt: Date,
  thumbnailUrl: string,
  videoUrl: string,
  category: string
}
```

## Adding Sample Data

You can add sample data directly in Firestore Console or use the upload functionality in the app.

## Customization

### Colors
- Primary color: `#2196f3` (Blue)
- Sidebar gradient: `#1a1a2e` to `#0f0f1e`

### Logo
Replace the placeholder in the sidebar with your logo:
- Update the `mat-icon` in the `.logo` section of the template
- Or add an `<img>` tag pointing to your logo asset

### User Avatar
Add user avatar image to `src/assets/user-avatar.jpg`

### Default Thumbnail
Add default thumbnail to `src/assets/default-thumbnail.jpg`

## Available Scripts

- `npm start` - Run development server
- `npm run build` - Build for production
- `npm run watch` - Build and watch for changes

## Features Implemented ✅

- ✅ File upload with real-time progress tracking
- ✅ Firebase Storage integration for actual file uploads
- ✅ Firebase Firestore for metadata storage
- ✅ Dark-themed responsive sidebar
- ✅ Material Design data table with sorting
- ✅ Multi-select functionality with bulk actions
- ✅ Advanced filtering (search, visibility, content type, date)
- ✅ Real-time data updates from Firestore
- ✅ Tab navigation (Video/Audio/Image)

## Features to Enhance

- [ ] Video duration extraction from uploaded files
- [ ] Automatic thumbnail generation
- [ ] User authentication with Firebase Auth
- [ ] Advanced search with Algolia or Firestore queries
- [ ] Video preview modal
- [ ] Export to CSV/Excel functionality
- [ ] Drag-and-drop file upload
- [ ] Video conversion status tracking

## Technologies Used

- **Angular 20** - Latest Angular framework with standalone components
- **Angular Material 20** - Material Design UI components
- **Firebase 11** - Backend services
  - **Firestore** - NoSQL database for metadata
  - **Storage** - File storage for videos and thumbnails
- **RxJS** - Reactive programming
- **TypeScript 5.7** - Type-safe JavaScript
- **SCSS** - Advanced styling


## Support

For issues or questions, please create an issue in the repository.
