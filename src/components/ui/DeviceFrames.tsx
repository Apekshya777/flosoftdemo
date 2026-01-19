import React from "react";
import { cn } from "@/lib/utils";

interface DeviceFrameProps {
    children: React.ReactNode;
    className?: string;
}

export function LaptopFrame({ children, className }: DeviceFrameProps) {
    return (
        <div className={cn("relative mx-auto", className)}>
            {/* Lid Top - Silver (White-ish) */}
            <div className="relative rounded-[22px] bg-[#e2e8f0] p-[1.5%] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
                {/* Black Bezel */}
                <div className="relative h-full w-full rounded-[16px] bg-black p-[2px]">
                    {/* Camera/Notch Area */}
                    <div className="absolute top-0 left-1/2 h-4 w-40 -translate-x-1/2 rounded-b-md bg-black z-20 flex justify-center pt-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#1a1a1a]" />
                    </div>

                    {/* Screen Content */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-white">
                        {children}
                        {/* No Reflection Overlay */}
                    </div>
                </div>
            </div>

            {/* Hinge */}
            <div className="mx-auto h-3 w-[95%] bg-gradient-to-b from-[#cbd5e1] to-[#94a3b8]" />

            {/* Base - Silver */}
            <div className="relative -z-10 h-4 w-full rounded-b-[18px] bg-[#e2e8f0] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.4)]">
                {/* Thumb indentation */}
                <div className="absolute top-0 left-1/2 h-2 w-24 -translate-x-1/2 rounded-b-md bg-[#cbd5e1] shadow-inner" />
            </div>
        </div>
    );
}

export function PhoneFrame({ children, className }: DeviceFrameProps) {
    return (
        <div className={cn("relative mx-auto w-[320px]", className)}>
            {/* Frame Border (Titanium Natural) */}
            <div className="relative rounded-[60px] bg-[#757270] p-[4px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6),0_15px_30px_-10px_rgba(0,0,0,0.4),inset_0_0_4px_rgba(255,255,255,0.4)]">
                {/* Inner Frame (Antenna bands etc) */}
                <div className="relative rounded-[56px] bg-black p-[10px] ring-1 ring-black/50 shadow-inner">

                    {/* Dynamic Island */}
                    <div className="absolute top-7 left-1/2 h-[35px] w-[120px] -translate-x-1/2 rounded-full bg-black z-30 flex items-center justify-between px-3 pointer-events-none">
                        <div className="h-4 w-4 rounded-full bg-[#1a1a1a] ring-1 ring-white/5" /> {/* FaceID */}
                        <div className="h-2 w-2 rounded-full bg-[#0f3d0f]" /> {/* Privacy Dot */}
                    </div>

                    {/* Screen Bezel */}
                    <div className="overflow-hidden rounded-[48px] bg-white h-[650px] w-full relative border-[3px] border-black">
                        {children}
                        {/* Screen Gloss */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-40 z-20 mix-blend-overlay" />
                    </div>
                </div>

                {/* Side Buttons (CSS Only - Metallic) */}
                <div className="absolute top-28 -left-[4px] h-8 w-[4px] rounded-l-md bg-[#605e5c] shadow-sm" /> {/* Mute */}
                <div className="absolute top-40 -left-[4px] h-16 w-[4px] rounded-l-md bg-[#605e5c] shadow-sm" /> {/* Vol Up */}
                <div className="absolute top-60 -left-[4px] h-16 w-[4px] rounded-l-md bg-[#605e5c] shadow-sm" /> {/* Vol Down */}
                <div className="absolute top-44 -right-[4px] h-24 w-[4px] rounded-r-md bg-[#605e5c] shadow-sm" /> {/* Power */}
            </div>
        </div>
    );
}
