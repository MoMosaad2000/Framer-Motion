// src/pages/TextMotionDemo.jsx
import { useMemo, useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'

/** Helper: يقسم النص لحروف مع مسافات محفوظة */
function useLetters(text) {
  return useMemo(() => text.split('').map((ch, i) => ({ ch, i })), [text])
}

/** A) Color Morph Headline */
function ColorMorph() {
  return (
    <section style={{ marginTop: 24 }}>
      <h2 style={{ marginTop: 0 }}>A) Color Morph Headline</h2>
      <Motion.h1
        style={{ fontSize: 42, margin: '12px 0' }}
        animate={{ color: ['#c084fc', '#60a5fa', '#34d399', '#c084fc'] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        Motion makes text feel alive
      </Motion.h1>
    </section>
  )
}


const parent = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.035, delayChildren: 0.15 }
  }
}
const childDrop = {
  hidden: { y: '100%', opacity: 0 },
  show:   { y: '0%',   opacity: 1, transition: { type: 'spring', stiffness: 420, damping: 28 } }
}

/** B) Staggered Letters (نزول حرف-بحرف) + Replay */
function StaggeredLetters() {
  const [key, setKey] = useState(0)
  const letters = useLetters('Framer Motion Text — letter by letter')

  return (
    <section style={{ marginTop: 24 }}>
      <h2 style={{ marginTop: 0 }}>B) Staggered Letters (letter-by-letter)</h2>
      <button onClick={() => setKey(k => k + 1)} style={{ padding: '8px 12px', borderRadius: 8 }}>
        Replay
      </button>

      <div style={{ overflow: 'hidden', marginTop: 12 }}>
        <AnimatePresence mode="wait">
          <Motion.div
            key={key}
            variants={parent}
            initial="hidden"
            animate="show"
            style={{ display: 'inline-flex', flexWrap: 'wrap', fontSize: 34, lineHeight: 1.2 }}
            role="text"
            aria-label="Framer Motion Text — letter by letter"
          >
            {letters.map(({ ch, i }) => (
              <Motion.span
                key={i}
                variants={childDrop}
                style={{ display: 'inline-block', whiteSpace: 'pre' }}
              >
                {ch}
              </Motion.span>
            ))}
          </Motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/** C) Up/Down Loop (يطّلع وينزل بهدوء) */
function UpDownLoop() {
  return (
    <section style={{ marginTop: 24 }}>
      <h2 style={{ marginTop: 0 }}>C) Up/Down Loop</h2>
      <Motion.p
        style={{ fontSize: 22 }}
        animate={{ y: [0, -6, 0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        Smooth & readable micro-motion
      </Motion.p>
    </section>
  )
}

export default function TextMotionDemo() {
  return (
    <section>
      <h1>Text Motion Demo</h1>  
      <ColorMorph />
      <StaggeredLetters />
      <UpDownLoop />
    </section>
  )
}
