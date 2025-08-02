import CustomCheckbox from "@/shared/checkbox";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; 

export const FortuneGifts = ({ onCheckedChange }: { onCheckedChange: (checkedStates: boolean[]) => void }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [checkedStates, setCheckedStates] = useState(arr.map(() => false));

    useEffect(() => {
        onCheckedChange(checkedStates);
    }, [checkedStates, onCheckedChange]);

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

    return (
        <div 
            ref={scrollContainerRef}
            className="flex overflow-y-hidden relative overflow-x-auto rounded-[10px] my-[12px] scrollbar-hide cursor-grab"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            <div className="flex relative gap-[4px] flex-shrink-0">
                {arr.map((_, index) => (
                    <div 
                        key={index}
                        className="relative w-[90px] custom-shadow rounded-[10px] bg-[#318497]"
                        style={{ flex: `0 0 90px`, aspectRatio: '1 / 1'}}
                        onClick={() => handleCheckboxChange(index)}
                    >
                        <Image className="rounded-[10px]" width={90} height={90} alt="/" src="/img/cap.avif"/>
                        <div className="absolute top-[5px] z-[2] right-[5px]">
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
                            <Image alt="ton" className="mb-[2px]" width={12} height={12} src="/img/ton.svg"/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}