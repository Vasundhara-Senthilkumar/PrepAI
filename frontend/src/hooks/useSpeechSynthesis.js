import { useCallback, useEffect, useRef, useState } from "react"

export default function useSpeechSynthesis() {
  const synthRef = useRef(typeof window !== "undefined" ? window.speechSynthesis : null)
  const utteranceRef = useRef(null)
  const [supported, setSupported] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    const synth = synthRef.current
    setSupported(Boolean(synth))

    return () => {
      synth?.cancel()
    }
  }, [])

  const speak = useCallback((text) => {
    const synth = synthRef.current
    if (!synth || !text?.trim()) return false

    synth.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.96
    utterance.pitch = 1
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    utteranceRef.current = utterance
    synth.speak(utterance)
    return true
  }, [])

  const stop = useCallback(() => {
    synthRef.current?.cancel()
    setSpeaking(false)
  }, [])

  return { supported, speaking, speak, stop }
}
