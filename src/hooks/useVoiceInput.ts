import { useCallback, useEffect, useRef, useState } from 'react'

function getSpeechRecognition(): (new () => SpeechRecognition) | null {
  const w = window as Window & {
    SpeechRecognition?: new () => SpeechRecognition
    webkitSpeechRecognition?: new () => SpeechRecognition
  }
  return w.SpeechRecognition || w.webkitSpeechRecognition || null
}

interface UseVoiceInputOptions {
  onTranscript: (text: string) => void
  onAutoSend: (text: string) => void
  lang?: string
}

export function useVoiceInput({
  onTranscript,
  onAutoSend,
  lang = 'id-ID',
}: UseVoiceInputOptions) {
  const [isRecording, setIsRecording] = useState(false)
  const [recSeconds, setRecSeconds] = useState(0)
  const [supported, setSupported] = useState(true)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const isRecordingRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const inputValueRef = useRef('')

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const stopRecording = useCallback(
    (autoSend = false) => {
      isRecordingRef.current = false
      setIsRecording(false)
      clearTimer()

      const text = inputValueRef.current.trim()
      if (autoSend && text) {
        onAutoSend(text)
      }
    },
    [clearTimer, onAutoSend]
  )

  useEffect(() => {
    const RecognitionCtor = getSpeechRecognition()
    if (!RecognitionCtor) {
      setSupported(false)
      return
    }

    const recognition = new RecognitionCtor()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = lang

    recognition.onstart = () => {
      isRecordingRef.current = true
      setIsRecording(true)
      setRecSeconds(0)
      timerRef.current = setInterval(() => {
        setRecSeconds((s) => s + 1)
      }, 1000)
    }

    recognition.onresult = (e: SpeechRecognitionEvent) => {
      let finalTranscript = ''
      let interimTranscript = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          finalTranscript += e.results[i][0].transcript
        } else {
          interimTranscript += e.results[i][0].transcript
        }
      }
      const combined = (finalTranscript + interimTranscript).trim()
      inputValueRef.current = combined
      onTranscript(combined)
    }

    recognition.onerror = (e: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', e.error)
      stopRecording()
      if (e.error === 'not-allowed') {
        alert(
          'Akses mikrofon ditolak. Silakan izinkan akses mikrofon di browser Anda.'
        )
      }
    }

    recognition.onend = () => {
      if (isRecordingRef.current) {
        stopRecording(true)
      }
    }

    recognitionRef.current = recognition

    return () => {
      clearTimer()
      try {
        recognition.abort()
      } catch {
        /* ignore */
      }
    }
  }, [lang, onTranscript, stopRecording, clearTimer])

  const setInputSnapshot = useCallback((value: string) => {
    inputValueRef.current = value
  }, [])

  const toggleRecording = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition || !supported) return

    if (isRecordingRef.current) {
      recognition.stop()
      const text = inputValueRef.current.trim()
      stopRecording(false)
      if (text) onAutoSend(text)
    } else {
      inputValueRef.current = ''
      onTranscript('')
      try {
        recognition.start()
      } catch (e) {
        console.error(e)
      }
    }
  }, [supported, stopRecording, onAutoSend, onTranscript])

  const formatRecTime = useCallback(() => {
    const m = Math.floor(recSeconds / 60)
    const s = recSeconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }, [recSeconds])

  return {
    supported,
    isRecording,
    recTimeLabel: formatRecTime(),
    toggleRecording,
    setInputSnapshot,
  }
}
