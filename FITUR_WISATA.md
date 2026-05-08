# 🏖️ Halaman Wisata

## Overview

Halaman Wisata menampilkan katalog lengkap destinasi wisata dengan fitur pencarian, filter, dan sorting yang powerful.

## Fitur Utama

### 1. **Header Section**
- Gradient background hijau
- Judul halaman
- Counter total destinasi
- Design modern dan eye-catching

### 2. **Search & Filter Panel**
- **Search Bar:**
  - Real-time search
  - Icon search
  - Placeholder text
  - Mencari di: nama, deskripsi, lokasi

- **Category Filter (7 kategori):**
  - 🌍 Semua Kategori
  - 🏖️ Pantai
  - 🏔️ Gunung
  - 💦 Air Terjun
  - 🏘️ Desa
  - 🌊 Danau
  - 🌲 Hutan
  - Pills design dengan icon
  - Active state hijau

- **Location Filter:**
  - Dropdown dengan 8 lokasi
  - Semua Lokasi (default)
  - Lampung, Bali, Jawa Timur, dll.

- **Sort Options:**
  - Paling Populer (by reviews)
  - Rating Tertinggi
  - Nama A-Z
  - Harga Terendah
  - Harga Tertinggi

- **View Mode Toggle:**
  - Grid view (3 kolom)
  - List view (horizontal)
  - Icon buttons

### 3. **Destination Cards**

#### Grid View:
- 3 kolom di desktop
- 2 kolom di tablet
- 1 kolom di mobile
- Card dengan shadow dan hover effect

#### List View:
- Horizontal layout
- Image di kiri (256px)
- Content di kanan
- Full width cards

#### Card Content:
- **Image:** Cover photo destinasi
- **Name:** Judul destinasi
- **Price:** Harga tiket masuk
- **Rating:** Bintang + jumlah review
- **Location:** Icon + nama lokasi
- **Description:** 2 baris dengan line-clamp
- **Facilities:** Badge untuk 3 fasilitas utama + counter
- **Open Hours:** Jam operasional
- **CTA Button:** "Lihat Detail"

### 4. **Empty State**
- Icon sad face
- Pesan "Tidak ada destinasi ditemukan"
- Saran untuk mengubah filter
- Centered layout

### 5. **Results Counter**
- Menampilkan jumlah hasil pencarian
- Update real-time saat filter berubah

## Data Structure

### Destination Interface:
```typescript
interface Destination {
  id: number
  name: string
  description: string
  image: string
  location: string
  category: string
  rating: number
  reviews: number
  price: string
  facilities: string[]
  openHours: string
}
```

### Sample Data (8 destinasi):
1. Pantai Indah Kemiling - Bali
2. Gunung Hijau Adventure - Jawa Timur
3. Air Terjun Pelangi - Sumatera
4. Desa Tradisional Nusantara - Yogyakarta
5. Danau Biru Kemiling - Sulawesi
6. Hutan Pinus Asri - Jawa Tengah
7. Bukit Sakura Kemiling - Lampung ⭐
8. Pantai Mutun - Lampung

## Filter Logic

### Multi-Filter System:
```typescript
const filteredDestinations = useMemo(() => {
  let filtered = destinations.filter((destination) => {
    const matchesSearch = // search in name, description, location
    const matchesCategory = // category filter
    const matchesLocation = // location filter
    return matchesSearch && matchesCategory && matchesLocation
  })
  
  // Apply sorting
  if (sortBy === 'popular') filtered.sort(by reviews)
  if (sortBy === 'rating') filtered.sort(by rating)
  // etc...
  
  return filtered
}, [searchTerm, selectedCategory, selectedLocation, sortBy])
```

## Sorting Options

1. **Paling Populer:** Sort by reviews (descending)
2. **Rating Tertinggi:** Sort by rating (descending)
3. **Nama A-Z:** Sort alphabetically
4. **Harga Terendah:** Sort by price (ascending)
5. **Harga Tertinggi:** Sort by price (descending)

## Responsive Design

### Desktop (≥1024px):
- 3 kolom grid
- Full sidebar filters
- Horizontal controls

### Tablet (768px - 1023px):
- 2 kolom grid
- Stacked filters
- Compact controls

### Mobile (<768px):
- 1 kolom grid
- Vertical filters
- Full-width buttons

## Color Scheme

- **Primary Green:** `#2d5f3f`
- **Dark Green:** `#234a32`
- **Light Green:** `#1a3a28`
- **Background:** `#f9fafb` (gray-50)
- **Card:** `#ffffff` (white)
- **Text:** `#111827` (gray-900)
- **Secondary Text:** `#6b7280` (gray-500)

## Interactive Elements

### Hover Effects:
- Cards: shadow-md → shadow-xl
- Buttons: bg-[#2d5f3f] → bg-[#234a32]
- Category pills: bg-gray-100 → bg-gray-200

### Active States:
- Selected category: Green background + white text
- Selected view mode: Green background + white icon
- Focus rings: 2px green ring

## Performance Optimization

- **useMemo:** Filter dan sort logic
- **Lazy loading:** Images dengan loading="lazy"
- **Debounced search:** Prevent excessive re-renders
- **Virtual scrolling:** For large datasets (future)

## User Experience

### Search Flow:
1. User types in search bar
2. Results filter in real-time
3. Counter updates
4. Empty state if no results

### Filter Flow:
1. User clicks category pill
2. Active state changes
3. Results filter immediately
4. Can combine with search and location

### Sort Flow:
1. User selects sort option
2. Results re-order
3. Maintains current filters

### View Mode:
1. User toggles grid/list
2. Layout changes smoothly
3. Maintains scroll position

## Future Enhancements

- [ ] **Pagination:** Load more / infinite scroll
- [ ] **Map View:** Show destinations on map
- [ ] **Favorites:** Save favorite destinations
- [ ] **Compare:** Compare multiple destinations
- [ ] **Share:** Share destination via social media
- [ ] **Reviews:** Read and write reviews
- [ ] **Booking:** Direct booking integration
- [ ] **Gallery:** Full image gallery
- [ ] **Virtual Tour:** 360° photos
- [ ] **Weather:** Current weather info
- [ ] **Distance:** Calculate from user location
- [ ] **Recommendations:** AI-powered suggestions

## URL & Navigation

- **URL:** `/wisata`
- **Navbar Link:** "Wisata"
- **Breadcrumb:** Home > Wisata

## SEO Optimization

- Meta title: "Destinasi Wisata - DesaKita"
- Meta description: "Jelajahi destinasi wisata terbaik di Indonesia"
- Open Graph tags for social sharing
- Structured data for search engines

## Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader support
- High contrast mode
- Focus indicators

## Testing Scenarios

1. **Search:**
   - Type "pantai" → Show beach destinations
   - Type "lampung" → Show Lampung destinations
   - Type "xyz" → Show empty state

2. **Category Filter:**
   - Click "Pantai" → Show only beaches
   - Click "Gunung" → Show only mountains
   - Click "Semua" → Show all

3. **Location Filter:**
   - Select "Lampung" → Show Lampung only
   - Select "Bali" → Show Bali only
   - Select "Semua" → Show all

4. **Sort:**
   - Select "Rating Tertinggi" → Sort by rating
   - Select "Harga Terendah" → Sort by price
   - Select "Nama A-Z" → Sort alphabetically

5. **View Mode:**
   - Click grid icon → Grid layout
   - Click list icon → List layout

6. **Combined Filters:**
   - Search "bukit" + Category "Gunung" + Location "Lampung"
   - Should show Bukit Sakura only

## Analytics Events

Track user interactions:
- Search queries
- Category clicks
- Location selections
- Sort preferences
- View mode changes
- Card clicks
- CTA button clicks
