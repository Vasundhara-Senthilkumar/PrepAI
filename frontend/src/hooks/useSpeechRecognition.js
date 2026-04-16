import { useEffect, useRef, useState } from "react"

export default function useSpeechRecognition() {
  const [transcript, setTranscript] = useState("")
  const [listening,  setListening]  = useState(false)
  const recognitionRef              = useRef(null)

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop?.()
    }
  }, [])

  const start = () => {
    setTranscript("")
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return alert("Speech recognition not supported in this browser")

    recognitionRef.current?.stop?.()

    const recognition      = new SR()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang       = "en-US"

    recognition.onresult = (e) => {
      let text = ""
      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript
      }
      setTranscript(text.trim())
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.start()
    recognitionRef.current = recognition
    setListening(true)
  }

  const stop = () => {
    if (recognitionRef.current) recognitionRef.current.stop()
    setListening(false)
  }

  const reset = () => setTranscript("")

  return { transcript, listening, start, stop, reset }
}
