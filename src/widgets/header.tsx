'use client'

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

export const Header = () => {
    const pathname = usePathname()
    const isShopPage = pathname === "/shop"

    return (
        <div className="flex w-[100%] px-[12px] pt-[15px] items-center justify-between">
            <Link href="/profile">
                <Image width={32} height={32} src="/img/avatar.png" alt="avatar" className="cursor-pointer custom-shadow border-[1px] border-[#318497] rounded-full"/>
            </Link>
            <div className="flex items-center gap-[6px]">
                {isShopPage && (
                    <div className="flex cursor-pointer rounded-[20px] px-[12px] h-[32px] border-[1px] border-[#6F0271] text-[10px] text-[#ffffff] bg-[#5D5D5D4D] items-center justify-center">
                        Колесо удачи
                    </div>
                )}
                <div className="flex flex-row custom-shadow items-center gap-[12px] text-[12px] font-medium border-[1px] bg-[#5D5D5D4D] px-[11px] py-[6px] rounded-[20px] border-[#318497]">
                    3,298
                    <Image alt="ton" width={20} height={20} src="/img/ton.svg"/>
                </div>
            </div>
        </div>
    )
}