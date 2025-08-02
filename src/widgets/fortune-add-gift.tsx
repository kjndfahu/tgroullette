import { FortuneGifts } from "@/features/tasks/fortune-gifts";
import Image from "next/image";

export const FortuneAddGift = ({ onSpinClick, onCheckedChange }: { onSpinClick: () => void; onCheckedChange: (checkedStates: boolean[]) => void }) => {
    return (
        <div className="flex flex-col gap-[11px] relative">
            <FortuneGifts onCheckedChange={onCheckedChange} />
            <button
                onClick={onSpinClick}
                disabled={!onCheckedChange}
                className={`flex relative w-full gap-2 h-[30px] rounded-[6px] cursor-pointer z-[50] items-center justify-center py-3 text-[12px] font-bold text-white ${
                    onCheckedChange ? 'bg-[#318497]' : 'bg-[#31849766] cursor-not-allowed'
                }`}
            >
                Запустить колесо
                <div className="flex items-center absolute right-[10px] text-[11px] rounded-[8px] gap-[3px] bg-[#262E33] justify-center px-[7px] py-[2px]">
                    900
                    <Image alt="ton" width={12} height={12} src="/img/ton.svg"/>
                </div>
            </button>
        </div>
    );
}