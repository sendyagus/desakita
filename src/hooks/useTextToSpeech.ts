import { useCallback, useEffect, useRef } from 'react'

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/```[\s\S]*?```/g, '[kode program]')
    .replace(/[*_#`]/g, '')
    .substring(0, 1000)
}

export function useTextToSpeech() {
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const activeMessageIdRef = useRef<number | null>(null)

  useEffect(() => {
    const loadVoices = () => window.speechSynthesis.getVoices()
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  const stop = useCallback(() => {
    window.speechSynthesis.cancel()
    activeUtteranceRef.current = null
    activeMessageIdRef.current = null
  }, [])

  const speak = useCallback(
    (text: string, messageId: number, onStateChange?: (playing: boolean) => void) => {
      if (
        activeMessageIdRef.current === messageId &&
        window.speechSynthesis.speaking
      ) {
        stop()
        onStateChange?.(false)
        return
      }

      stop()

      const cleanText = cleanTextForSpeech(text)
      const utterance = new SpeechSynthesisUtterance(cleanText)

      const voices = window.speechSynthesis.getVoices()
      const idVoice = voices.find(
        (v) => v.lang.includes('id') || v.lang.includes('ID')
      )
      if (idVoice) utterance.voice = idVoice
      utterance.lang = 'id-ID'
      utterance.rate = 0.95
      utterance.pitch = 1.05

      utterance.onstart = () => {
        activeUtteranceRef.current = utterance
        activeMessageIdRef.current = messageId
        onStateChange?.(true)
      }

      const finish = () => {
        activeUtteranceRef.current = null
        activeMessageIdRef.current = null
        onStateChange?.(false)
      }

      utterance.onend = finish
      utterance.onerror = finish

      window.speechSynthesis.speak(utterance)
    },
    [stop]
  )

  const isPlaying = useCallback(
    (messageId: number) => activeMessageIdRef.current === messageId,
    []
  )

  return { speak, stop, isPlaying }
}
