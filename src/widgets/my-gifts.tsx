"use client"

import { PlayBtn } from "@/features/main/play-btn";
import CustomCheckbox from "@/shared/checkbox";
import Image from "next/image"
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

export const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 

export const MyGifts = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [checkedStates, setCheckedStates] = useState(arr.map(() => false));

    // Получаем количество выбранных подарков
    const selectedGiftsCount = checkedStates.filter(checked => checked).length;

    const handleCheckboxChange = (index: number) => {
        if (isDragging) return;
        setCheckedStates(prev => {
            const newStates = [...prev];
            newStates[index] = !newStates[index];
            return newStates;
        });
    };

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

    // Отправляем событие с количеством выбранных подарков
    useEffect(() => {
        window.dispatchEvent(new CustomEvent('giftsSelected', {
            detail: { count: selectedGiftsCount }
        }));
    }, [selectedGiftsCount]);

    return (
        <div className="flex flex-col relative gap-[5px]">
            <style jsx>{scrollbarHideStyles}</style>
            <div className="flex items-center ml-[6px] gap-[3px]">
                <Image width={12} height={12} src="/img/present.svg" alt="present"/>
                <h3 className="text-[#318497] font-semibold m-[0px] leading-[10px] text-[10px]">
                    Мои гифты {selectedGiftsCount > 0 && `(${selectedGiftsCount} выбрано)`}
                </h3>
            </div>
            <div 
                ref={scrollContainerRef}
                className="flex overflow-y-hidden relative bg-[#5D5D5D4D] overflow-x-auto rounded-[10px] p-[7px] scrollbar-hide cursor-grab"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            >
                <div className="flex relative gap-[4px] flex-shrink-0">
                    {arr.map((_, index) => (
                        <div 
                            key={index}
                            className={`relative w-[80px] custom-shadow rounded-[10px] bg-[#318497] transition-all duration-200 ${
                                checkedStates[index] ? 'ring-2 ring-[#4ECDC4] scale-105' : ''
                            }`}
                            style={{ flex: `0 0 80px`, aspectRatio: '1 / 1'}}
                            onClick={() => handleCheckboxChange(index)}
                        >
                            <Image className="rounded-[10px]" width={90} height={90} alt="/" src="/img/cap.avif"/>
                            <div className="absolute top-[5px] right-[5px]">
                                <CustomCheckbox 
                                isChecked={checkedStates[index]} 
                                onChange={() => handleCheckboxChange(index)}
                                width={20}
                                height={20} 
                                borderRadius={20}
                            />
                            </div>
                            <div className="flex items-center w-full absolute bottom-0 rounded-b-[10px] py-[4px] text-[11px] leading-[11px] font-semibold gap-[3px] bg-[#66666680] justify-center">
                                2.0
                                <Image alt="ton" className="mb-[2px]" width={10} height={10} src="/img/ton-white.svg"/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute h-[81px] z-[5] top-[25px] right-0 blur-[2px] bg-[#373E42] w-[7px]"></div>
            <div className="absolute h-[81px] z-[5] right-0 top-[25px] bg-[#373E42] w-[5px]"></div>
            <PlayBtn selectedGiftsCount={selectedGiftsCount}/>
        </div>
    )
}