# Assets Directory

This folder contains all image assets extracted from Stitch design files.

## Image Inventory

**Total Images Found**: 136
- **Google-hosted images**: 135 (from lh3.googleusercontent.com)
- **Other CDN**: 1 (Tailwind CSS CDN)

## Image Categories

### 1. Avatars & Profile Pictures (70%)
- **User profiles**: ~10 images
- **Consultants**: ~7 images
- **Students**: ~6 images
- **Teachers**: ~6 images
- **Administrators**: ~4 images

**Location**: Will be stored in `/assets/avatars/`

### 2. Logos & Branding (11%)
- University logos
- Company logos
- VMG branding
- Educational icons

**Location**: Will be stored in `/assets/logos/`

### 3. Locations & Buildings (11%)
- Campus buildings
- City skylines (Tokyo, Seoul, Sydney)
- Office spaces
- Classrooms

**Location**: Will be stored in `/assets/locations/`

### 4. Professional Images (6%)
- Teachers/educators
- Healthcare workers
- Industrial workers
- Various professionals

**Location**: Will be stored in `/assets/professionals/`

### 5. Cultural & Geographic (2%)
- Country flags (USA, UK, Australia, Canada)
- Landmarks
- Natural scenery

**Location**: Will be stored in `/assets/cultural/`

## Usage

### Current Implementation
The app currently uses **UI Avatars API** for generating placeholder avatars dynamically:

```typescript
import { generateAvatar } from '@/lib/avatars';

const avatar = generateAvatar({
  name: 'Nguyễn Văn A',
  background: '137fec',
  color: 'fff'
});
```

### Downloading Images

To download all images from Google CDN:

```bash
npm run download-assets
```

This will:
1. Extract all image URLs from HTML files
2. Download images to organized folders
3. Create a manifest.json with metadata

### Image URLs

All extracted image URLs are saved in: `/assets/image-urls.txt`

## Notes

- All Google-hosted images are from `lh3.googleusercontent.com/aida-public/`
- Images are web-optimized and support multiple resolutions
- Current implementation uses avatar generators for demo purposes
- Original design files use these images for realism

## License

Images from Stitch designs may be subject to copyright. For production use:
1. Replace with properly licensed images
2. Use custom photography
3. Use stock photo services (Unsplash, Pexels, etc.)
