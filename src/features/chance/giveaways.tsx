"use client"

import { PlayBtn } from "@/features/main/play-btn";
import { PresentLogo } from "@/shared/icons";
import Image from "next/image";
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

export const arr = [1, 2, 3, 4, 5, 6, 7];

export const Giveaways = () => {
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
        <div className="flex flex-col w-[100%] custom-shadow gap-[5px]">
            <style jsx>{scrollbarHideStyles}</style>
            <div className="flex items-center ml-[7px]">
                <h3 className="text-[#939393] m-[0px] text-[10px]">Разыгрываемые гифты</h3>
            </div>
            <div 
                ref={scrollContainerRef}
                className="flex overflow-y-hidden relative bg-[#5D5D5D4D] overflow-x-auto rounded-[10px] p-[7px] scrollbar-hide cursor-grab"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            >
                <div className="flex cursor-pointer gap-[4px] flex-shrink-0">
                    {arr.map((_, index) => (
                        <Image 
                            width={51} 
                            height={51} 
                            alt="/" 
                            src="/img/pepe.avif"
                            key={index}
                            className="border-[#328497] border-[1px] rounded-[5px] bg-[#5D5D5D4D]"
                            style={{ flex: `0 0 calc(100%/5.5 - 4px * 3/5.5)`, aspectRatio: '1 / 1' }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};