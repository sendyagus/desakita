# 🤖 Halaman AI Guide - DeKit Bot

## Overview

Halaman AI Guide adalah chatbot assistant untuk membantu wisatawan menemukan informasi tentang destinasi wisata di Bandar Lampung & Kemiling.

## Fitur Utama

### 1. **Chat Interface**
- Real-time chat dengan AI bot
- Typing indicator saat bot sedang membalas
- Smooth scrolling dan animasi
- Message bubbles dengan design modern

### 2. **Sidebar Navigation**
- **Header:**
  - Logo DeKit Bot
  - Status online indicator
  - Tombol "Obrolan Baru"

- **Riwayat Chat:**
  - Daftar percakapan sebelumnya
  - Timestamp untuk setiap chat
  - Icon chat untuk visual

- **Pertanyaan Cepat:**
  - Wisata Alam 🏔️
  - Kuliner 🍜
  - Penginapan 🏨
  - Bukit Sakura 🎯

### 3. **Welcome Screen**
- Hero section dengan gradient hijau
- Icon robot 🤖
- Greeting message
- Quick action buttons:
  - 🏖️ Rekomendasi Wisata
  - 🏔️ Wisata Keluarga
  - 🎯 Bukit Sakura
  - 🌊 Wisata Terdekat
  - 💡 Kuliner Lampung

- Contoh pertanyaan yang bisa diklik:
  - Wisata terbaik di Kemiling
  - Rekomendasi weekend Kemiling
  - Fasilitas Bukit Sakura

### 4. **Input Area**
- Textarea dengan auto-resize
- Enter untuk kirim, Shift+Enter untuk baris baru
- Tombol kirim dengan icon
- Placeholder text yang informatif
- Footer hint text

## Design System

### Colors:
- **Primary Green:** `#2d5f3f`
- **Dark Green:** `#234a32`
- **Light Green:** `#1a3a28`
- **Background:** `#f9fafb` (gray-50)
- **White:** `#ffffff`

### Layout:
- **Sidebar Width:** 256px (w-64)
- **Chat Height:** calc(100vh - 56px) - navbar height
- **Max Content Width:** 768px (max-w-3xl)

### Components:
- **Message Bubbles:**
  - User: Green background, white text, right aligned
  - Bot: White background, gray text, left aligned
  - Rounded-2xl corners
  - Avatar icons

- **Buttons:**
  - Primary: Green with hover effect
  - Secondary: White with border
  - Quick actions: White cards with icons

## Technical Implementation

### State Management:
```typescript
const [messages, setMessages] = useState<Message[]>([])
const [inputText, setInputText] = useState('')
const [isTyping, setIsTyping] = useState(false)
```

### Message Interface:
```typescript
interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}
```

### Chat History Interface:
```typescript
interface ChatHistory {
  id: number
  title: string
  lastMessage: string
  timestamp: string
}
```

## User Flow

1. **Landing:**
   - User melihat welcome screen dengan greeting
   - Quick action buttons tersedia
   - Contoh pertanyaan ditampilkan

2. **Interaction:**
   - User klik quick action atau ketik pertanyaan
   - Message muncul di chat area
   - Typing indicator muncul
   - Bot response muncul setelah 1.5 detik

3. **Conversation:**
   - User bisa terus bertanya
   - Chat history tersimpan di sidebar
   - Bisa mulai obrolan baru kapan saja

## Features to Implement (Future)

- [ ] **Real AI Integration:**
  - Connect to OpenAI API atau custom AI model
  - Context-aware responses
  - Memory of conversation

- [ ] **Chat Persistence:**
  - Save chat history to database
  - Load previous conversations
  - Search in chat history

- [ ] **Advanced Features:**
  - Voice input
  - Image upload untuk identifikasi tempat
  - Share chat via link
  - Export chat as PDF
  - Multi-language support

- [ ] **Smart Suggestions:**
  - Auto-complete pertanyaan
  - Related questions
  - Popular queries

- [ ] **Rich Responses:**
  - Embed maps
  - Show destination cards
  - Display images
  - Weather information
  - Price estimates

## Responsive Design

### Desktop (>768px):
- Sidebar visible
- Full chat area
- 3-column quick actions

### Mobile (<768px):
- Sidebar collapsible
- Full-width chat
- 2-column quick actions
- Bottom navigation

## Accessibility

- Keyboard navigation support
- ARIA labels for screen readers
- Focus indicators
- High contrast mode support

## Performance

- Lazy loading for chat history
- Virtual scrolling for long conversations
- Debounced typing indicator
- Optimized re-renders with React.memo

## Testing Scenarios

1. **Send Message:**
   - Type and send message
   - Click quick action
   - Click example question

2. **New Chat:**
   - Click "Obrolan Baru"
   - Verify messages cleared

3. **Chat History:**
   - Click history item
   - Load previous conversation

4. **Typing:**
   - Type in textarea
   - Press Enter to send
   - Press Shift+Enter for new line

## URL

Halaman dapat diakses di: `/guide`

## Navigation

Link dari navbar: "AI Guide"
