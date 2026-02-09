import { memo, useCallback, useEffect, useRef, useState } from 'react'

const ContentIdeasSlider = memo(function ContentIdeasSlider({ ideas }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef(null)
  const touchStartX = useRef(0)
  const touchDeltaX = useRef(0)

  const total = ideas.length

  const goTo = useCallback((index) => {
    setCurrentIndex((index + total) % total)
  }, [total])

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total)
  }, [total])

  useEffect(() => {
    if (isPaused || total <= 1) {
      return
    }

    intervalRef.current = window.setInterval(next, 3000)

    return () => window.clearInterval(intervalRef.current)
  }, [isPaused, next, total])

  useEffect(() => {
    if (currentIndex >= total) {
      setCurrentIndex(0)
    }
  }, [currentIndex, total])

  const handleMouseEnter = useCallback(() => setIsPaused(true), [])
  const handleMouseLeave = useCallback(() => setIsPaused(false), [])

  const handleTouchStart = useCallback((event) => {
    setIsPaused(true)
    touchStartX.current = event.touches[0].clientX
    touchDeltaX.current = 0
  }, [])

  const handleTouchMove = useCallback((event) => {
    touchDeltaX.current = event.touches[0].clientX - touchStartX.current
  }, [])

  const handleTouchEnd = useCallback(() => {
    const threshold = 40
    if (touchDeltaX.current > threshold) {
      goTo(currentIndex - 1)
    } else if (touchDeltaX.current < -threshold) {
      goTo(currentIndex + 1)
    }
    setIsPaused(false)
  }, [currentIndex, goTo])

  if (!ideas?.length) {
    return null
  }

  return (
    <div
      className="ideas-slider"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Content ideas slider"
    >
      <div
        className="ideas-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {ideas.map((idea, index) => (
          <div className="idea-slide" key={`${idea}-${index}`}>
            <span>{idea}</span>
          </div>
        ))}
      </div>
      <div className="ideas-dots" role="tablist" aria-label="Slider dots">
        {ideas.map((_, index) => (
          <button
            key={`dot-${index}`}
            type="button"
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Go to idea ${index + 1}`}
            aria-pressed={index === currentIndex}
          />
        ))}
      </div>
    </div>
  )
})

export default ContentIdeasSlider
