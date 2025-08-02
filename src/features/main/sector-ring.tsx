"use client"

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Массив цветов для случайного выбора
const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', 
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
];

interface Sector {
    id: number;
    count: number;
    color: string;
    isNew?: boolean;
}

export const SectorRing = () => {
    const [sectors, setSectors] = useState<Sector[]>([
        { id: 1, count: 1, color: '#FF6B6B' } // Начинаем с одного цвета
    ]);

    // Слушаем событие о ставке
    useEffect(() => {
        const handleBetPlaced = (event: CustomEvent) => {
            const { giftsCount } = event.detail;
            addNewSector(giftsCount);
        };

        window.addEventListener('betPlaced', handleBetPlaced as EventListener);
        return () => {
            window.removeEventListener('betPlaced', handleBetPlaced as EventListener);
        };
    }, []);

    const addNewSector = (giftsCount: number) => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const newSector: Sector = {
            id: sectors.length + 1,
            count: giftsCount,
            color: randomColor,
            isNew: true
        };

        setSectors(prev => [...prev, newSector]);

        // Убираем флаг isNew через некоторое время
        setTimeout(() => {
            setSectors(prev => prev.map(s => ({
                ...s,
                isNew: false
            })));
        }, 2000);
    };

    const total = sectors.reduce((sum, s) => sum + s.count, 0);
    let startAngle = 0;
    const outerRadius = 50;
    const innerRadius = 45;

    return (
        <svg viewBox="0 0 100 100" className="absolute z-[10] w-full h-full">
            <g transform="translate(50,50)">
                <AnimatePresence>
                    {sectors.map((sector, index) => {
                        const angle = (sector.count / total) * 360;
                        const endAngle = startAngle + angle;
                        const x1 = outerRadius * Math.cos((Math.PI * startAngle) / 180);
                        const y1 = outerRadius * Math.sin((Math.PI * startAngle) / 180);
                        const x2 = outerRadius * Math.cos((Math.PI * endAngle) / 180);
                        const y2 = outerRadius * Math.sin((Math.PI * endAngle) / 180);

                        const x3 = innerRadius * Math.cos((Math.PI * endAngle) / 180);
                        const y3 = innerRadius * Math.sin((Math.PI * endAngle) / 180);
                        const x4 = innerRadius * Math.cos((Math.PI * startAngle) / 180);
                        const y4 = innerRadius * Math.sin((Math.PI * startAngle) / 180);

                        const largeArc = angle > 180 ? 1 : 0;
                        const pathData = `M ${x1} ${y1} A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
                        
                        startAngle += angle;
                        
                        return (
                            <motion.path
                                key={sector.id}
                                d={pathData}
                                fill={sector.color}
                                stroke="#222"
                                strokeWidth="0.3"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                initial={sector.isNew ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                                animate={{ 
                                    scale: sector.isNew ? [0, 1.2, 1] : 1,
                                    opacity: 1
                                }}
                                transition={{ 
                                    duration: sector.isNew ? 1 : 0.3,
                                    ease: "easeOut",
                                    scale: sector.isNew ? {
                                        duration: 1,
                                        ease: [0.4, 0.0, 0.2, 1]
                                    } : {}
                                }}
                            />
                        );
                    })}
                </AnimatePresence>
            </g>
        </svg>
    );
};