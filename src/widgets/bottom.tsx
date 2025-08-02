"use client"

import { ChanceLogo, GiftsLogo, MarketLogo, TaskLogo, WheelLogo } from "@/shared/icons"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

const icons = [
  { Comp: TaskLogo, key: 'task', label: 'Задания', path: '/tasks' },
  { Comp: ChanceLogo, key: 'chance', label: 'Шанс', path: '/chance' },
  { Comp: WheelLogo, key: 'wheel', label: 'Колесо', path: '/' },
  { Comp: MarketLogo, key: 'market', label: 'Маркет', path: '/shop' },
  { Comp: GiftsLogo, key: 'gifts', label: 'Гифты', path: '/gift' },
]

export const Bottom = () => {
  const router = useRouter()
  const pathname = usePathname()
  const [active, setActive] = useState('wheel')

  useEffect(() => {
    const currentIcon = icons.find(icon => icon.path === pathname)
    if (currentIcon) {
      setActive(currentIcon.key)
    }
  }, [pathname])

  const handleClick = (key: string, path: string | null) => {
    setActive(key)
    if (path) router.push(path)
  }

  return (
    <div className="fixed w-[100%] max-w-[480px] transition-all duration-500 opacity-[100%] bottom-[-2px] flex items-center py-4 justify-between bg-[#2F2F2F] rounded-t-[10px] h-[76px] z-50 px-4">
      {icons.map(({ Comp, key, label, path }, idx) => {
        const isRight = idx < 3
        return (
          <motion.button
            key={key}
            onClick={() => handleClick(key, path)}
            className="flex items-center justify-center bg-transparent border-none outline-none p-0 m-0 relative"
            initial={false}
            animate={active === key ? { scale: 1.05 } : { scale: 1 }}
            transition={{ 
              type: 'spring', 
              stiffness: 300, 
              damping: 25,
              duration: 0.4
            }}
            style={{ background: 'none' }}
          >
            <motion.div
              className={`flex items-center gap-[5px] transition-all duration-300 cursor-pointer justify-center overflow-hidden ${isRight ? 'flex-row' : 'flex-row-reverse'}`}
              animate={active === key ? {
                border: '2px solid #318497',
                borderRadius: '20px',
                padding: '8px 12px',
                background: 'rgba(49, 132, 151, 0.07)',
                minWidth: 80,
              } : {
                border: '2px solid rgba(49, 132, 151, 0)',
                borderRadius: '20px',
                padding: 8,
                background: 'transparent',
                minWidth: 0,
              }}
              transition={{ 
                type: 'tween', 
                duration: 0.5,
                ease: [0.4, 0.0, 0.2, 1]
              }}
            >
              <motion.div
                transition={{ 
                  duration: 0.4,
                  ease: [0.4, 0.0, 0.2, 1]
                }}
              >
                <Comp className="transition-colors duration-400" color={active === key ? '#318497' : '#979797'} />
              </motion.div>
              <AnimatePresence mode="wait">
                {active === key && (
                  <motion.span
                    key={label}
                    initial={{ opacity: 0, x: isRight ? -20 : 20, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: isRight ? 20 : -20, scale: 0.8 }}
                    transition={{ 
                      duration: 0.4,
                      ease: [0.4, 0.0, 0.2, 1]
                    }}
                    className={`text-[#318497] transition-all duration-100 text-[13px] font-semibold whitespace-nowrap ${isRight ? 'ml-2' : 'mr-2'}`}
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.button>
        )
      })}
    </div>
  )
}