"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { motion, useAnimation, useMotionValue } from "framer-motion"
import polygon from "../../public/img/polygon.svg"
import { ArrowRight } from "@/shared/icons"

const ITEM_WIDTH = 90
const VISIBLE_ITEMS = 1.5
const TOTAL_ITEMS = 25.8
const SPIN_DURATION = 6
const EXTRA_ROTATIONS = 3

export const FortuneWheel = () => {
    const [isSpinning, setIsSpinning] = useState(false)
    const [result, setResult] = useState<number | null>(null)
    const [items, setItems] = useState<Array<{ value: string; number: number }>>([])
    const controls = useAnimation()
    const x = useMotionValue(0)

    useEffect(() => {
        initializeItems()
    }, [])

    const initializeItems = () => {
        setItems(Array.from({ length: 28 }, (_, i) => ({ value: "V", number: i + 1 })))
    }

    useEffect(() => {
        const unsubscribe = x.onChange((latest) => {
            const wrappedX = latest % (ITEM_WIDTH * TOTAL_ITEMS)
            x.set(wrappedX)
        })
        return () => unsubscribe()
    }, [x])

    useEffect(() => {
        if (!isSpinning && result !== null) {
            console.log("Вращение завершено. Результат:", result)
        }
    }, [isSpinning, result])

    const handleSpin = async () => {
        if (!isSpinning) {
            setIsSpinning(true)
            setResult(null)

            const numbers = Array.from({ length: TOTAL_ITEMS }, (_, i) => i + 1)
            const result = 2
            const targetIndex = 13
            const centerOffset = Math.floor(VISIBLE_ITEMS / 3)
            const targetPosition = ITEM_WIDTH * (VISIBLE_ITEMS - 2.5)
            const spinDistance = ITEM_WIDTH * TOTAL_ITEMS * EXTRA_ROTATIONS - targetPosition + targetIndex * ITEM_WIDTH

            controls.set({ x: 0 })
            await controls.start({
                x: -spinDistance,
                transition: {
                    duration: SPIN_DURATION,
                    ease: [0.25, 0.1, 0.25, 1],
                },
            })

            setTimeout(() => {
                setResult(result)
                setItems(numbers.map((number) => ({ value: "V", number })))
                setIsSpinning(false)
            }, 500)
        }
    }

    return (
        <div className="flex flex-col relative items-center justify-center bg-border z-[50] w-full rounded-[20px] p-[1px] h-[200px]">
            <div className="w-full overflow-hidden z-[5] h-full relative">
                <motion.div
                    animate={controls}
                    style={{ x }}
                    className="flex flex-row items-center h-[100%] z-[100] gap-[10px] left-[-20px] absolute top-0 bottom-0"
                    initial={{ x: (-ITEM_WIDTH * (VISIBLE_ITEMS - 1.9)) / 2 }}
                >
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            className="w-[30vw] h-[30vw] bg-[#6182D1B2] rounded-[20px] mr-[2px] flex items-center z-[100] justify-center"
                            transition={{ duration: 0.3 }}
                        >
                            <div className="flex z-[100] items-center gap-3 px-4 py-2 rounded-xl">
                                <span className="text-white opacity-70 font-extrabold text-[42px]">{item.number}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="absolute z-10 h-full rounded-[20px] w-[350px] bg-cover" />
                <Image className="absolute rotate-90 top-[10px] left-[45%]" src={polygon || "/placeholder.svg"} alt="Top arrow" />

                <div className="absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2 w-[90px] border-zinc-600 pointer-events-none" />
                <div className="absolute left-[-25px] blur-[7px] h-full w-[50px] z-[101] bg-[#2F3133]"></div>
                <div className="absolute left-[-5px] h-full w-[10px] z-[101] bg-[#2F3133]"></div>
                <div className="absolute right-[-25px] blur-[7px] h-full w-[50px] z-[101] bg-[#2F3133]"></div>
                <div className="absolute right-[-5px] h-full w-[10px] z-[101] bg-[#2F3133]"></div>
            </div>
        
            <motion.button
                onClick={handleSpin}
                disabled={isSpinning}
                whileTap={{ scale: 0.98 }}
                className="flex w-full gap-2 h-[30px] rounded-[6px] cursor-pointer z-[50] items-center justify-center py-3 text-[12px] font-bold bg-[#318497] text-white"
            >
                Запустить колесо
            </motion.button>
        </div>
    )
}