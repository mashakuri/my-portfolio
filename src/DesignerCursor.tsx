import { useEffect, useRef, useState } from "react"

// plain: just the crosshair (no selection boxes or X/Y numbers), used on the opening screen
export default function DesignerCursor({ modalOpen = false, plain = false }: { modalOpen?: boolean, plain?: boolean }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [box, setBox] = useState<{ top: number; left: number; width: number; height: number; label: string } | null>(null)
  const rafRef = useRef<number | null>(null)
  const last = useRef<{ x: number; y: number } | null>(null)
  const R = 10, ARM = 7, DOT = 2
  const C = "#C6B3E3"
  const INK = "#7E6996" // muted text purple

  // leaving the opening screen: drop any box that was measured while it was showing
  useEffect(() => { if (plain) setBox(null) }, [plain])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (modalOpen) { setVisible(false); return }
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY })
        rafRef.current = null
      })
      setVisible(true)
      last.current = { x: e.clientX, y: e.clientY }
      updateBox(e.target as Element)
    }
    // Draw the selection box around whatever link/heading/button is under the cursor
    const updateBox = (target: Element | null) => {
      const el = target?.closest('h1,a,button') as HTMLElement | null
      // elements that draw their own frame (like the name) are skipped so there's no double box
      if (el && !el.closest('[data-own-frame]') && el.offsetWidth < window.innerWidth * 0.95) {
        const r = el.getBoundingClientRect()
        setBox({ top: r.top, left: r.left, width: r.width, height: r.height, label: el.tagName.toLowerCase() })
      } else {
        setBox(null)
      }
    }
    // When the page scrolls under a still mouse, re-check what's under it so the box doesn't get left behind
    const onScroll = () => {
      if (!last.current) return
      updateBox(document.elementFromPoint(last.current.x, last.current.y))
    }
    document.addEventListener("scroll", onScroll, true)
    document.addEventListener("mousemove", onMove)
    document.addEventListener("mouseleave", () => setVisible(false))
    document.addEventListener("mouseenter", () => { if (!modalOpen) setVisible(true) })
    return () => {
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("scroll", onScroll, true)
    }
  }, [modalOpen])

  return (
    <>
      <style>{`* { cursor: ${modalOpen ? 'auto' : 'none'} !important; }`}</style>
      {visible && !modalOpen && (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 99999 }}>
          {box && !plain && (
            <div style={{ position: 'fixed', top: box.top, left: box.left, width: box.width, height: box.height, border: `1px dashed ${C}`, boxSizing: 'border-box', pointerEvents: 'none' }}>
              {[{ top: -3, left: -3 }, { top: -3, right: -3 }, { bottom: -3, left: -3 }, { bottom: -3, right: -3 }].map((s, i) => (
                <div key={i} style={{ position: 'absolute', width: 5, height: 5, border: `1.5px solid ${C}`, background: '#f5f5f5', boxSizing: 'border-box', ...s as any }} />
              ))}
              <div style={{ position: 'absolute', top: -18, left: 0, background: C, color: '#fff', fontSize: 9, fontFamily: 'monospace', padding: '1px 5px' }}>{box.label}</div>
            </div>
          )}
          <svg style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh" }}>
            <line x1={pos.x} y1={pos.y - R - ARM} x2={pos.x} y2={pos.y} stroke={C} strokeWidth={1.1} strokeLinecap="square" />
            <line x1={pos.x} y1={pos.y} x2={pos.x} y2={pos.y + R + ARM} stroke={C} strokeWidth={1.1} strokeLinecap="square" />
            <line x1={pos.x - R - ARM} y1={pos.y} x2={pos.x} y2={pos.y} stroke={C} strokeWidth={1.1} strokeLinecap="square" />
            <line x1={pos.x} y1={pos.y} x2={pos.x + R + ARM} y2={pos.y} stroke={C} strokeWidth={1.1} strokeLinecap="square" />
            <circle cx={pos.x} cy={pos.y} r={R} fill="none" stroke={C} strokeWidth={1.1} />
            <circle cx={pos.x} cy={pos.y} r={DOT} fill={C} />
          </svg>
          <div style={{ position: "fixed", left: pos.x + R + ARM + 6, top: pos.y - 11, fontFamily: "monospace", fontSize: 11, lineHeight: 1.8, color: INK, userSelect: "none", whiteSpace: "nowrap", opacity: plain ? 0 : 1, transition: "opacity 0.3s ease" }}>
            <div>X: {Math.round(pos.x)}</div>
            <div>Y: {Math.round(pos.y)}</div>
          </div>
        </div>
      )}
    </>
  )
}