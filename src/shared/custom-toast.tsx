"use client"

import { useEffect, useState } from "react"

interface Toast {
  id: string
  message: string
  visible: boolean
  entering: boolean
  leaving: boolean
  initialDuration?: number // Начальная длительность в миллисекундах
  className?: string
}

interface ToastOptions {
  position?: "top-center" | "bottom-center" | "top-right"
  duration?: number
  className?: string
}

const defaultOptions: ToastOptions = {
  position: "top-center",
  duration: 6000,
}

let zIndexCounter = 10000
let toastOrder: string[] = []

const CustomToast = ({ toast, index, onRemove }: { toast: Toast; index: number; onRemove: (id: string) => void }) => {
  const [timer, setTimer] = useState<number | null>(null)
  const [hasStarted, setHasStarted] = useState(false) // Флаг для отслеживания первого запуска

  const offsetY = index * 20
  const zIndex = 10000 + index // Новые тосты имеют больший z-index
  console.log(`Toast ${toast.id}: index=${index}, zIndex=${zIndex}`)

  const className = `
    flex items-center shadow-2xl absolute px-[8px] justify-center w-[100%] max-w-[400px]
    font-semibold text-[12px] h-[39px] rounded-[10px] bg-[#313131cc] text-white
    backdrop-blur-md
    ${toast.className || ""}
    transition-all duration-300 ease-in-out
    ${toast.visible ? "opacity-100" : "opacity-0"}
    ${toast.entering ? "translate-y-[-20px]" : ""}
    ${toast.leaving ? "translate-y-[-20px] opacity-0" : ""}
  `

  // Запуск таймера
  useEffect(() => {
    if (toast.visible && !hasStarted && toast.initialDuration) {
      const totalSeconds = Math.floor(toast.initialDuration / 1000)
      console.log(`Starting timer for toast ${toast.id}: ${totalSeconds} seconds`)
      setTimer(totalSeconds)
      setHasStarted(true)
    }
  }, [toast.visible, toast.initialDuration, toast.id, hasStarted])

  // Обработка таймера
  useEffect(() => {
    if (hasStarted && timer !== null && timer > 0) {
      console.log(`Starting interval for toast ${toast.id} with timer: ${timer}`)
      
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev !== null && prev > 0) {
            const newValue = prev - 1
            console.log(`Timer tick for ${toast.id}: ${newValue}`)
            
            if (newValue <= 0) {
              console.log(`Timer finished for ${toast.id}`)
              setTimeout(() => onRemove(toast.id), 0)
              return 0
            }
            
            return newValue
          }
          return prev
        })
      }, 1000)

      return () => {
        console.log(`Clearing interval for toast ${toast.id}`)
        clearInterval(interval)
      }
    }
  }, [hasStarted, timer, toast.id, onRemove])

  return (
    <div className="flex w-full px-[11px] justify-center pointer-events-none">
      <div
        className={className.trim()}
        style={{
          top: `${offsetY}px`,
          left: "50%",
          transform: `translateX(-50%)`,
          zIndex: zIndex,
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          filter: index === 0 ? "none" : "blur(0.5px)",
        }}
      >
        <>
          <svg className="absolute left-[8px] w-[30px] h-[30px]" viewBox="0 0 24 24">
            <path
              d="M12 2a10 10 0 0 0 0 20 10 10 0 0 0 0-20"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeDasharray={`${timer !== null ? (62.8 * timer) / 5 : 0} 62.8`}
              strokeDashoffset="0"
              className="transition-all duration-1000 ease-in-out"
            />
            <text x="12" y="16" textAnchor="middle" fill="#ffffff" fontSize="10">{timer !== null ? timer : 0}</text>
          </svg>
          <span className="font-medium mx-2">{toast.message}</span>
        </>
      </div>
    </div>
  )
}

export const showToast = (message: string, options: ToastOptions = {}) => {
  const mergedOptions = { ...defaultOptions, ...options }
  const toastId = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

  if (toastOrder.length >= 3) {
    const oldestId = toastOrder[0] // Берем самый старый тост
    setToasts((prev) =>
      prev.map((t) =>
        t.id === oldestId ? { ...t, visible: false, leaving: true } : t
      )
    )
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== oldestId))
      toastOrder = toastOrder.filter((id) => id !== oldestId)
    }, 300)
  }

  toastOrder = [...toastOrder, toastId]
  zIndexCounter++
  console.log(`zIndexCounter increased to: ${zIndexCounter}`)

  setToasts((prev) => [
    ...prev,
    { id: toastId, message, visible: true, entering: true, leaving: false, initialDuration: mergedOptions.duration }
  ])

  // Анимация появления (сверху вниз)
  setTimeout(() => {
    setToasts((prev) =>
      prev.map((t) =>
        t.id === toastId ? { ...t, entering: false } : t
      )
    )
  }, 300)

  return toastId
}

let setToasts: React.Dispatch<React.SetStateAction<Toast[]>> = () => {}

export const ToastContainer = () => {
  const [toasts, setToastsState] = useState<Toast[]>([])

  useEffect(() => {
    setToasts = setToastsState
    return () => {
      toastOrder = []
      zIndexCounter = 10000
    }
  }, [])

  const handleRemove = (id: string) => {
    setToastsState((prev) =>
      prev.map((t) => (t.id === id ? { ...t, visible: false, leaving: true } : t))
    )
    setTimeout(() => {
      setToastsState((prev) => prev.filter((t) => t.id !== id))
      toastOrder = toastOrder.filter((toastId) => toastId !== id)
    }, 300)
  }

  return (
    <div
      style={{
        top: 20,
        left: 0,
        right: 0,
        position: "absolute",
        margin: 0,
        padding: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      {toasts.map((toast, index) => (
        <CustomToast
          key={toast.id}
          toast={toast}
          index={toasts.length - 1 - index}
          onRemove={handleRemove}
        />
      ))}
    </div>
  )
}