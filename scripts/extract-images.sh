#!/bin/bash

# Extract all unique image URLs from Stitch HTML files

SCREENS_DIR="/Users/annguyen/vmg-demo/raw-screens/8393854495811324902"
OUTPUT_FILE="/Users/annguyen/vmg-demo/demo/public/assets/image-urls.txt"

echo "Extracting image URLs from HTML files..."

# Extract background-image URLs
grep -roh 'background-image: url("[^"]*")' "$SCREENS_DIR" | \
  sed 's/background-image: url("\(.*\)")/\1/' > temp1.txt

# Extract img src URLs
grep -roh 'src="http[^"]*"' "$SCREENS_DIR" | \
  sed 's/src="\(.*\)"/\1/' > temp2.txt

# Combine and deduplicate
cat temp1.txt temp2.txt | sort -u > "$OUTPUT_FILE"

# Count
TOTAL=$(wc -l < "$OUTPUT_FILE")

echo "✓ Found $TOTAL unique image URLs"
echo "✓ Saved to: $OUTPUT_FILE"

# Cleanup
rm temp1.txt temp2.txt

# Categorize images
echo ""
echo "Image categories:"
echo "- Google hosted: $(grep -c 'googleusercontent.com' "$OUTPUT_FILE")"
echo "- Data URIs: $(grep -c 'data:image' "$OUTPUT_FILE")"
echo "- Other: $(grep -cv 'googleusercontent.com\|data:image' "$OUTPUT_FILE")"
