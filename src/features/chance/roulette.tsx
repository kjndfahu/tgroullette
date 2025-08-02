"use client"

import Image from "next/image"
import { FC, useEffect, useState } from "react"
import { motion, useAnimation, useMotionValue } from "framer-motion"
import polygon from "../../../public/img/polygon.svg"
import { ArrowRight } from "@/shared/icons"
import { ModalWrapper } from "@/shared/modal-wrapper"
import { Prize } from "./prize"

interface Props{
    setItems: any;
    ITEM_HEIGHT: number;
    TOTAL_ITEMS: number,
    isSpinning: boolean,
    controls: any,
    VISIBLE_ITEMS: number,
    items: any,
    result: number | null,
}

export const Roulette:FC<Props> = ({setItems, ITEM_HEIGHT, TOTAL_ITEMS, isSpinning, controls, items, VISIBLE_ITEMS, result}) => {
    const [isWin, setIsWin] = useState(false)
    const [showWinningAnimation, setShowWinningAnimation] = useState(false)
    const y = useMotionValue(0)

    useEffect(() => {
        initializeItems()
    }, [])

    const initializeItems = () => {
        setItems(Array.from({ length: 28 }, (_, i) => ({ value: "V", number: i + 1 })));
    }

    useEffect(() => {
        const unsubscribe = y.onChange((latest) => {
            const wrappedY = latest % (ITEM_HEIGHT * TOTAL_ITEMS)
            y.set(wrappedY)
        })
        return () => unsubscribe()
    }, [y])

    useEffect(() => {
        if (!isSpinning && result !== null) {
            console.log("Вращение завершено. Результат:", result)
            console.log("Выигрышный элемент должен увеличиться до 152x152")
            // Добавляем задержку перед началом анимации увеличения
            setTimeout(() => {
                setShowWinningAnimation(true)
            }, 300)
        } else {
            setShowWinningAnimation(false)
        }
    }, [isSpinning, result])

    const isWinningItem = (itemNumber: number) => {
        const isWinning = !isSpinning && result !== null && itemNumber === result && showWinningAnimation
        if (isWinning) {
            console.log(`Элемент ${itemNumber} является выигрышным и будет увеличен`)
        }
        return isWinning
    }

    return (
        <div className="flex relative items-center justify-center bg-border z-[50] w-full rounded-[20px] p-[1px]">
            <div className="h-[348px] overflow-hidden z-[5] w-full relative">
                <motion.div
                    animate={controls}
                    style={{ y }}
                    className="flex flex-col items-center w-[100%] z-[100] gap-[10px] absolute left-0 right-0"
                    initial={{ y: (-ITEM_HEIGHT * (VISIBLE_ITEMS - 1.9)) / 2 }} 
                >
                    {items.map((item: any, index: number) => (
                        <motion.div
                            key={index}
                            className={`bg-[#6182D1B2] custom-shadow rounded-[20px] mb-[2px] flex items-center z-[100] justify-center ${
                                isWinningItem(item.number) ? 'h-[152px] w-[152px]' : 'h-[115px] w-[115px]'
                            }`}
                            animate={isWinningItem(item.number) ? {
                                scale: [1, 1.05, 1.1, 1.05, 1],
                                transition: {
                                    duration: 1.2,
                                    ease: "easeInOut",
                                    times: [0, 0.2, 0.5, 0.8, 1]
                                }
                            } : {}}
                            transition={{ 
                                duration: 0.8,
                                ease: "easeInOut"
                            }}
                        >
                            <div className="flex z-[100] items-center gap-3 px-4 py-2 rounded-xl">
                                <span className={`text-white opacity-70 font-extrabold transition-all duration-800 ${
                                    isWinningItem(item.number) ? 'text-[56px]' : 'text-[42px]'
                                }`}>{item.number}</span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <div className="absolute z-10 w-full rounded-[20px] h-[350px] bg-cover" />
                <Image className="absolute left-[20px] top-[50%] transform -translate-y-1/2" src={polygon || "/placeholder.svg"} alt="Left arrow" />
                <Image
                    className="absolute right-[20px] top-[50%] transform -translate-y-1/2 scale-x-[-1]"
                    src={polygon || "/placeholder.svg"}
                    alt="Right arrow"
                />

                <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-[92px] border-zinc-600 pointer-events-none" />
                <div
                    className="absolute top-[-25px] blur-[7px] w-full h-[50px] z-[101] bg-[#272E34]"
                ></div>
                <div
                    className="absolute top-[-5px] w-full h-[10px] z-[101] bg-[#272E34]"
                ></div>
                <div
                    className="absolute bottom-[-25px] blur-[7px] w-full h-[50px] z-[101] bg-[#272E34]"
                ></div>
                <div
                    className="absolute bottom-[-5px] w-full h-[10px] z-[101] bg-[#272E34]"
                ></div>

            </div>
                {isWin && (
                                            <ModalWrapper form={ <Prize/> } isOpen={isWin} setIsOpen={setIsWin} isClosed={false} title="Награда "/>
                                        )}
        </div>
    )
}

