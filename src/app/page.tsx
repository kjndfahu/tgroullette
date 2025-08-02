import { Playground } from "@/features/main/playground";
import { HistoryGames } from "@/widgets/games-history";
import { MyGifts } from "@/widgets/my-gifts";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full px-[12px] h-full bg-transparent flex justify-center">
      <div className="w-full max-w-[480px] h-full flex flex-col gap-[23px]">
        <Playground/>
        <MyGifts/>
        <HistoryGames/>
      </div>
    </div>
  );
}
