import { ShopItem } from "@/features/shop/shop-item";
import { ShopSearch } from "@/widgets/shop-search";

export default function Shop() {
  return (
    <div className="flex flex-col w-full px-[12px] min-h-[100vh] gap-[18px]">
        <ShopSearch/>
        <div className="grid grid-cols-3 gap-[12px]">
          <ShopItem/>
          <ShopItem/>
          <ShopItem/>
        </div>
    </div>
  );
}