"use client"

import { useState } from "react"
import { AddingGifts } from "./adding-gifts"

export const AddGifts = () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div onClick={() => setIsOpen(true)} className="flex items-center justify-center cursor-pointer py-[8px] bg-[#3F3F3FB2] gap-[8px] rounded-[10px] font-semibold text-[10px] text-[#7E7E7E] w-[125px]">
            Добавить гифты
            <svg
                width={10}
                height={11}
                viewBox="0 0 10 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                >
                <path
                    d="M4.91621 10.0346C5.20835 10.0346 5.45268 9.80217 5.45268 9.51613V5.55362H9.30205C9.58809 5.55362 9.83852 5.30954 9.83852 5.0174C9.83852 4.72552 9.58809 4.48703 9.30205 4.48703H5.45268V0.518165C5.45268 0.232386 5.20835 0 4.91621 0C4.62433 0 4.38584 0.232386 4.38584 0.518419V4.48729H0.536471C0.250438 4.48729 0 4.72552 0 5.0174C0 5.30928 0.250438 5.55387 0.536471 5.55387H4.38584V9.51639C4.38584 9.80242 4.62433 10.0351 4.91621 10.0351"
                    fill="white"
                />
            </svg>
            {isOpen && ( <AddingGifts isOpen={isOpen} setIsOpen={setIsOpen}/> )}
        </div>
    )
}