# Assets Guide - VMG CRM Demo

## Overview

This guide explains how images and assets are managed in the VMG CRM demo application.

## Current Implementation

### Avatar Generation
We use **UI Avatars API** to generate user avatars dynamically based on names:

```typescript
// Generate avatar URL
const avatar = `https://ui-avatars.com/api/?name=Nguyễn+Văn+A&background=137fec&color=fff&rounded=true`;
```

**Benefits:**
- ✅ No image storage needed
- ✅ Consistent design
- ✅ Automatic initials from names
- ✅ Customizable colors
- ✅ Works offline-first

### Helper Functions

Located in `/lib/avatars.ts`:

```typescript
import { generateAvatar, getVietNameAvatar } from '@/lib/avatars';

// Generate custom avatar
const avatar1 = generateAvatar({
  name: 'Nguyễn Văn A',
  background: '137fec',
  color: 'fff'
});

// Get Vietnamese name avatar with auto-color
const avatar2 = getVietNameAvatar(0); // Nguyễn Văn A
const avatar3 = getVietNameAvatar(1); // Trần Thị B
```

## Original Design Assets

### Extracted from Stitch Designs

**Total**: 136 unique images

| Category | Count | Examples |
|----------|-------|----------|
| Avatars/Profiles | 94 | User photos, consultant headshots |
| Logos | 15 | University logos, company brands |
| Locations | 15 | Campus buildings, city skylines |
| Professionals | 8 | Teachers, workers, healthcare |
| Cultural | 4 | Flags, landmarks |

### Image URLs List

All original image URLs are documented in:
```
/public/assets/image-urls.txt
```

## Downloading Original Images

If you want to use the original images from Stitch designs:

```bash
# Extract image URLs
npm run extract-images

# Download all images (requires Node.js)
npm run download-assets
```

This will:
1. Create organized folders in `/public/assets/`
2. Download images from Google CDN
3. Generate a manifest.json
4. Categorize images automatically

**Note:** Original images may be subject to copyright. For production:
- Use licensed stock photos
- Commission custom photography
- Use free services (Unsplash, Pexels)

## Using Local Images

After downloading, update components to use local paths:

### Before (Dynamic API):
```tsx
<img src="https://ui-avatars.com/api/?name=..." />
```

### After (Local):
```tsx
<img src="/assets/avatars/users/avatar-01.jpg" />
```

## Material Symbols Icons

The app uses Google's Material Symbols for all icons:

```html
<span class="material-symbols-outlined">person</span>
<span class="material-symbols-outlined">dashboard</span>
<span class="material-symbols-outlined">school</span>
```

**Loaded from:**
```css
@font-face {
  font-family: 'Material Symbols Outlined';
  src: url('https://fonts.gstatic.com/s/materialsymbolsoutlined/...');
}
```

## Folder Structure

```
public/
└── assets/
    ├── image-urls.txt          # All extracted URLs
    ├── manifest.json           # (After download)
    ├── avatars/
    │   ├── users/
    │   ├── consultants/
    │   ├── students/
    │   └── teachers/
    ├── logos/
    ├── locations/
    ├── professionals/
    └── cultural/
```

## Best Practices

### For Demo/Development
✅ Use UI Avatars API (current implementation)
✅ Use Material Symbols for icons
✅ Keep assets lightweight

### For Production
✅ Download and optimize images
✅ Use Next.js Image component
✅ Implement lazy loading
✅ Add proper alt text
✅ Use WebP format
✅ Implement responsive images

## Next.js Image Optimization

When ready for production, use Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/assets/avatars/user-01.jpg"
  alt="User profile"
  width={40}
  height={40}
  className="rounded-full"
/>
```

**Benefits:**
- Automatic optimization
- Lazy loading
- Responsive images
- Modern formats (WebP, AVIF)

## Scripts Reference

| Script | Purpose |
|--------|---------|
| `npm run extract-images` | Extract URLs from HTML files |
| `npm run download-assets` | Download all images from CDN |

## FAQ

**Q: Why use UI Avatars instead of real images?**  
A: For demo purposes, it's faster, requires no storage, and avoids copyright issues.

**Q: Can I use the original Stitch images?**  
A: They're available for reference, but check licensing before production use.

**Q: How do I change avatar colors?**  
A: Edit the color codes in `/lib/avatars.ts` or pass custom colors to `generateAvatar()`.

**Q: Where are Material Symbols defined?**  
A: In `/app/globals.css` with the `@font-face` declaration.
