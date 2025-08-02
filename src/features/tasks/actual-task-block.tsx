import { FC, ReactNode } from "react";

interface Props{
    blockCol: string;
    logo: ReactNode;
    title: string;
    text: string;
    textBtn?: string;
    price?: string;
    logoPrice?: ReactNode;
}

export const ActualTaskBlock:FC<Props> = ({blockCol, logo, title, textBtn, text, price, logoPrice}) => {
    return (
        <div className="flex items-center justify-between rounded-[10px] p-[8px] custom-shadow bg-[#5D5D5D4D]">
            <div className="flex items-center gap-[5px]">
                <div className={`flex ${blockCol} items-center justify-center w-[24px] h-[24px] rounded-[8px]`}>
                    {logo}
                </div>
                <div className="flex flex-col">
                    <h4 className="text-[12px] leading-[12px] m-[0px] font-semibold text-white">{title}</h4>
                    <p className="text-[10px] m-[0px] text-[#B1B1B1] font-semibold">{text}</p>
                </div>
            </div>
            <div className="flex items-center cursor-pointer justify-center gap-[2px] w-[62px] h-[27px] font-semibold text-[8px] rounded-[8px] bg-[#318497]">
                {textBtn}
                <p className="text-[12px]">{price}</p>
                {logoPrice}
            </div>
        </div>
    )
}