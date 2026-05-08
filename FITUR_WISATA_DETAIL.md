# 🏞️ Halaman Detail Wisata & Booking Penginapan

## Overview

Halaman detail wisata yang lengkap dengan informasi mendalam, galeri foto, maps, review, dan fitur booking penginapan terdekat.

## URL Structure

- **Pattern:** `/wisata/:id`
- **Example:** `/wisata/1` (Bukit Sakura Kemiling)

## Fitur Utama

### 1. **Breadcrumb Navigation**
- Home > Wisata > [Nama Destinasi]
- Clickable links untuk navigasi mudah
- Sticky di top setelah navbar

### 2. **Header Section**
- **Nama Destinasi:** Judul besar (4xl)
- **Rating & Reviews:** Bintang + jumlah review
- **Location:** Icon + nama lokasi
- **Category:** Tag kategori wisata

### 3. **Image Gallery**
- **Main Image:** Large display (500px height)
- **Thumbnail Grid:** 3 gambar kecil di samping
- **Interactive:** Klik thumbnail untuk ganti main image
- **Responsive:** Stack vertical di mobile

### 4. **Main Content (Left Column)**

#### A. Tentang Destinasi
- Deskripsi singkat
- Deskripsi lengkap (multi-paragraph)
- Format yang mudah dibaca

#### B. Fasilitas (8 items)
- Grid 4 kolom
- Icon emoji + nama fasilitas
- Visual dan informatif
- Contoh: 🅿️ Parkir, ☕ Cafe, 📸 Spot Foto

#### C. Aktivitas
- List aktivitas yang bisa dilakukan
- Checkmark hijau untuk setiap item
- 5+ aktivitas populer

#### D. Tips Berkunjung
- Card dengan gradient hijau
- 5 tips praktis
- Icon 💡 untuk highlight
- Bullet points

#### E. Lokasi & Maps
- **Google Maps Embed:** Interactive map
- **Coordinates:** Latitude & Longitude
- **Link:** "Buka di Google Maps" (new tab)
- **Address:** Full location text

#### F. Review Pengunjung
- **Review Cards:**
  - Avatar emoji
  - Nama reviewer
  - Rating bintang (1-5)
  - Tanggal review
  - Komentar lengkap
- **3 Sample Reviews** ditampilkan
- Border separator antar review

### 5. **Sidebar (Right Column)**

#### A. Booking Card (Sticky)
- **Price Display:**
  - Harga besar (3xl)
  - Label "/orang"
  - Warna hijau primary

- **Info:**
  - 🕐 Jam buka
  - 📅 Status operasional

- **CTA Buttons:**
  - "Beli Tiket Sekarang" (Primary)
  - "Hubungi Kami" (Secondary outline)

#### B. Penginapan Terdekat
- **4 Accommodation Cards:**
  - Image preview
  - Nama penginapan
  - Type badge (Hotel/Villa/Homestay/Resort)
  - Rating bintang
  - Jarak dari lokasi
  - Facilities badges
  - Harga per malam
  - **Tombol "Booking"**

### 6. **Booking Modal**

Muncul saat klik tombol "Booking" di penginapan:

- **Header:**
  - Judul "Booking Penginapan"
  - Close button (X)

- **Content:**
  - Image penginapan
  - Nama & jarak
  
- **Form Fields:**
  - Nama Lengkap (text input)
  - No. Telepon (tel input)
  - Check-in Date (date picker)
  - Check-out Date (date picker)
  - Jumlah Tamu (dropdown: 1-5+ orang)

- **Summary:**
  - Total Harga
  - Tombol "Konfirmasi Booking"

- **Overlay:** Dark background (50% opacity)
- **Responsive:** Max-width 448px, centered

## Data Structure

### Destination Object:
```typescript
{
  id: number
  name: string
  description: string
  fullDescription: string
  images: string[] // 4 images
  location: string
  category: string
  rating: number
  reviews: number
  price: string
  openHours: string
  facilities: Array<{icon: string, name: string}>
  coordinates: {lat: number, lng: number}
  tips: string[]
  activities: string[]
}
```

### Accommodation Object:
```typescript
{
  id: number
  name: string
  type: 'Hotel' | 'Villa' | 'Homestay' | 'Resort'
  price: string
  rating: number
  image: string
  distance: string
  facilities: string[]
}
```

### Review Object:
```typescript
{
  id: number
  name: string
  rating: number
  date: string
  comment: string
  avatar: string // emoji
}
```

## Layout Structure

```
┌─────────────────────────────────────────┐
│           Navbar                        │
├─────────────────────────────────────────┤
│           Breadcrumb                    │
├─────────────────────────────────────────┤
│  Header (Title, Rating, Location)      │
├─────────────────────────────────────────┤
│  Image Gallery (Main + 3 Thumbnails)   │
├──────────────────────┬──────────────────┤
│                      │                  │
│  Main Content        │  Sidebar         │
│  - Description       │  - Booking Card  │
│  - Facilities        │  - Accommodations│
│  - Activities        │                  │
│  - Tips              │                  │
│  - Map               │                  │
│  - Reviews           │                  │
│                      │                  │
└──────────────────────┴──────────────────┘
```

## Responsive Breakpoints

### Desktop (≥1024px):
- 2 column layout (2/3 + 1/3)
- Sidebar sticky
- 4 column facilities grid
- Horizontal image gallery

### Tablet (768px - 1023px):
- 2 column layout
- Sidebar below content
- 2 column facilities grid
- Stacked image gallery

### Mobile (<768px):
- 1 column layout
- Full width cards
- 2 column facilities grid
- Vertical image gallery

## Interactive Features

### 1. Image Gallery:
- Click thumbnail → Change main image
- Smooth transition
- Hover effect on thumbnails

### 2. Booking Modal:
- Click "Booking" → Open modal
- Click overlay → Close modal
- Click X button → Close modal
- Form validation
- Date picker integration

### 3. Maps:
- Interactive Google Maps
- Zoom & pan
- Click "Buka di Google Maps" → New tab

### 4. Sticky Sidebar:
- Booking card stays visible while scrolling
- Only on desktop (≥1024px)
- Top offset: 16px

## Color Scheme

- **Primary Green:** `#2d5f3f`
- **Dark Green:** `#234a32`
- **Gradient:** `from-[#2d5f3f] to-[#1a3a28]`
- **Yellow Star:** `#fbbf24` (yellow-400)
- **Background:** `#f9fafb` (gray-50)
- **Card:** `#ffffff` (white)

## Sample Data

### Destination: Bukit Sakura Kemiling
- **Location:** Kemiling, Bandar Lampung
- **Category:** Gunung
- **Rating:** 4.9/5 (312 reviews)
- **Price:** Rp 15.000/orang
- **Hours:** 05:00 - 19:00
- **Facilities:** 8 items
- **Activities:** 5 items
- **Tips:** 5 items

### Accommodations:
1. **Hotel Bukit Raya** - Rp 350.000
2. **Villa Kemiling View** - Rp 800.000
3. **Homestay Sakura** - Rp 200.000
4. **Resort Puncak Indah** - Rp 1.200.000

## User Flow

### View Details:
1. User di halaman Wisata
2. Click "Lihat Detail" pada card
3. Navigate ke `/wisata/:id`
4. View full information

### Book Accommodation:
1. Scroll ke sidebar "Penginapan Terdekat"
2. Browse 4 options
3. Click "Booking" button
4. Modal opens
5. Fill form (name, phone, dates, guests)
6. Click "Konfirmasi Booking"
7. Submit booking request

### View Map:
1. Scroll ke section "Lokasi"
2. View embedded Google Maps
3. Interact with map (zoom, pan)
4. Click "Buka di Google Maps"
5. Opens in new tab

## Future Enhancements

- [ ] **Real Booking Integration:**
  - Payment gateway
  - Booking confirmation email
  - Booking management dashboard

- [ ] **More Images:**
  - Full gallery modal
  - Lightbox view
  - Image carousel

- [ ] **User Reviews:**
  - Write review form
  - Upload photos
  - Rating breakdown
  - Sort/filter reviews

- [ ] **Social Features:**
  - Share to social media
  - Save to favorites
  - Add to wishlist
  - Compare destinations

- [ ] **Advanced Info:**
  - Weather forecast
  - Crowd level indicator
  - Best time to visit
  - Nearby attractions

- [ ] **Booking Features:**
  - Real-time availability
  - Price calendar
  - Special offers
  - Package deals

## SEO & Meta Tags

```html
<title>Bukit Sakura Kemiling - DesaKita</title>
<meta name="description" content="Bukit dengan pemandangan kota yang spektakuler. Spot sunset terbaik di Kemiling. Rating 4.9/5 dari 312 review." />
<meta property="og:title" content="Bukit Sakura Kemiling" />
<meta property="og:image" content="[main image url]" />
```

## Performance

- Lazy load images
- Optimize image sizes
- Cache destination data
- Preload critical resources
- Minimize re-renders

## Accessibility

- Alt text for all images
- ARIA labels for buttons
- Keyboard navigation
- Focus indicators
- Screen reader support
- Semantic HTML

## Testing Scenarios

1. **Navigation:**
   - Click from Wisata list → Detail page loads
   - Breadcrumb links work
   - Back button works

2. **Image Gallery:**
   - Click thumbnail → Main image changes
   - All 4 images load correctly

3. **Booking Modal:**
   - Click "Booking" → Modal opens
   - Fill form → Validation works
   - Submit → Success message
   - Close modal → Returns to page

4. **Maps:**
   - Map loads correctly
   - Interactive features work
   - External link opens new tab

5. **Responsive:**
   - Desktop layout correct
   - Tablet layout correct
   - Mobile layout correct
   - Sidebar sticky on desktop only
