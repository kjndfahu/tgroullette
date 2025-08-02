"use client"

import { useState } from "react";
import { CopyLogo, RefSystemLogo } from "@/shared/icons";
import { showToast } from "@/shared/custom-toast";


export const RefSystem = () => {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://t.me/fortune_game/ref=7324834";

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      showToast("Ссылка скопирована!", { duration: 6000 });
      setTimeout(() => setCopied(false), 2000); 
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="flex gap-[2px] z-2 flex-col">
      <div className="flex items-center px-[8px]">
        <RefSystemLogo />
        <h4 className="text-[12px] leading-[12px] m-[0px] font-semibold text-[#318497]">
          Реферальная система
        </h4>
      </div>
      <div
        className="flex items-center justify-between cursor-pointer p-[9px] bg-[#42484A] rounded-[6px] custom-shadow"
        onClick={handleCopyLink}
      >
        <h4 className="font-medium text-[12px] text-white">
          {referralLink}....
        </h4>
        <CopyLogo />
      </div>
      <div className="flex flex-col px-[8px] mt-[5px]">
        <p className="text-[10px] leading-[10px] m-[0px] font-medium text-[#939393]">
          Всего рефералов: 56
        </p>
        <p className="text-[10px] leading-[10px] m-[0px] font-medium text-[#939393]">
          Всего доход: 147,12 TON
        </p>
        <p className="text-[10px] leading-[10px] m-[0px] font-medium text-[#939393]">
          Всего выплачено: 147,12 TON
        </p>
      </div>
    </div>
  );
};