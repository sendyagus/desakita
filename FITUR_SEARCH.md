# 🔍 Fitur Search & Filter

## Fitur yang Sudah Ditambahkan

### 1. **Search Bar di Hero Section**
- Search bar terintegrasi di carousel hero
- Design modern dengan shadow dan rounded corners
- Responsive untuk mobile dan desktop

### 2. **Filter Kategori**
Dropdown dengan 7 kategori:
- Semua Kategori (default)
- Pantai
- Gunung
- Air Terjun
- Desa Tradisional
- Danau
- Hutan

### 3. **Real-time Search**
- Pencarian otomatis saat mengetik
- Tidak perlu klik tombol "Cari"
- Filter langsung diterapkan ke destinasi

### 4. **Pencarian Multi-field**
Search mencari di:
- Nama destinasi
- Deskripsi
- Lokasi

### 5. **Empty State**
- Pesan friendly jika tidak ada hasil
- Icon dan text yang jelas
- Saran untuk mengubah pencarian

## Cara Menggunakan

### Untuk User:
1. Ketik nama destinasi di search bar
2. Pilih kategori dari dropdown (opsional)
3. Hasil akan langsung muncul di bawah

### Contoh Pencarian:
- Ketik "pantai" → Menampilkan Pantai Indah
- Pilih kategori "Gunung" → Menampilkan Gunung Hijau
- Ketik "bali" → Menampilkan destinasi di Bali
- Ketik "sejuk" → Menampilkan Hutan Pinus

## Technical Details

### State Management:
```typescript
const [searchTerm, setSearchTerm] = useState('')
const [category, setCategory] = useState('semua')
```

### Filter Logic:
```typescript
const filteredDestinations = useMemo(() => {
  return destinations.filter((destination) => {
    const matchesSearch = 
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = 
      category === 'semua' || destination.category === category

    return matchesSearch && matchesCategory
  })
}, [searchTerm, category])
```

### Props Flow:
```
Home.tsx (state)
  ↓ onSearch callback
Hero.tsx (search bar)
  ↓ filtered data
Destinasi.tsx (display)
```

## Styling

### Search Bar:
- Background: White dengan shadow-2xl
- Input: Gray background dengan focus ring hijau
- Button: Hijau DesaKita (#2d5f3f)
- Responsive: Stack vertical di mobile, horizontal di desktop

### Empty State:
- Icon: Gray 300
- Text: Gray 700 & 500
- Centered dengan padding

## Future Enhancements

Bisa ditambahkan:
- [ ] Sort by (A-Z, Populer, Rating)
- [ ] Filter by lokasi/provinsi
- [ ] Filter by harga
- [ ] Save search history
- [ ] Autocomplete suggestions
- [ ] Advanced filters (fasilitas, rating, dll)
