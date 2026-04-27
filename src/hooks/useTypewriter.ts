'use client'

import { useState, useEffect, useRef } from 'react'

interface UseTypewriterOptions {
  words: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
}

export function useTypewriter({
  words,
  typingSpeed = 80,
  deletingSpeed = 60,
  pauseMs = 1800,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]

    const handleType = () => {
      setDisplayText((current) => {
        if (isDeleting) {
          // Deleting
          const nextText = current.substring(0, current.length - 1)
          if (nextText === '') {
            setIsDeleting(false)
            setWordIndex((prev) => prev + 1)
            return nextText
          }
          return nextText
        } else {
          // Typing
          const nextText = current.substring(0, current.length + 1)
          if (nextText === currentWord) {
            timerRef.current = setTimeout(() => setIsDeleting(true), pauseMs)
            return nextText
          }
          return nextText
        }
      })
    }

    const speed = isDeleting ? deletingSpeed : typingSpeed
    // Only set the next tic if we aren't pausing
    if (!(displayText === currentWord && !isDeleting)) {
      timerRef.current = setTimeout(handleType, speed)
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [displayText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs])

  return { displayText, isDeleting }
}
