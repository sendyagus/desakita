import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import LoginRequiredModal from '../components/LoginRequiredModal'
import { useAuth } from '../contexts/AuthContext'
import { ChatMessageBody, type ChatRecommendation } from '../lib/chatMessage'
import { generateGeminiResponse, type ChatTurn } from '../lib/gemini'
import { useTextToSpeech } from '../hooks/useTextToSpeech'
import { useVoiceInput } from '../hooks/useVoiceInput'

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  recommendations?: ChatRecommendation[]
}

const CHIP_SUGGESTIONS = [
  'Rekomendasikan 3 wisata terbaik di Kemiling',
  'Penginapan terdekat Bukit Sakura',
  'Bantu saya booking penginapan',
  'Hitung biaya 2 malam 3 orang Rp 350rb/hari',
  'Status booking saya',
]

const QUICK_ACTIONS = [
  { icon: '🏖️', label: 'Rekomendasi wisata populer' },
  { icon: '🏨', label: 'Cari penginapan terdekat' },
  { icon: '📋', label: 'Cara booking & bayar' },
  { icon: '🎯', label: 'Wisata keluarga murah' },
  { icon: '🍜', label: 'Kuliner Kemiling' },
]

export default function AIGuide() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [autoSpeak, setAutoSpeak] = useState(true)
  const [playingMessageId, setPlayingMessageId] = useState<number | null>(null)

  if (!authLoading && !user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoginRequiredModal
          open
          title="Login diperlukan"
          message="AI Guide hanya bisa diakses setelah login."
          confirmLabel="Login"
          cancelLabel="Kembali"
          onClose={() => navigate('/')}
          onConfirm={() => {
            navigate('/login', { state: { from: '/guide' } })
          }}
        />
      </div>
    )
  }

  const chatEndRef = useRef<HTMLDivElement>(null)
  const textInputRef = useRef<HTMLTextAreaElement>(null)
  const messagesRef = useRef(messages)
  messagesRef.current = messages

  const { speak, stop: stopSpeech } = useTextToSpeech()

  const resizeInput = useCallback((el: HTMLTextAreaElement) => {
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [])

  const handleSendMessage = useCallback(
    async (text?: string, fromVoice = false) => {
      const messageText = (text ?? inputText).trim()
      if (!messageText || isTyping) return

      setError(null)
      stopSpeech()
      setPlayingMessageId(null)

      const userMessage: Message = {
        id: Date.now(),
        text: messageText,
        sender: 'user',
        timestamp: new Date(),
      }

      const historyForApi: ChatTurn[] = messagesRef.current
        .filter((m) => m.sender === 'user' || m.sender === 'bot')
        .map((m) => ({
          role: m.sender === 'user' ? ('user' as const) : ('model' as const),
          text: m.text,
        }))

      setMessages((prev) => [...prev, userMessage])
      setInputText('')
      if (textInputRef.current) {
        textInputRef.current.style.height = 'auto'
      }
      setIsTyping(true)

      try {
        const { reply, recommendations } = await generateGeminiResponse(
          historyForApi,
          messageText
        )
        const botId = Date.now() + 1
        const botMessage: Message = {
          id: botId,
          text: reply,
          sender: 'bot',
          timestamp: new Date(),
          recommendations,
        }
        setMessages((prev) => [...prev, botMessage])

        if (autoSpeak || fromVoice) {
          const speakText = reply.replace(
            /\[\[(?:wisata|booking):\d+\|([^\]]+)\]\]/g,
            '$1'
          )
          speak(speakText, botId, (playing) =>
            setPlayingMessageId(playing ? botId : null)
          )
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'Terjadi kesalahan. Coba lagi.'
        setError(msg)
        const botMessage: Message = {
          id: Date.now() + 1,
          text: `Maaf, saya tidak bisa menjawab saat ini. ${msg}`,
          sender: 'bot',
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
      } finally {
        setIsTyping(false)
      }
    },
    [inputText, isTyping, autoSpeak, speak, stopSpeech]
  )

  const voiceInput = useVoiceInput({
    onTranscript: (text) => {
      setInputText(text)
      if (textInputRef.current) resizeInput(textInputRef.current)
    },
    onAutoSend: (text) => {
      setInputText('')
      handleSendMessage(text, true)
    },
  })

  const { setInputSnapshot } = voiceInput
  useEffect(() => {
    setInputSnapshot(inputText)
  }, [inputText, setInputSnapshot])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    textInputRef.current?.focus()
  }, [])

  const handleSpeak = (messageId: number, text: string) => {
    speak(text, messageId, (playing) =>
      setPlayingMessageId(playing ? messageId : null)
    )
  }

  const handleNewChat = () => {
    stopSpeech()
    setPlayingMessageId(null)
    setMessages([])
    setInputText('')
    setError(null)
  }

  const sendChip = (label: string) => {
    handleSendMessage(label)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex h-[calc(100vh-56px)]">
        {/* Sidebar */}
        <div className="hidden lg:flex w-64 bg-white border-r border-gray-200 flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#2d5f3f] rounded-lg flex items-center justify-center">
                <span className="text-xl">🤖</span>
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">DeKit Bot</h2>
                <span className="text-xs text-green-500 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                  Online · Voice
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNewChat}
              className="w-full bg-[#2d5f3f] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#234a32] transition flex items-center justify-center space-x-2"
            >
              <span>+ Obrolan Baru</span>
            </button>

            <label className="mt-3 flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
                className="rounded border-gray-300 text-[#2d5f3f] focus:ring-[#2d5f3f]"
              />
              Auto putar suara balasan
            </label>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
              Saran cepat
            </h3>
            <div className="flex flex-col gap-1">
              {CHIP_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendChip(chip)}
                  className="text-left text-sm px-3 py-2 rounded-lg border border-gray-200 hover:bg-[#e8f0e8] hover:border-[#2d5f3f]/30 transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Chat */}
        <div className="flex-1 flex flex-col bg-gray-50 min-w-0">
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {messages.length === 0 ? (
              <div className="max-w-3xl mx-auto">
                <div className="bg-gradient-to-br from-[#2d5f3f] to-[#1a3a28] rounded-2xl p-8 text-white text-center mb-8">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">🎙️</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold mb-3">
                    Halo! Saya DeKit Bot
                  </h1>
                  <p className="text-white/90 mb-2">
                    Rekomendasi wisata dari database DesaKita & bantuan booking penginapan
                  </p>
                  <p className="text-sm text-white/75">
                    {user
                      ? `Halo ${user.name} — tanya status booking atau minta rekomendasi`
                      : 'Login untuk bantuan booking & riwayat · Kemiling & Lampung'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 justify-center mb-6 lg:hidden">
                  {CHIP_SUGGESTIONS.slice(0, 3).map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendChip(chip)}
                      className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-full hover:bg-gray-50"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 justify-center mb-8">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => sendChip(action.label)}
                      className="bg-white hover:bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl transition shadow-sm hover:shadow-md flex items-center space-x-2"
                    >
                      <span className="text-xl">{action.icon}</span>
                      <span className="text-sm font-medium text-gray-700">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`flex items-start gap-2 max-w-[85%] ${
                        message.sender === 'user' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          message.sender === 'user'
                            ? 'bg-[#2d5f3f]'
                            : 'bg-gray-300'
                        }`}
                      >
                        {message.sender === 'user' ? (
                          <span className="text-white text-sm">👤</span>
                        ) : (
                          <span>🤖</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <div
                          className={`rounded-2xl px-4 py-3 ${
                            message.sender === 'user'
                              ? 'bg-[#2d5f3f] text-white'
                              : 'bg-white text-gray-900 shadow-sm'
                          }`}
                        >
                          {message.sender === 'bot' ? (
                            <ChatMessageBody
                              text={message.text}
                              recommendations={message.recommendations}
                            />
                          ) : (
                            <p className="text-sm whitespace-pre-wrap break-words">
                              {message.text}
                            </p>
                          )}
                        </div>
                        {message.sender === 'bot' && (
                          <button
                            type="button"
                            onClick={() => handleSpeak(message.id, message.text)}
                            className={`self-start text-xs px-2 py-1 rounded-md transition ${
                              playingMessageId === message.id
                                ? 'bg-red-100 text-red-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {playingMessageId === message.id
                              ? '⏹ Hentikan'
                              : '🔊 Putar suara'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                        🤖
                      </div>
                      <div className="bg-white rounded-2xl px-4 py-3 shadow-sm">
                        <div className="flex gap-1.5">
                          <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                          <span
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: '0.15s' }}
                          />
                          <span
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: '0.3s' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          {/* Recording indicator */}
          {voiceInput.isRecording && (
            <div className="px-4 py-2 bg-red-50 border-t border-red-100 flex items-center justify-center gap-3 text-red-700 text-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              Merekam… {voiceInput.recTimeLabel}
              <span className="text-red-500/80">— klik mikrofon untuk kirim</span>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-200 bg-white p-4">
            <div className="max-w-3xl mx-auto">
              {error && (
                <p className="text-xs text-red-600 mb-2 text-center">{error}</p>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSendMessage()
                }}
                className="flex items-end gap-2"
              >
                <button
                  type="button"
                  onClick={voiceInput.toggleRecording}
                  disabled={!voiceInput.supported || isTyping}
                  title={
                    voiceInput.supported
                      ? voiceInput.isRecording
                        ? 'Berhenti & kirim'
                        : 'Voice input (Bahasa Indonesia)'
                      : 'Browser tidak mendukung voice input'
                  }
                  className={`shrink-0 p-3 rounded-xl border transition disabled:opacity-40 disabled:cursor-not-allowed ${
                    voiceInput.isRecording
                      ? 'bg-red-500 border-red-500 text-white animate-pulse'
                      : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </button>

                <div className="flex-1 min-w-0">
                  <textarea
                    ref={textInputRef}
                    value={inputText}
                    onChange={(e) => {
                      setInputText(e.target.value)
                      resizeInput(e.target)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                    placeholder={
                      voiceInput.isRecording
                        ? 'Mendengarkan…'
                        : 'Ketik atau gunakan mikrofon…'
                    }
                    rows={1}
                    disabled={isTyping}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2d5f3f] focus:border-transparent resize-none disabled:opacity-60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping}
                  className="shrink-0 bg-[#2d5f3f] text-white p-3 rounded-xl hover:bg-[#234a32] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Chrome/Edge direkomendasikan untuk voice · Izinkan akses mikrofon
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
