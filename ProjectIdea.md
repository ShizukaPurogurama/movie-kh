Build a modern responsive video streaming website focused on anime movies, series, and other video content.

Tech stack:
- Frontend: React + Vite
- Styling: Tailwind CSS
- Routing: React Router
- Backend services: Firebase
- Database: Firebase Realtime Database
- Auth: Firebase Authentication
- Storage: Firebase Storage for thumbnails, banners, and video files
- Hosting-ready structure

Important:
- Use Firebase Realtime Database for metadata only, such as users, categories, video info, watch history, favorites, comments, and ratings.
- Use Firebase Storage for actual video files and images.
- Do not store video binaries in Realtime Database.

Website requirements:

1. Public pages
- Home page with hero banner, trending anime, latest uploads, popular movies, and featured categories
- Browse page with filters by genre, type, year, language, and status
- Search page with live search results
- Details page for each anime/video with:
  - title
  - description
  - cover image
  - trailer
  - genres
  - release year
  - episode list if series
  - rating
  - related content
- Video player page with:
  - streaming player
  - episode selector
  - next/previous episode buttons
  - quality selector if possible
  - watch progress saving
- Category pages such as Movies, Series, Trending, New Releases

2. User features
- Sign up, login, logout with Firebase Authentication
- User profile page
- Continue watching section
- My list / favorites
- Watch history
- Like and rating system
- Comment section under each video
- Optional dark/light mode

3. Admin features
- Admin dashboard
- Add, edit, delete videos
- Add categories and genres
- Upload thumbnail/banner/video to Firebase Storage
- Save metadata to Firebase Realtime Database
- Manage users, comments, and featured content

4. Firebase Realtime Database structure
Create a clean scalable schema like:
- users
- videos
- categories
- genres
- episodes
- comments
- ratings
- watchHistory
- favorites
- featured
- banners

Example data ideas:
- users/{userId}
- videos/{videoId}
- episodes/{videoId}/{episodeId}
- comments/{videoId}/{commentId}
- watchHistory/{userId}/{videoId}
- favorites/{userId}/{videoId}

5. UI/UX requirements
- Clean modern streaming platform design
- Mobile-first and fully responsive
- Sticky navbar
- Attractive hero section
- Horizontal content sliders
- Video cards with hover effects
- Smooth transitions and loading skeletons
- Professional color palette, anime-friendly style
- Good empty states and error handling

6. Technical requirements
- Organize code into reusable components
- Use environment variables for Firebase config
- Use protected routes for admin and logged-in users
- Use Firebase listeners to fetch realtime updates
- Add form validation
- Add loading states and toast notifications
- Include sample seed data
- Keep code clean, production-style, and well-structured

7. Deliverables
- Full project folder structure
- All React pages and components
- Firebase config setup
- Realtime Database integration
- Firebase Storage upload integration
- Authentication flow
- Example database schema
- Instructions for setup and deployment

Also generate:
- sample anime/video dataset
- example admin credentials placeholder
- README with setup steps
- notes on how to connect Firebase Realtime Database and Firebase Storage

Make the app look polished like a real streaming platform.




// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZfu8WCxAQIM_2Vb-WGY5SCuRdMaMP4zk",
  authDomain: "movie-kh-dab6e.firebaseapp.com",
  databaseURL: "https://movie-kh-dab6e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "movie-kh-dab6e",
  storageBucket: "movie-kh-dab6e.firebasestorage.app",
  messagingSenderId: "227048296292",
  appId: "1:227048296292:web:1bb4fe32eabd371e353471"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

realtime firebasebase database
https://movie-kh-dab6e-default-rtdb.asia-southeast1.firebasedatabase.app/