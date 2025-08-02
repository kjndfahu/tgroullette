import { useState } from "react";
import { FortuneAddGift } from "@/widgets/fortune-add-gift";
import { FortuneWheel } from "@/widgets/fortune-wheel";

export const FortuneWheelWrapper = () => {
    const [showWheel, setShowWheel] = useState(false);
    const [hasSelectedGift, setHasSelectedGift] = useState(false);

    const handleSpinClick = () => {
        if (hasSelectedGift) {
            setShowWheel(true);
        }
    };

    const handleCheckedChange = (checkedStates: boolean[]) => {
        setHasSelectedGift(checkedStates.some(state => state));
    };

    return (
        <div>
            {showWheel ? (
                <FortuneWheel />
            ) : (
                <FortuneAddGift onSpinClick={handleSpinClick} onCheckedChange={handleCheckedChange} />
            )}
        </div>
    );
}