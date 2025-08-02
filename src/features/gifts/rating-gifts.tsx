"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import CustomCheckbox from "@/shared/checkbox"

export const RatingGifts = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false)
    const [selectedSort, setSelectedSort] = useState("Рейтинг")

    const sortOptions = [
        "Рейтинг",
        "Редкость",
        "Стоимость",
        "Модель",
        "GIFT ID"
    ]

    const popupVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] } },
        exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } }
    }

    const handleCheckboxChange = (option: string) => {
        setSelectedSort(option);
        setIsPopupOpen(false);
    };

    return (
        <div 
            onClick={() => setIsPopupOpen(!isPopupOpen)}
            className={`flex items-center justify-center cursor-pointer h-[31px] text-[10px] w-[125px] text-[#7E7E7E] font-semibold h-[23px] bg-[#3F3F3F] ${isPopupOpen ? 'popup-open' : 'rounded-b-[10px]'} transition-all duration-250 rounded-t-[10px] relative`}
        >
            Сортировать: {selectedSort}
            <AnimatePresence>
                {isPopupOpen && (
                    <motion.div
                        variants={popupVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-[22px] left-0 w-[100%] bg-[#3F3F3F] rounded-b-[10px] shadow-lg z-10 popup-open"
                    >
                        {sortOptions.map((option) => (
                            <div
                                key={option}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleCheckboxChange(option);
                                }}
                                className="flex items-center justify-between px-[9px] py-[5px] text-[10px] text-[#ffffff] font-semibold hover:bg-[#4F4F4FB2] rounded-[5px] cursor-pointer"
                            >
                                <span className="mr-[8px]">{option}</span>
                                <CustomCheckbox 
                                    key={option} 
                                    width={15} 
                                    height={15} 
                                    onChange={() => handleCheckboxChange(option)} 
                                    isChecked={option === selectedSort}
                                />
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}