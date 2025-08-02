import { ActualTaskBlock } from "@/features/tasks/actual-task-block"
import Image from "next/image"
import { EnterFolder, EnterGroup, NewTasks, SubscribeOnChannel, VideoLogo } from "@/shared/icons"

export const ActualTasks = () => {
    return (
        <div className="flex gap-[4px] flex-col">
            <div className="flex items-center gap-[2px] px-[8px]">
                            <NewTasks/>
                            <h4 className="text-[12px] leading-[12px] m-[0px] font-semibold text-[#318497]">Актуальные задания</h4>
                        </div>
                        <div className="flex flex-col gap-[6px]">
                            <ActualTaskBlock logo={ <VideoLogo/> } textBtn="1 lucky spin" blockCol="bg-[#414D86]" title="Посмотреть видео" text="AdsGram"/>
                            <ActualTaskBlock logo={ <SubscribeOnChannel/> } logoPrice={ <Image alt="ton" width={13} height={13} src="/img/ton.svg"/> } price="0.5" blockCol="bg-[#864177]" title="Посмотреть видео" text="AdsGram"/>
                            <ActualTaskBlock logo={ <EnterGroup/> } price="0.5" logoPrice={ <Image alt="ton" width={13} height={13} src="/img/ton.svg"/> } blockCol="bg-[#865E41]" title="Посмотреть видео" text="AdsGram"/>
                            <ActualTaskBlock logo={ <EnterFolder/> } price="0.5" logoPrice={ <Image alt="ton" width={13} height={13} src="/img/ton.svg"/> } blockCol="bg-[#417C86]" title="Посмотреть видео" text="AdsGram"/>
                        </div>
        </div>
    )
}