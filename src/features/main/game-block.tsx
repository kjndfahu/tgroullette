import Image from "next/image";
import { useState, useRef } from "react";

export const arr = [1, 2, 3, 4, 5];

export const GameBlock = () => {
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
    <div className="flex flex-col py-[5px] px-[4px] bg-[#5D5D5D4D] rounded-[8px] custom-shadow">
      <div className="flex py-[4px] px-[4px] justify-between items-center">
        <div className="flex items-center gap-[4px]">
          <div className="flex p-[2px] border-[1px] border-[#5CC563] rounded-full">
            <Image
              width={32}
              height={32}
              src="/img/avatar.png"
              alt="avatar"
              className="cursor-pointer custom-shadow border-[1px] border-[#318497] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-[10px] text-[#B1B1B1]">@login</h4>
        </div>
        <div className="flex items-center gap-[4px]">
          <div className="w-[9px] bg-[#5CC563] rounded-full h-[9px]" />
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
                    width={25}
                    height={25}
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
        <div className="flex gap-[2px]">
          <div className="flex items-center gap-[2px] text-[10px] rounded-[7px] font-semibold bg-[#262E33] py-[7px] px-[5px]">
            141.87
            <Image className="w-[10px] h-[10px]" alt="ton" width={10} height={10} src="/img/ton.svg" />
          </div>
          <div className="flex text-[10px] rounded-[7px] font-semibold bg-[#262E33] py-[7px] px-[6px]">
            49.83%
          </div>
        </div>
      </div>
    </div>
  );
};