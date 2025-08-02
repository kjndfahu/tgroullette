"use client"

import { showToast } from "@/shared/custom-toast"
import { TonBlue } from "@/shared/icons"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState } from "react"

interface PlayBtnProps {
    selectedGiftsCount: number;
}

export const PlayBtn = ({ selectedGiftsCount }: PlayBtnProps) => {
    const [showAnim, setShowAnim] = useState(false)

    const handleClick = () => {
        setShowAnim(true)
        setTimeout(() => setShowAnim(false), 600)
    }

    const handleBetClick = () => {
        if (selectedGiftsCount === 0) {
            showToast("Выберите хотя бы один подарок")
            return
        }
        
        // Отправляем событие о ставке с количеством выбранных подарков
        window.dispatchEvent(new CustomEvent('betPlaced', {
            detail: { giftsCount: selectedGiftsCount }
        }));
        
        showToast(`Ставка принята! ${selectedGiftsCount} подарков добавлено в колесо`)
    }

    return (
       <div className="flex w-full mt-[3px] gap-[2px]">
        <div 
            className={`flex cursor-pointer py-[7px] px-[11px] custom-shadow gap-[9px] rounded-[10px] text-[12px] font-bold text-[#ffffff] w-[70%] items-center justify-center transition-all duration-200 ${
                selectedGiftsCount > 0 ? 'bg-[#318497] hover:bg-[#2a6f7d]' : 'bg-[#666666] cursor-not-allowed'
            }`}
            onClick={handleBetClick}
        >
            Ставка {selectedGiftsCount} гифтов
            <div className="flex text-[10px] text-[#ffffff] items-center justify-center bg-[#262E33] rounded-[6px] py-[5px] px-[6px]">
                +46.26%
            </div>
        </div>
        <div
          className="flex cursor-pointer bg-[#318497] custom-shadow rounded-[10px] text-[12px] font-bold text-[#ffffff] w-[30%] items-center justify-center relative overflow-visible"
          onClick={handleClick}
        >
          <div className="flex items-center gap-1 relative">
          
            <AnimatePresence>
              {showAnim && (
                <motion.span
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: -15, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none"
                  style={{ top: 0 }}
                >
                  +1 TON
                </motion.span>
              )}
            </AnimatePresence>
          
            <span>+1 TON</span>
            <div className="ml-1">
              <Image alt="ton" width={12} height={12} src="/img/ton-white.svg"/>
            </div>
          </div>
        </div>
       </div> 
    )
}