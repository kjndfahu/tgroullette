import { AvatarLogo } from "@/shared/icons"
import { TransBlock } from "./trans-block"
import Image from "next/image"

export const TransHistory = () => {
    return (
        <div className="flex flex-col gap-[5px]">
            <div className="flex items-center gap-[3px]">
                            <Image width={17} height={17} className="mt-[5px]" alt="history" src="/img/history.svg"/>
                            <h3 className="text-[#318497] m-[0px] text-[10px]">История транзакций</h3>
                        </div>
            <TransBlock icon={ <Image width={16} height={16} alt="withdraw" src="/img/withdraw.svg"/> } blockCol="bg-[#318497]" title="Вывод"/>
            <TransBlock icon={ <Image width={16} height={16} alt="withdraw" src="/img/deposit.svg"/> } blockCol="bg-[#504186]" title="Депозит"/>
            <TransBlock icon={ <Image width={16} height={16} alt="withdraw" src="/img/present.svg"/> } blockCol="bg-[#867C41]" title="Вывод"/>
            <TransBlock icon={ <Image width={16} height={16} alt="withdraw" src="/img/deposit.svg"/> } blockCol="bg-[#504186]" title="Вывод"/>
            
        </div>
    )
}