"use client"

import Image from 'next/image'
import alert from '../../../public/img/alert.svg'
import { useState } from 'react'
import { ModalWrapper } from '@/shared/modal-wrapper'
import { TransactionBlock } from './transaction-block'

export const RefBalance = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex flex-col gap-[5px]">
            <div className="flex items-center ml-[13px] gap-[2px]">
                            <Image width={17} height={17} alt="avatar" className="mt-[5px]" src="/img/avatar-logo.svg"/>
                            <h3 className="text-[#318497] m-[0px] text-[10px]">Партнерская программа</h3>
                        </div>
            <div className="flex flex-col gap-[5px] rounded-[10px] bg-[#3B40434D] p-[12px] custom-shadow">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-[3px] text-[#ffffff] font-semibold">
                        <h3 className="text-[10px] m-[0px]">Реферальный баланс:</h3>
                        <h2 className="text-[16px] m-[0px]">1,898 <span className="text-[#0098EA] m-[0px]">$TON</span></h2>
                    </div>
                    <div>
                        <div onClick={() => setIsOpen(true)} className="flex items-center justify-center text-[#ffffff] cursor-pointer w-[82px] h-[30px] rounded-[6px] m-[0px] text-bold text-[12px] bg-[#318497]">
                            Вывести
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-[5px]">
                    <Image alt="alert" src={alert}/>
                    <p className="text-[10px] leading-[12px] font-semibold text-[#696969]">Средства с реферального баланса выводятся на внутренний счёт приложения.</p>
                </div>
            </div>

            <div className="flex flex-col gap-[5px] rounded-[10px] bg-[#3B40434D] p-[12px] custom-shadow">
                <div className="flex justify-between">
                    <div className="flex flex-col text-[#ffffff] text-[10px] gap-[5px]">
                        <h5 className="m-[0px]">Всего рефералов: <span className="text-[#318497]">365</span></h5>
                        <h5 className="m-[0px]">Всего заработано: <span className="text-[#318497]">782,10 $TON</span></h5>
                        <h5 className="m-[0px]">Всего выведено: <span className="text-[#318497]">782,10 $TON</span></h5>
                        <h5 className="m-[0px]">Ставка: <span className="text-[#318497]">25%</span></h5>
                    </div>
                    <div>
                        <div className="flex items-center justify-center text-[#ffffff] cursor-pointer w-[82px] h-[30px] rounded-[6px] m-[0px] text-bold text-[12px] bg-[#318497]">Пригласить</div>
                    </div>
                </div>
            </div>

            {isOpen && (
                <ModalWrapper form={ <TransactionBlock/> } isOpen={isOpen} setIsOpen={setIsOpen} isClosed={true} title="Вывод/пополнение"/>
            )}
        </div>
    )
}