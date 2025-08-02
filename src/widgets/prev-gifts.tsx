"use client"

import { ShopItem } from "@/features/shop/shop-item";
import { useState, useRef, useEffect, type MouseEvent } from "react";

const scrollbarHideStyles = `
  .scrollbar-hide {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;  /* Chrome, Safari and Opera */
  }
`;

export const arr = [1, 2, 3, 4, 5, 6];

export const PrevGifts = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: MouseEvent) => {
        if (!scrollContainerRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeft(scrollContainerRef.current.scrollLeft);
        document.body.style.cursor = "grabbing";
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging || !scrollContainerRef.current) return;
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        document.body.style.cursor = "default";
    };

    useEffect(() => {
        const handleMouseLeave = () => {
            setIsDragging(false);
            document.body.style.cursor = "default";
        };

        document.addEventListener("mouseup", handleMouseUp);
        document.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            document.removeEventListener("mouseup", handleMouseUp);
            document.removeEventListener("mouseleave", handleMouseLeave);
            document.body.style.cursor = "default";
        };
    }, []);

    return (
        <div className="flex flex-col gap-[8px] relative bg-[#5D5D5D4D] overflow-hidden rounded-[10px] p-[11px]">
            <style jsx>{scrollbarHideStyles}</style>
            <div className="flex items-center justify-between">
                <h3 className="text-[12px] m-[0px] text-[#ffffff]">Гифты предыдущей игры <span className="text-[#6D6D6E]">#27891</span></h3>
            </div>
            <div 
                ref={scrollContainerRef}
                className="flex overflow-y-hidden relative bg-[#5D5D5D4D] overflow-x-auto rounded-[10px] p-[7px] scrollbar-hide cursor-grab"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            >
                <div className="flex relative gap-[4px] flex-shrink-0">
                    {arr.map((item, index) => (
                        <ShopItem key={index} />
                    ))}
                </div>
            </div>
            <div className="flex flex-col font-bold text-center gap-[9px] p-[7px] border-[1px] text-[10px] text-[#ffffff] border-[#318497] rounded-[10px]">
                При выигрыше гифты конвертируются в TON.
                <p className="text-center text-[9px] m-[0px]"><span className="text-[#0098EA]">368.76 TON</span>  было зачислено на ваш счет.<br/> Вы можете выкупить гифты ровно по той стоимости,<br/> которая была во время игры.</p>
            </div>
        </div>
    )
}