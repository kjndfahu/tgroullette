import { HistoryGames } from "@/widgets/games-history";
import { RefSystem } from "@/features/tasks/ref-system";
import { ActualTasks } from "@/widgets/actual-tasks";
import Image from "next/image";
import { FortuneWheelBtn } from "@/features/tasks/fortune-wheel-btn";

export default function Tasks() {
  return (
    <div className="flex w-[100%] px-[12px] min-h-[100vh] z-2 flex-col gap-[18px]">
        <FortuneWheelBtn/>
      <RefSystem/>
      <ActualTasks/>
    </div>
  );
}
