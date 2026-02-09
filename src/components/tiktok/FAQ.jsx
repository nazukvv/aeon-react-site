import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQItem = memo(function FAQItem({ id, question, answer, isOpen, onToggle }) {
  const contentRef = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (isOpen) {
      setHeight(contentRef.current?.scrollHeight ?? 0)
    } else {
      setHeight(0)
    }
  }, [answer, isOpen])

  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`}>
      <button
        className="faq-question"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
      >
        <span>{question}</span>
        <ChevronDown className={`faq-chevron ${isOpen ? 'rotated' : ''}`} size={20} />
      </button>
      <div
        id={`faq-panel-${id}`}
        className="faq-answer"
        style={{
          height: `${height}px`,
          opacity: isOpen ? 1 : 0,
          transform: isOpen ? 'translateY(0)' : 'translateY(-10px)',
          transition: isOpen
            ? 'height 300ms cubic-bezier(0.4, 0, 0.2, 1), opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), transform 300ms cubic-bezier(0.4, 0, 0.2, 1)'
            : 'height 200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms cubic-bezier(0.4, 0, 0.2, 1), transform 200ms cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className="faq-answer-content">
          {answer}
        </div>
      </div>
    </div>
  )
})

export default function FAQ({ items }) {
  const [openIndexes, setOpenIndexes] = useState(() => new Set([0]))

  const toggleIndex = useCallback((index) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }, [])

  const mappedItems = useMemo(() => items.map((item, index) => ({
    id: index,
    question: item.question,
    answer: item.answer
  })), [items])

  return (
    <div className="faq-list">
      {mappedItems.map((item) => (
        <FAQItem
          key={item.question}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={openIndexes.has(item.id)}
          onToggle={() => toggleIndex(item.id)}
        />
      ))}
    </div>
  )
}
