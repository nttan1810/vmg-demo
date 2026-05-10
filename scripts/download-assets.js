#!/usr/bin/env node

/**
 * Script to download all image assets from Stitch design files
 * Run: node scripts/download-assets.js
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// Create directories
const ASSETS_DIR = path.join(__dirname, '../public/assets');
const dirs = [
  'avatars/users',
  'avatars/consultants',
  'avatars/students',
  'avatars/teachers',
  'logos',
  'locations',
  'professionals',
  'flags',
  'graphics'
];

dirs.forEach(dir => {
  const fullPath = path.join(ASSETS_DIR, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// Extract image URLs from HTML files
const extractImagesFromHTML = (htmlPath) => {
  const content = fs.readFileSync(htmlPath, 'utf-8');
  const images = new Set();

  // Find background-image URLs
  const bgImageRegex = /background-image:\s*url\(['"]([^'"]+)['"]\)/g;
  let match;
  while ((match = bgImageRegex.exec(content)) !== null) {
    images.add(match[1]);
  }

  // Find img src URLs
  const imgSrcRegex = /src=['"]([^'"]+)['"]/g;
  while ((match = imgSrcRegex.exec(content)) !== null) {
    if (match[1].startsWith('http')) {
      images.add(match[1]);
    }
  }

  return Array.from(images);
};

// Download image
const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filepath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          resolve();
        });
      } else {
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', reject);
  });
};

// Main execution
const main = async () => {
  const screensDir = path.join(__dirname, '../../raw-screens/8393854495811324902');
  const htmlFiles = fs.readdirSync(screensDir).filter(f => f.endsWith('.html'));

  console.log(`Found ${htmlFiles.length} HTML files`);

  const allImages = new Set();
  htmlFiles.forEach(file => {
    const images = extractImagesFromHTML(path.join(screensDir, file));
    images.forEach(img => allImages.add(img));
  });

  console.log(`Found ${allImages.size} unique images`);

  // Categorize and download
  let downloaded = 0;
  const imageArray = Array.from(allImages);

  for (const imageUrl of imageArray) {
    try {
      // Determine category and filename
      let category = 'graphics';
      let filename = `image-${downloaded + 1}.jpg`;

      if (imageUrl.includes('aida-public')) {
        // Extract hash from Google URL
        const hash = imageUrl.split('/').pop().substring(0, 20);
        filename = `${hash}.jpg`;

        // Categorize based on usage context (simplified)
        if (downloaded < 20) category = 'avatars/users';
        else if (downloaded < 30) category = 'avatars/consultants';
        else if (downloaded < 35) category = 'logos';
        else if (downloaded < 45) category = 'locations';
      }

      const filepath = path.join(ASSETS_DIR, category, filename);

      if (!fs.existsSync(filepath)) {
        await downloadImage(imageUrl, filepath);
        downloaded++;
        console.log(`Downloaded ${downloaded}/${imageArray.length}: ${filename}`);

        // Rate limit to avoid overwhelming the server
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    } catch (error) {
      console.error(`Failed to download ${imageUrl}:`, error.message);
    }
  }

  console.log(`\n✓ Downloaded ${downloaded} images to ${ASSETS_DIR}`);

  // Create image manifest
  const manifest = {
    totalImages: allImages.size,
    downloaded: downloaded,
    categories: dirs,
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync(
    path.join(ASSETS_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2)
  );

  console.log('✓ Created manifest.json');
};

main().catch(console.error);
