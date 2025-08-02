import { FC, ReactNode, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
    title: string;
    isClosed: boolean;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    form: ReactNode;
}

export const ModalWrapper: FC<Props> = ({ title, isClosed, isOpen, setIsOpen, form }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }

        return () => {
            document.body.classList.remove("overflow-hidden");
        };
    }, [isOpen]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            setIsOpen(false);
        }
    };

    const handleCloseClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsOpen(false);
    };

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 },
    };

    const modalVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 30, scale: 0.9 },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="backdrop"
                    className="flex items-center w-[100vw] z-[100] px-[11px] justify-center fixed inset-[0px] bg-[#4F505199] backdrop-blur-sm"
                    onClick={handleBackdropClick}
                    variants={backdropVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ 
                        duration: 0.4, 
                        ease: [0.25, 0.46, 0.45, 0.94] 
                    }}
                >
                    <motion.div
                        key="modal"
                        className="flex flex-col w-[100%] rounded-[10px] bg-[#2F3133] py-[20px] px-[15px]"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ 
                            duration: 0.4, 
                            ease: [0.25, 0.46, 0.45, 0.94],
                            scale: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <h2 className="text-white text-[14px] font-semibold m-0">{title}</h2>
                            {isClosed && (
                                <Image
                                    onClick={handleCloseClick}
                                    width={20}
                                    height={20}
                                    className="cursor-pointer"
                                    alt="close"
                                    src="/img/close.svg"
                                />
                            )}
                        </div>
                        {form}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};