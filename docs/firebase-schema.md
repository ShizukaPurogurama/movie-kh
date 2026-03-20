# Firebase Realtime Database Schema

Use Realtime Database for all application metadata and store direct media URLs inside the records.

## Top-level paths

```text
users/{userId}
videos/{videoId}
categories/{categoryId}
genres/{genreId}
episodes/{videoId}/{episodeId}
comments/{videoId}/{commentId}
ratings/{videoId}/{userId}
watchHistory/{userId}/{videoId}
favorites/{userId}/{videoId}
featured/{section}/{itemId}
banners/{bannerId}
```

## Path notes

- `users/{userId}`
  - profile fields, role, avatar, plan, bio, createdAt
- `videos/{videoId}`
  - title, slug, description, type, year, language, status, categoryIds, genres, trailerUrl, thumbnailUrl, bannerUrl, streamUrl
- `episodes/{videoId}/{episodeId}`
  - episode number, title, description, duration, streamUrl, quality variants
- `comments/{videoId}/{commentId}`
  - userId, displayName, avatar, body, createdAt
- `ratings/{videoId}/{userId}`
  - numeric rating per viewer per title
- `watchHistory/{userId}/{videoId}`
  - episodeId, progress, positionSeconds, durationSeconds, updatedAt
- `favorites/{userId}/{videoId}`
  - addedAt and denormalized ids
- `featured`
  - curated hero slots, rails, or spotlight groups
- `banners`
  - hero banner copy and banner-to-video relations

## Important constraint

Do not store raw binaries in Realtime Database.

- Store metadata in Realtime Database.
- Save direct media URLs in Realtime Database records.
- Those URLs can point to Firebase Storage, a CDN, or any public host.
- The admin panel no longer uploads files directly.

## Runtime sample data

Reference sample data is available in `src/data/seed.js`.
