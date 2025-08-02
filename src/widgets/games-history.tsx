"use client"

import { GameBlock } from "@/features/main/game-block"
import { TonLogo } from "@/shared/icons"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export const HistoryGames = () => {
    const [activeTab, setActiveTab] = useState("current")

    return (
        <div className="flex flex-col w-full gap-[7px] relative">
           
            <div className="flex w-full relative h-[21px] bg-[#5D5D5D4D] rounded-[6px] custom-shadow overflow-hidden">
                <div 
                    className="flex-1 z-[2] text-[12px] leading-[13px] font-semibold text-white text-center py-[4px] cursor-pointer"
                    onClick={() => setActiveTab("current")}
                >
                    Текущая игра
                </div>
                <div 
                    className="flex-1 z-[2] text-[12px] leading-[13px] font-semibold text-white text-center py-[4px] cursor-pointer"
                    onClick={() => setActiveTab("history")}
                >
                    Предыдущие игры
                </div>
                <motion.div
                    className="absolute h-full z-[1] bg-[#318497] rounded-[6px]"
                    initial={{ x: 0, width: "50%" }}
                    animate={{ x: activeTab === "current" ? 0 : "100%" }}
                    transition={{ duration: 0.3 }}
                />
            </div>
            
        
                <div className="flex flex-col bg-[#5D5D5D5d] p-[4px] rounded-[8px] gap-[6px]">
                    <GameBlock/>
                    <GameBlock/>
                    <GameBlock/>
                    <GameBlock/>
                    <GameBlock/>
                    <p className="text-[8px] text-center font-semibold mt-[6px] mb-[10px] text-[#626060]">HASH: HF8F720FKS38DFSAO3</p>
                </div>
        
        </div>
    )
}