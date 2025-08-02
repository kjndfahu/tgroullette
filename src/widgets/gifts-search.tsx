"use client"

import { AddGifts } from "@/features/gifts/add-gifts"
import { RatingGifts } from "@/features/gifts/rating-gifts"
import { CollectionPopup } from "@/features/shop/collection-popup"
import { RatingPopup } from "@/features/shop/rating-popup"
import Image from "next/image"
import { useEffect, useRef } from "react"

export const GiftsSearch = () => {
    const wrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                const popups = wrapperRef.current.querySelectorAll('.popup-open')
                popups.forEach(popup => popup.classList.remove('popup-open'))
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div ref={wrapperRef} className="flex flex-col mt-[18px] w-[100%] gap-[7px]">
            <div className="flex w-[100%] justify-between items-center gap-[7px]">
                <RatingGifts />
                <AddGifts />
            </div>
            <div className="flex items-center justify-between px-[9px] py-[7px] rounded-[10px] bg-[#42484A]">
                <input className="text-[#8B8B8B] flex-1 bg-transparent border-none outline-none ring-0 text-[10px] font-semibold placeholder:text-[#8B8B8B]" placeholder="Поиск..." type="text" />
                <Image width={19} height={19} alt="search" src="/img/search.png"/>
            </div>
        </div>
    )
}