import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Props {
    isOpen: boolean
    setIsOpen: (isOpen: boolean) => void
}

export const AddingGifts: React.FC<Props> = ({ isOpen, setIsOpen }) => {
    const [isClosing, setIsClosing] = useState(false)

    useEffect(() => {
        if (!isOpen) {
            setIsClosing(false)
        }
    }, [isOpen])

    const handleClose = () => {
        setIsClosing(true)
        setTimeout(() => {
            setIsOpen(false)
            setIsClosing(false)
        }, 300)
    }

    const modalVariants = {
        hidden: { y: "100%" },
        visible: { y: 0 },
        exit: { y: "100%" },
    }

    return (
        <AnimatePresence>
            {(isOpen || isClosing) && (
                <>
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed z-[25] inset-0 bg-black/60 backdrop-blur-[5px]"
                        onClick={handleClose}
                    />

                    <motion.div
                        key="modal"
                        variants={modalVariants}
                        initial="hidden"
                        animate={isClosing ? "exit" : "visible"}
                        exit="exit"
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed z-[70] bottom-0 left-0 right-0 bg-[#2F3133] rounded-t-[35px]"
                    >
                        <div className="flex flex-col gap-4 relative text-white z-[70] py-[17px] px-[16px]">
                            <h2 className="text-[14px] leading-[14px] font-semibold">Внесение гифтов</h2>
                            <ul className="flex flex-col gap-5 text-[12px] leading-[14px] list-disc px-[11px] font-semibold">
                                <li>Перейдите в бота <span className="text-[#318497]">@username_bot</span> <br/> и отправьте гифты в личные<br/> сообщения</li>
                                <li>Подарок автоматически поступит<br/> в список ваших гифтов</li>
                                <li>Гифты можно приобристи на<br/> нашем <span className="text-[#318497]">маркете</span></li>
                            </ul>
                            <div className="flex w-full h-[30px] mb-[70px] gap-[3px]">
                                <button className="h-full cursor-pointer text-center text-[10px] rounded-[6px] text-white w-full custom-shadow bg-[#318497]">
                                    Перейти в бота
                                </button>
                                <button onClick={handleClose} className="h-full cursor-pointer text-center text-[10px] rounded-[6px] text-white w-full custom-shadow bg-[#42484A]">
                                    Отмена
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

