"use client"

import { BlockInfo } from "@/shared/block-info";
import { ModalWrapper } from "@/shared/modal-wrapper";
import Image from "next/image"
import { useState } from "react"

export const GiftItem = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div onClick={() => setIsOpen(true)} className="flex flex-col relative w-[30vw] h-[40vw] max-w-[120px] min-w-[90px] max-h-[160px] min-h-[120px] rounded-[2.5vw]">
            <Image width={26} height={26} className="absolute top-[5px] left-[5px]" alt="gray" src="/img/alert-gray.svg"/>
            <Image 
                width={120} 
                height={120} 
                alt="diamond" 
                className="w-full h-[75%] rounded-t-[2.5vw] object-cover" 
                src="/img/diamond.avif"
            />
            <div className="flex gap-[3px] p-[6px] custom-shadow rounded-b-[10px] items-center justify-center bg-[#FFFFFF33]">
                <div className="flex w-full custom-shadow leading-[10px] items-center cursor-pointer justify-center gap-[3px] text-[#ffffff] text-[10px] rounded-[6px] font-semibold px-[6px] py-[0.3rem] bg-[#318497]">
                    111.93
                    <Image alt="ton" width={10} height={10} src="/img/ton-white.svg"/>
                </div>
                <div className="flex px-[6px] h-full custom-shadow items-center cursor-pointer justify-center rounded-[6px] py-[0.3rem] bg-[#318497]">
                    <Image alt="ton" width={20} height={7} src="/img/two-ticks.svg"/>
                </div>
            </div>
            {isOpen && (
                                                        <ModalWrapper form={ <BlockInfo/> } isOpen={isOpen} setIsOpen={setIsOpen} isClosed={false} title="Награда "/>
                                                    )}
        </div>
    )
}