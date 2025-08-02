"use client"

import { TransactionBlock } from "@/features/profile/transaction-block";
import { ModalWrapper } from "@/shared/modal-wrapper";
import { useState } from "react";
import Image from "next/image"

export const MyBalance = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="flex mt-[14px] justify-between gap-[5px] rounded-[10px] bg-[#3B40434D] p-[12px] custom-shadow">
            <div className="flex flex-col gap-[3px] text-[#ffffff] font-semibold">
                <h3 className="text-[10px] leading-[10px] m-[0px]">Баланс приложения:</h3>
                <h2 className="text-[16px] leading-[16px] m-[0px]">3,298 <span className="text-[#0098EA] m-[0px]">$TON</span></h2>
                <h4 className="text-[9px] mt-[10px] m-[0px]">Wallet is not connected</h4>
            </div>
            <div className="flex flex-col flex-1 gap-[5px]">
                <div className="flex w-full gap-[4px]">
                    <div onClick={() => setIsOpen(true)} className="flex items-center justify-center text-[#ffffff] cursor-pointer h-[30px] w-full rounded-[6px] m-[0px] text-bold text-[12px] bg-[#318497]">Пополнить</div>
                    <div onClick={() => setIsOpen(true)} className="flex items-center justify-center text-[#ffffff] cursor-pointer h-[30px] w-full rounded-[6px] m-[0px] text-bold text-[12px] bg-[#318497]">Вывести</div>
                </div>
                <div className="flex items-center justify-center h-[30px] gap-[2px] text-[#ffffff] w-full rounded-[6px] text-bold text-[12px] bg-[#318497]">
                    Connect wallet
                    <Image alt="ton" width={13} height={13} src="/img/ton.svg"/>
                </div>
            </div>

            {isOpen && (
                            <ModalWrapper form={ <TransactionBlock/> } isOpen={isOpen} setIsOpen={setIsOpen} isClosed={true} title="Вывод/пополнение"/>
                        )}
        </div>
    )
}