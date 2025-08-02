"use client"

import Image from "next/image"
import { motion, useAnimation, useMotionValue } from "framer-motion"
import { ArrowRight } from "@/shared/icons"
import { FC } from "react"

interface Props {
    handleSpin: () => Promise<void>
    isSpinning: boolean

}

export const SpinBtn:FC<Props> = ({handleSpin, isSpinning}) => {

    return (
        <div className="w-[100%] custom-shadow">
            <motion.button onClick={handleSpin}
                        disabled={isSpinning}
                        whileTap={{ scale: 0.98 }}
                         className="flex cursor-pointer w-full items-center justify-between px-[10px] text-[#ffffff] text-[12px] rounded-[10px] font-bold h-[36px] bg-[#318497]">
                Крутить с шансом 37% 
                <div className="flex items-center gap-[5px]">
                    <Image className="cursor-pointer" width={10} height={10} alt="poly" src="/img/poly.svg"/>
                    <div className="flex items-center rounded-[6px] text-[#ffffff] bg-[#262E33] text-[10px] font-semibold justify-center px-[7px] py-[2px]">
                        10 TON
                    </div>
                    <Image width={10} height={10} className="rotate-180 cursor-pointer" alt="poly" src="/img/poly.svg"/>
                </div>
            </motion.button>
        </div>
    )
}