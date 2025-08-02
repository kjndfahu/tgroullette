"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import CustomCheckbox from "@/shared/checkbox"

export const CollectionPopup = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false)
    const [selectedOptions, setSelectedOptions] = useState<string[]>([])

    const sortOptions = [
        "Astral Shards",
        "B-Day Candles",
        "Berry Boxes",
        "Big Years",
        "Bonded Rings",
        "Bow Ties",
        "Bunny Muffins"
    ]

    const popupVariants = {
        hidden: {
            opacity: 0,
            y: -10,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.25,
                ease: [0.4, 0, 0.2, 1]
            }
        },
        exit: {
            opacity: 0,
            y: -10,
            transition: {
                duration: 0.2,
                ease: [0.4, 0, 0.2, 1]
            }
        }
    }

    const toggleOption = (option: string) => {
        const newSelected = [...selectedOptions]
        const index = newSelected.indexOf(option)
        if (index === -1) {
            newSelected.push(option)
        } else {
            newSelected.splice(index, 1)
        }
        setSelectedOptions(newSelected)
    }

    const displayText = selectedOptions.length > 0
        ? `${selectedOptions[0]}${selectedOptions.length > 1 ? ` +${selectedOptions.length - 1}` : ""}`
        : ""

    return (
        <div 
            onClick={() => setIsPopupOpen(!isPopupOpen)}
            className={`flex items-center justify-center cursor-pointer text-[10px] w-[100%] text-[#7E7E7E] font-semibold h-[23px] bg-[#3F3F3F] ${isPopupOpen ? 'popup-open' : 'rounded-b-[10px]'} transition-all duration-250 rounded-t-[10px] relative`}
        >
            Коллекция: {displayText || "Все"}:
            <AnimatePresence>
                {isPopupOpen && (
                    <motion.div
                        variants={popupVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-[16px] left-0 mt-[5px] w-[100%] bg-[#3F3F3F] rounded-b-[10px] custom-shadow z-10 popup-open"
                    >
                        {sortOptions.map((option) => (
                            <div
                                key={option}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    toggleOption(option);
                                }}
                                className="flex items-center justify-between px-[9px] py-[5px] text-[10px] text-[#ffffff] font-semibold hover:bg-[#4F4F4FB2] rounded-[5px] cursor-pointer"
                            >
                                <div className="flex w-[100%] justify-between items-center">
                                    {option}
                                    <CustomCheckbox 
                                        key={option} 
                                        width={12} 
                                        height={12} 
                                        borderRadius={3} 
                                        onChange={() => toggleOption(option)} 
                                        isChecked={selectedOptions.includes(option)}
                                    />
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}