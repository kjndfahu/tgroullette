import { GiftItem } from "@/features/gifts/gift-item";
import { ShopItem } from "@/features/shop/shop-item";
import { PresentLogo } from "@/shared/icons";
import { GiftsSearch } from "@/widgets/gifts-search";
import { PrevGifts } from "@/widgets/prev-gifts";
import Image from "next/image";

export default function Gifts() {
  return (
    <div className="flex z-2 flex-col min-h-[100vh] px-[12px] w-[100%] gap-[18px]">
        <GiftsSearch/>
        <PrevGifts/>
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center ml-[5px] gap-[3px]">
            <Image width={12} height={12} src="/img/present.svg" alt="present"/>
            <h3 className="text-[#318497] m-[0px] leading-[10px] text-[10px]">Все гифты</h3>
          </div>
          <div className="grid grid-cols-3 gap-[12px]">
              <GiftItem/>
              <GiftItem/>
              <GiftItem/>
          </div>
        </div>
    </div>
  );
}
