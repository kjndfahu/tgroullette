"use client"

import { ArrowRight } from "@/shared/icons";
import Image from "next/image";
import stars from '../../../public/img/stars.avif';
import { useState } from "react";
import { ModalWrapper } from "@/shared/modal-wrapper";
import { FortuneWheel } from "@/widgets/fortune-wheel";
import { motion, AnimatePresence } from 'framer-motion';
import { FortuneWheelWrapper } from "./fortune-wheel-wrapper";

export const FortuneWheelBtn = () => {
    const [isOpen, setOpen] = useState(false);

    return (
        <div
            onClick={() => setOpen(true)}
            className="flex relative items-center cursor-pointer h-[79px] justify-between rounded-[10px] custom-shadow bg-gradient-to-r from-[#414F86]/30 to-[#0098EA]/30 mt-[25px] mb-[15px]"
        >
            <div className="flex flex-col p-[12px]">
                <h2 className="text-[14px] text-white m-[0px] font-semibold">Колесо удачи</h2>
                <p className="text-[#797979] text-[12px] m-[0px] leading-[12px] font-bold">
                    Выбери подарки, запусти колесо удачи<br /> и отправь ссылку друзьям, в канал или<br /> на стрим.
                </p>
            </div>
            <ArrowRight className="absolute right-[18px]" />
            <Image className="w-[56px] h-[72px]" alt="stars" src={stars} />
            <AnimatePresence>
                {isOpen && (
                    <ModalWrapper
                        key="fortune-wheel-modal"
                        // form={<FortuneWheel />}
                        form={<FortuneWheelWrapper />}
                        isOpen={isOpen}
                        setIsOpen={setOpen}
                        isClosed={true}
                        title="Колесо удачи"
                    />
                )}
            </AnimatePresence>
        </div>
    );
};