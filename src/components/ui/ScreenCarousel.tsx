"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ScreenCarouselProps {
    slides: React.ReactNode[];
    interval?: number;
}

export function ScreenCarousel({ slides, interval = 4000 }: ScreenCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, interval);

        return () => clearInterval(timer);
    }, [slides.length, interval]);

    return (
        <div className="relative h-full w-full overflow-hidden bg-slate-50">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 h-full w-full"
                >
                    {slides[currentIndex]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
