import { Check, ShieldCheck } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const HOLD_TIME = 1400

export default function OrbitCheck({ verified, onVerify, minimal = false }) {
  const [holding, setHolding] = useState(false)
  const [progress, setProgress] = useState(verified ? 100 : 0)
  const timer = useRef(null)
  const progressTimer = useRef(null)
  const startedAt = useRef(0)
  const completed = useRef(false)
  const reduceMotion = useReducedMotion()

  function start(event) {
    if (verified || completed.current || timer.current) return
    if (
      event?.pointerId !== undefined &&
      event.currentTarget.setPointerCapture
    ) {
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    startedAt.current = performance.now()
    setProgress(0)
    setHolding(true)
    progressTimer.current = window.setInterval(() => {
      const elapsed = performance.now() - startedAt.current
      setProgress(Math.min(99, Math.round((elapsed / HOLD_TIME) * 100)))
    }, 50)
    timer.current = window.setTimeout(
      () => {
        timer.current = null
        window.clearInterval(progressTimer.current)
        progressTimer.current = null
        completed.current = true
        setProgress(100)
        setHolding(false)
        onVerify()
      },
      reduceMotion ? 700 : HOLD_TIME,
    )
  }

  function stop(event) {
    if (
      event?.pointerId !== undefined &&
      event.currentTarget.hasPointerCapture?.(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    if (verified || completed.current) return
    window.clearTimeout(timer.current)
    window.clearInterval(progressTimer.current)
    timer.current = null
    progressTimer.current = null
    setProgress(0)
    setHolding(false)
  }

  useEffect(() => {
    if (!verified) {
      completed.current = false
      window.clearTimeout(timer.current)
      window.clearInterval(progressTimer.current)
      timer.current = null
      progressTimer.current = null
      setProgress(0)
      setHolding(false)
    } else {
      setProgress(100)
    }
  }, [verified])

  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      window.clearInterval(progressTimer.current)
    },
    [],
  )

  return (
    <div
      className={
        minimal
          ? "border-y border-[#cbd5d0] py-5"
          : "rounded-[1.75rem] border border-[#d8dfda] bg-white/80 p-5 shadow-[0_18px_50px_rgba(55,72,66,0.08)]"
      }
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#788983]">
            Step 1 · Human check
          </p>
          <p className="mt-1 text-sm text-[#40534d]">
            {verified
              ? "Complete. Continue below."
              : holding
                ? `Keep holding · ${progress}%`
                : "Hold the center until it reaches 100%"}
          </p>
        </div>
        <ShieldCheck size={18} className="text-[#708f83]" />
      </div>

      <motion.button
        type="button"
        className="relative mx-auto mt-5 block size-32 touch-none rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6f8f83]"
        onPointerDown={start}
        onPointerUp={stop}
        onPointerCancel={stop}
        onContextMenu={(event) => event.preventDefault()}
        onBlur={stop}
        onKeyDown={(event) => {
          if ((event.key === " " || event.key === "Enter") && !event.repeat) {
            event.preventDefault()
            start()
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") stop()
        }}
        whileTap={verified ? undefined : { scale: 0.97 }}
        aria-label={
          verified
            ? "Human verification complete"
            : "Press and hold to complete human verification"
        }
        aria-pressed={verified}
      >
        <motion.span
          className="absolute inset-0 rounded-full border border-[#cbd7d2]"
          animate={
            verified
              ? { rotate: 180, scale: 1.04 }
              : holding
                ? { rotate: 120, scale: 1.06 }
                : { rotate: 0, scale: 1 }
          }
          transition={{
            duration: verified ? 0.6 : 1.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        <motion.span
          className="absolute inset-3 rounded-full border border-dashed border-[#9fb3ab]"
          animate={{ rotate: verified ? -180 : holding ? -240 : 0 }}
          transition={{ duration: holding ? 1.8 : 0.6, ease: "linear" }}
        />
        <svg
          className="absolute inset-2 size-28 -rotate-90"
          viewBox="0 0 112 112"
          aria-hidden="true"
        >
          <motion.circle
            cx="56"
            cy="56"
            r="51"
            fill="none"
            stroke="#789b8d"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            initial={false}
            animate={{ pathLength: verified || holding ? 1 : 0 }}
            transition={{
              duration: verified ? 0.35 : HOLD_TIME / 1000,
              ease: verified ? "easeOut" : "linear",
            }}
          />
        </svg>
        <motion.span
          className={`absolute inset-7 flex items-center justify-center rounded-full ${
            verified
              ? "bg-[#dcebe4] text-[#356252]"
              : "bg-[#edf2ef] text-[#60766e]"
          }`}
          animate={
            verified
              ? { scale: [0.9, 1.08, 1] }
              : holding
                ? { scale: [1, 1.04, 1] }
                : { scale: 1 }
          }
          transition={{
            duration: verified ? 0.5 : 1.2,
            repeat: holding && !reduceMotion ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          {verified ? (
            <Check size={26} />
          ) : (
            <span className="size-2 rounded-full bg-current" />
          )}
        </motion.span>
        {[0, 1, 2].map((item) => (
          <motion.span
            key={item}
            className="absolute left-1/2 top-1/2 size-2 rounded-full bg-[#8ba69b]"
            style={{ marginLeft: -4, marginTop: -4 }}
            animate={
              verified
                ? { x: 0, y: 0, opacity: 0 }
                : {
                    rotate: holding ? 360 : 0,
                    x: 46,
                    opacity: 1,
                  }
            }
            transition={{
              rotate: {
                duration: 1.4 + item * 0.18,
                repeat: holding && !reduceMotion ? Infinity : 0,
                ease: "linear",
              },
              duration: 0.5,
            }}
          />
        ))}
      </motion.button>
      <p className="mt-4 text-center text-xs leading-5 text-[#83918c]">
        {verified
          ? "You do not need to hold it again."
          : "Release early to restart. No puzzle or text entry is required."}
      </p>
    </div>
  )
}
