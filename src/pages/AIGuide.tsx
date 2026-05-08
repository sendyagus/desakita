import { useState } from 'react'
import Navbar from '../components/Navbar'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

interface ChatHistory {
  id: number
  title: string
  lastMessage: string
  timestamp: string
}

export default function AIGuide() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const chatHistory: ChatHistory[] = [
    {
      id: 1,
      title: 'Wisata terbaik di Kemiling',
      lastMessage: 'Hari ini',
      timestamp: 'Hari ini'
    },
    {
      id: 2,
      title: 'Rekomendasi weekend Kemiling',
      lastMessage: '2 hari lalu',
      timestamp: '2 hari lalu'
    },
    {
      id: 3,
      title: 'Fasilitas Bukit Sakura',
      lastMessage: '2 hari lalu',
      timestamp: '2 hari lalu'
    }
  ]

  const quickActions = [
    { icon: '🏖️', label: 'Rekomendasi Wisata', color: 'bg-blue-500' },
    { icon: '🏔️', label: 'Wisata Keluarga', color: 'bg-green-500' },
    { icon: '🎯', label: 'Bukit Sakura', color: 'bg-purple-500' },
    { icon: '🌊', label: 'Wisata Terdekat', color: 'bg-cyan-500' },
    { icon: '💡', label: 'Kuliner Lampung', color: 'bg-orange-500' }
  ]

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputText.trim()
    if (!messageText) return

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    }
    setMessages([...messages, userMessage])
    setInputText('')
    setIsTyping(true)

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: `Terima kasih atas pertanyaan Anda tentang "${messageText}". Saya adalah DeKit Bot, asisten AI untuk membantu Anda menemukan destinasi wisata terbaik di Indonesia. Saya dapat memberikan rekomendasi wisata, informasi fasilitas, dan tips perjalanan.`,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleQuickAction = (label: string) => {
    handleSendMessage(label)
  }

  const handleNewChat = () => {
    setMessages([])
    setInputText('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex h-[calc(100vh-56px)]">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">DeKit Bot</h2>
                <span className="text-xs text-green-500 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                  Online
                </span>
              </div>
            </div>
            
            <button
              onClick={handleNewChat}
              className="w-full bg-[#2d5f3f] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#234a32] transition flex items-center justify-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Obrolan Baru</span>
            </button>
          </div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Riwayat Chat</h3>
              {chatHistory.map((chat) => (
                <button
                  key={chat.id}
                  className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition mb-1"
                >
                  <div className="flex items-start space-x-2">
                    <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{chat.title}</p>
                      <p className="text-xs text-gray-500">{chat.timestamp}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 space-y-2">
              <h4 className="font-semibold text-gray-700 mb-2">Pertanyaan Cepat</h4>
              <button className="flex items-center space-x-2 text-left w-full hover:text-[#2d5f3f] transition">
                <span>🏔️</span>
                <span>Wisata Alam</span>
              </button>
              <button className="flex items-center space-x-2 text-left w-full hover:text-[#2d5f3f] transition">
                <span>🍜</span>
                <span>Kuliner</span>
              </button>
              <button className="flex items-center space-x-2 text-left w-full hover:text-[#2d5f3f] transition">
                <span>🏨</span>
                <span>Penginapan</span>
              </button>
              <button className="flex items-center space-x-2 text-left w-full hover:text-[#2d5f3f] transition">
                <span>🎯</span>
                <span>Bukit Sakura</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
              // Welcome Screen
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-br from-[#2d5f3f] to-[#1a3a28] rounded-2xl p-8 text-white text-center mb-8">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">🤖</span>
                  </div>
                  <h1 className="text-3xl font-bold mb-3">Halo! Saya DeKit Bot 👋</h1>
                  <p className="text-lg text-white/90 mb-6">
                    Asisten AI khusus wisata Bandar Lampung & Kemiling
                  </p>
                  <p className="text-sm text-white/80">
                    Tanya saya soal tempat wisata, fasilitas, jam buka, rute, rekomendasi terbaik!
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3 justify-center mb-8">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.label)}
                      className="bg-white hover:bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl transition shadow-sm hover:shadow-md flex items-center space-x-2"
                    >
                      <span className="text-xl">{action.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{action.label}</span>
                    </button>
                  ))}
                </div>

                {/* Example Questions */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-500 mb-3">💬 Contoh Pertanyaan:</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleSendMessage('Wisata terbaik di Kemiling')}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition text-sm text-gray-700"
                    >
                      → Wisata terbaik di Kemiling
                    </button>
                    <button
                      onClick={() => handleSendMessage('Rekomendasi weekend Kemiling')}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition text-sm text-gray-700"
                    >
                      → Rekomendasi weekend Kemiling
                    </button>
                    <button
                      onClick={() => handleSendMessage('Fasilitas Bukit Sakura')}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition text-sm text-gray-700"
                    >
                      → Fasilitas Bukit Sakura
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Chat Messages
              <div className="max-w-3xl mx-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'user' ? 'bg-[#2d5f3f]' : 'bg-gray-300'
                      }`}>
                        {message.sender === 'user' ? (
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        ) : (
                          <span>🤖</span>
                        )}
                      </div>
                      <div className={`rounded-2xl px-4 py-3 ${
                        message.sender === 'user'
                          ? 'bg-[#2d5f3f] text-white'
                          : 'bg-white text-gray-900 shadow-sm'
                      }`}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                        <span>🤖</span>
                      </div>
                      <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 bg-white p-4">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex items-end space-x-3">
                <div className="flex-1">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                    placeholder="Tanya tentang wisata Kemiling & Bandar Lampung..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d5f3f] focus:border-transparent resize-none"
                    rows={1}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="bg-[#2d5f3f] text-white p-3 rounded-xl hover:bg-[#234a32] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-2 text-center">
                💡 Silakan 4 - Pilihan Wisata terbaik di Bandar Lampung & Bandar Lampung
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
