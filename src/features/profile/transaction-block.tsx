"use client"

import { TonBlue } from "@/shared/icons"
import { useState } from "react"
import Image from "next/image"

export const TransactionBlock = () => {
    const [tab, setTab] = useState('connect')
    return (
        <div className="flex flex-col w-[100%] gap-[7px] mt-[9px]">
            <h5 className="text-[#5A5C5E] m-[0px] text-[10px]">Сумма</h5>
            <div className="flex w-[100%] p-[5px] rounded-[6px] bg-[#42484A]">
                <input className="text-[12px] bg-transparent border-none font-semibold flex-1 text-[#ffffff] ring-0 outline-none" type="number" />
                <Image alt="ton" width={13} height={13} src="/img/ton.svg"/>
            </div>
            <div className="flex gap-[2px]">
                <TonBlue className="w-[10px] h-[10px]" color="#ffffff"/>
                <p className="text-[8px] m-[0px] text-[#ffffff]">The wallet is not connected</p>
            </div>
            <div className="flex flex-col w-[100%] gap-[5px]">
                <div className="flex w-[100%] gap-[5px]">
                    <div onClick={() => setTab('connect')} className={`flex cursor-pointer ${tab === 'connect' && 'border-[1px] border-[#318497]'} w-[100%] h-[30px] rounded-[6px] text-[10px] font-semibold bg-[#42484A] text-[#ffffff] items-center justify-center`}>
                        Connect wallet
                    </div>
                    <div onClick={() => setTab('crypto')} className={`flex cursor-pointer ${tab === 'crypto' && 'border-[1px] border-[#318497]'} w-[100%] h-[30px] rounded-[6px] text-[10px] font-semibold bg-[#42484A] text-[#ffffff] items-center justify-center`}>
                        Crypto Bot
                    </div>
                </div>
                <div className="flex cursor-pointer items-center justify-center h-[30px] text-[#ffffff] text-[10px] font-bold rounded-[6px] bg-[#318497] w-[100%]">Вывод</div>
            </div>
        </div>
    )
}