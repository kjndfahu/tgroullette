"use client"
import Image from "next/image";
import { AvatarLogo, PresentLogo, TonBlue } from '@/shared/icons';
import { motion } from "framer-motion";
import { Images } from "./images";
import { useRef, useState } from "react";
import { SectorRing } from "./sector-ring";

export const arr = [1, 2, 3];

function getRandomSector(sectors: { id: number; count: number }[]) {
    const total = sectors.reduce((sum, sector) => sum + sector.count, 0);
    const rand = Math.random() * total;

    let cumulative = 0;
    for (const sector of sectors) {
        cumulative += sector.count;
        if (rand < cumulative) {
            return sector;
        }
    }
    return sectors[sectors.length - 1];
}

export const Playground = () => {
    const [activeIndex, setActiveIndex] = useState(0);
      const [isPressed, setIsPressed] = useState(false);
      const touchStartX = useRef<number | null>(null);
      const touchTimeout = useRef<number | null>(null);
    
      const triggerVibration = () => {
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      };
    
      const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>, index: number) => {
        e.preventDefault();
        clearTimeout(touchTimeout.current!);
        touchTimeout.current = window.setTimeout(() => {
          setIsPressed(true);
          setActiveIndex(index);
          touchStartX.current = e.touches[0].clientX;
          triggerVibration();
        }, 100); 
      };
    
      const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (touchStartX.current !== null && isPressed) {
          const touchEndX = e.touches[0].clientX;
          const deltaX = touchEndX - touchStartX.current;
    
          if (Math.abs(deltaX) > 50) {
            const newIndex =
              deltaX < 0
                ? Math.min(activeIndex + 1, arr.length - 1)
                : Math.max(activeIndex - 1, 0);
            setActiveIndex(newIndex);
            triggerVibration();
            touchStartX.current = null;
          }
        }
      };
    
      const handleTouchEnd = () => {
        clearTimeout(touchTimeout.current!);
        setIsPressed(false);
        touchStartX.current = null;
      };

    return (
        <div className="flex flex-col mt-[27px] relative items-center">
            <Image width={45} height={45} alt="polygon" className="absolute top-[-15px] z-[50]" src="/img/poly2.png"/>
            <div className="flex items-center justify-center p-[4px] opacity-100 z-[10] aspect-square rounded-full border-[4px] border-[#318497] w-[95%]">
                <div className="flex items-center justify-center relative z-[10] w-[100%] aspect-square">
                    <SectorRing />
                    <div className="flex items-center justify-center gap-[9px] h-[120px] w-full pt-[10px] px-[18px] py-[20px] m-[40px] flex-col rounded-[10px] shadow-lg bg-[#5D5D5D4D] z-[20]">
                        <h2 className="text-[22px] font-semibold leading-[22px]">00:47</h2>
                        <div className="flex w-[100%] items-center justify-between text-white text-[12px]">
                            <div className="flex items-center gap-[12px]">
                                <div className="flex items-center gap-[2px]">
                                    32
                                    <Image width={12} height={12} alt="present" src="/img/present-blue.svg"/>
                                </div>
                                <div className="flex gap-[2px]">
                                    17
                                    <Image width={12} height={12} alt="present" src="/img/avatar-blue.svg"/>
                                </div>
                            </div>
                            <div className="flex gap-[2px]">
                                327.82 
                                <Image width={12} height={12} alt="present" src="/img/ton-blue.svg"/>
                            </div>
                        </div>
                        <div className="flex items-center w-full justify-between">
                            <h3 className="text-[15px] leading-[17px] font-semibold text-white">Ожидание игроков...</h3>
                            <div className="flex relative">
                                        {arr.map((_, i) => {
                                          let ml = "";
                                          if (i !== 0) {
                                            if (arr.length <= 5) ml = "-ml-2";
                                            else if (arr.length <= 8) ml = "-ml-[16px]";
                                            else if (arr.length <= 11) ml = "-ml-[20px]";
                                            else if (arr.length <= 15) ml = "-ml-2";
                                            else ml = "-ml-1";
                                          }
                                          return (
                                            <div
                                              key={i}
                                              className={`relative ${ml}`}
                                              style={{ 
                                                zIndex: isPressed && activeIndex === i ? 50 : arr.length - i,
                                                WebkitTouchCallout: 'none',
                                                WebkitUserSelect: 'none',
                                                userSelect: 'none'
                                              }}
                                              onTouchStart={(e) => handleTouchStart(e, i)}
                                              onTouchMove={handleTouchMove}
                                              onTouchEnd={handleTouchEnd}
                                              onContextMenu={(e) => e.preventDefault()} 
                                            >
                                              <Image
                                                width={32}
                                                height={32}
                                                className={`rounded-[4px] w-[7vw] h-[7vw] custom-shadow transition-transform duration-200 ${
                                                  isPressed && activeIndex === i ? "scale-125" : ""
                                                }`}
                                                alt="diamond"
                                                src="/img/diamond.avif"
                                                style={{
                                                  WebkitTouchCallout: 'none',
                                                  WebkitUserSelect: 'none',
                                                  userSelect: 'none',
                                                  pointerEvents: 'auto'
                                                }}
                                              />
                                            </div>
                                          );
                                        })}
                                      </div>
                        </div>
                    </div>
                    <Images/>
                </div>
            </div>
        </div>
    )
}