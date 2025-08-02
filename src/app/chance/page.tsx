"use client"

import { Giveaways } from "@/features/chance/giveaways";
import { Roulette } from "@/features/chance/roulette";
import { SpinBtn } from "@/features/chance/spin-btn";
import { useAnimation } from "framer-motion";
import { useState } from "react";

const ITEM_HEIGHT = 119
const VISIBLE_ITEMS = 2
const TOTAL_ITEMS = 28
const SPIN_DURATION = 6
const EXTRA_ROTATIONS = 3

export default function Chance() {
  const controls = useAnimation()
  const [isSpinning, setIsSpinning] = useState(false)
  const [result, setResult] = useState<number | null>(null)
  const [items, setItems] = useState<Array<{ value: string; number: number }>>([])

  const handleSpin = async () => {
        if (!isSpinning) {
            setIsSpinning(true)
            setResult(null)

            const numbers = Array.from({ length: TOTAL_ITEMS }, (_, i) => i + 1)
            const targetIndex = 12 // Изменено с 13 на 12, чтобы результат был 13
            const result = targetIndex + 1 // Результат = индекс + 1, так как числа начинаются с 1
            const centerOffset = Math.floor(VISIBLE_ITEMS / 2)
            const targetPosition = ITEM_HEIGHT * (VISIBLE_ITEMS - 1.9)
            const spinDistance = ITEM_HEIGHT * TOTAL_ITEMS * EXTRA_ROTATIONS - targetPosition + targetIndex * ITEM_HEIGHT

            controls.set({ y: 0 })
            await controls.start({
                y: -spinDistance,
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
    
    <div className="flex z-2 mt-[30px] w-[100%] min-h-[100vh] px-[12px] flex-col items-center gap-[5px]">
        <Roulette isSpinning={isSpinning}
                  TOTAL_ITEMS={TOTAL_ITEMS}
                  ITEM_HEIGHT={ITEM_HEIGHT}
                  setItems={setItems}
                  VISIBLE_ITEMS={VISIBLE_ITEMS}
                  controls={controls}
                  items={items}
                  result={result}/>
        <Giveaways/>
        <SpinBtn isSpinning={isSpinning} handleSpin={handleSpin}/>
    </div>
  );
}