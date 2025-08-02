import Image from "next/image"
import { FC, ReactNode } from "react";

interface Props{
    blockCol: string;
    icon: ReactNode;
    title: string;
    price?: string;
    images?: ReactNode;
}

export const TransBlock:FC<Props> = ({blockCol, icon, title, price, images}) => {
    return (
        <div className="flex flex-col gap-[6px]">
                <div
                                
                                    className="flex flex-col py-[5px] px-[4px] bg-[#5D5D5D4D] rounded-[8px] custom-shadow"
                                
                                >
                                    <div className="flex py-[4px] px-[4px] justify-between items-center">
                                        <div className="flex gap-[5px] items-center">
                                            <div className={`flex ${blockCol} items-center justify-center w-[26px] h-[26px] rounded-[8px]`}>
                                                {icon}
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-[12px] leading-[13px] m-[0px] text-[#ffffff] font-semibold">{title}</h4>
                                                <h4 className="text-[10px] leading-[11px] m-[0px] text-[#B1B1B1] font-semibold">13:06 30.06.2025</h4>
                                            </div>
                                        </div>
                                        <div className="flex gap-[2px]">
                                            <div className="flex gap-[2px] text-[12px] rounded-[7px] font-semibold bg-[#262E33] py-[7px] px-[7px]">
                                                -141.87
                                                <Image alt="ton" width={13} height={13} src="/img/ton.svg"/>
                                            </div>
                                        </div>
                                    </div>
                                </div>
            </div>
    )
}