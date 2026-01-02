# Public Assets Structure

This folder contains all static assets for Crumbs & Co website.

## Folder Organization

### `/logo`
- Company logo files (PNG, SVG formats)
- Recommended: logo.png, logo-dark.png (for dark backgrounds), logo.svg

### `/homepage`
- **Featured product images for the front page**
- Hero images, featured products, and curated selections for homepage display
- These may be duplicates from `/products` but optimized/cropped for homepage presentation
- Recommended size: 1200x800px (landscape) or 1200x1200px (square)
- Keep file sizes under 300KB for fast homepage loading

### `/products`
Product images organized by category:
- `/breads` - Bread products
- `/cakes` - Cakes and layer cakes
- `/pastries` - Pastries, croissants, danishes
- `/cookies` - Cookies and biscuits
- `/custom` - Custom orders and special items

**Image Guidelines:**
- Format: JPG or PNG
- Recommended size: 1200x1200px (square) or 1200x800px (landscape)
- Keep file sizes under 500KB for optimal loading

### `/images`
General website images:
- `/locations` - Store locations and pop-up venue photos
- `/popups` - Pop-up event photos and promotional images
- `/team` - Team member photos
- `/banners` - Hero banners and promotional banners

## Usage in Code

Access these images using `/` as the root:
```tsx
// Example
<Image src="/logo/logo.png" alt="Crumbs & Co" />
<Image src="/homepage/featured-cake.jpg" alt="Featured Product" />
<Image src="/products/cakes/chocolate-cake.jpg" alt="Chocolate Cake" />
```
