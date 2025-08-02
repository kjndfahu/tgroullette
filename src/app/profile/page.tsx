import { MyBalance } from "@/widgets/my-balance";
import { RefBalance } from "@/features/profile/ref-balance";
import { TransHistory } from "@/features/profile/trans-history";

export default function Profile() {
  return (
    <div className="flex z-2 min-h-[110vh] px-[12px] flex-col gap-[18px]">
        <MyBalance/>
        <RefBalance/>
        <TransHistory/>
    </div>
  );
}
