"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Button } from "./ui/Button";
import { ArrowRight, Sparkles, Activity, CreditCard, DollarSign, Users, MoreHorizontal, Menu, ShoppingBag, Search, Globe, ChevronRight } from "lucide-react";
import { LaptopFrame, PhoneFrame } from "./ui/DeviceFrames";
import { ScreenCarousel } from "./ui/ScreenCarousel";
import { useRef } from "react";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

const staggerContainer = {
    visible: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

// --- HIGH FIDELITY MOCKUP CONTENT (LIGHT MODE) ---

// 1. Analytics Dashboard Slide (Laptop)
const DashboardSlide = () => (
    <div className="h-full w-full bg-slate-50 p-6 flex flex-col font-sans select-none pointer-events-none text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
            <div>
                <div className="text-xl font-bold text-slate-900 tracking-tight">FLO.</div>
                <div className="text-sm text-slate-500">Welcome back</div>
            </div>
            <div className="flex gap-2">
                <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400"><MoreHorizontal size={16} /></div>
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">JS</div>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4 mb-6">
            {[
                { label: "Total Revenue", val: "NPR 45,231", change: "+20.1%", icon: DollarSign, color: "text-green-600" },
                { label: "Subscriptions", val: "+2350", change: "+180.1%", icon: Users, color: "text-blue-600" },
                { label: "Active Now", val: "+573", change: "+201", icon: Activity, color: "text-orange-600" },
                { label: "Sales", val: "NPR 12K", change: "+19%", icon: CreditCard, color: "text-purple-600" },
            ].map((stat, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-2 relative z-10">
                        <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                        <stat.icon size={14} className="text-slate-400" />
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-1 relative z-10">{stat.val}</div>
                    <div className={`text-xs ${stat.color} relative z-10`}>{stat.change}</div>
                </div>
            ))}
        </div>

        {/* Chart Area */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col relative overflow-hidden">
            <div className="text-sm font-semibold text-slate-900 mb-4 relative z-10">Revenue Overview</div>
            <div className="flex-1 flex items-end justify-between gap-2 px-2 relative z-10">
                {[65, 40, 75, 55, 80, 45, 90, 70, 85, 60, 95, 75].map((h, i) => (
                    <div key={i} className="w-full bg-blue-50 rounded-t-sm relative group">
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ duration: 1, delay: i * 0.05, ease: "circOut" }}
                            className="absolute bottom-0 w-full bg-primary rounded-t-sm"
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

// 2. Code Editor Slide (Laptop)
const CodeSlide = () => (
    <div className="h-full w-full bg-[#1e1e1e] p-6 font-mono text-sm leading-relaxed overflow-hidden text-slate-300">
        {/* Tab Bar */}
        <div className="flex items-center gap-1 mb-4 text-xs">
            <div className="bg-[#2d2d2d] px-3 py-1.5 rounded-t text-white border-t-2 border-primary">page.tsx</div>
            <div className="px-3 py-1.5 text-slate-500">layout.tsx</div>
            <div className="px-3 py-1.5 text-slate-500">globals.css</div>
        </div>

        {/* Code */}
        <div className="text-slate-400 font-medium">
            <span className="text-[#c586c0]">import</span> <span className="text-[#9cdcfe]">React</span> <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">'react'</span>;<br />
            <span className="text-[#c586c0]">import</span> {"{ "}<span className="text-[#9cdcfe]">motion</span>{" }"} <span className="text-[#c586c0]">from</span> <span className="text-[#ce9178]">'framer-motion'</span>;<br />
            <br />
            <span className="text-[#6a9955]">// Authenticated User Session</span><br />
            <span className="text-[#569cd6]">export default function</span> <span className="text-[#dcdcaa]">Hero</span>() {"{"}<br />
            &nbsp;&nbsp;<span className="text-[#569cd6]">const</span> <span className="text-[#9cdcfe]">variants</span> = {"{"}<br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9cdcfe]">hidden</span>: {"{ "}<span className="text-[#9cdcfe]">opacity</span>: <span className="text-[#b5cea8]">0</span>, <span className="text-[#9cdcfe]">y</span>: <span className="text-[#b5cea8]">20</span> {"}"},<br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#9cdcfe]">visible</span>: {"{ "}<span className="text-[#9cdcfe]">opacity</span>: <span className="text-[#b5cea8]">1</span>, <span className="text-[#9cdcfe]">y</span>: <span className="text-[#b5cea8]">0</span> {"}"}<br />
            &nbsp;&nbsp;{"}"};<br />
            <br />
            &nbsp;&nbsp;<span className="text-[#c586c0]">return</span> (<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-[#4ec9b0]">section</span> <span className="text-[#9cdcfe]">className</span>=<span className="text-[#ce9178]">"relative pt-20"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-[#4ec9b0]">motion.h1</span> <span className="text-[#9cdcfe]">variants</span>={"{"}<span className="text-[#9cdcfe]">variants</span>{"}"}&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Build Faster<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-[#4ec9b0]">motion.h1</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-[#4ec9b0]">section</span>&gt;<br />
            &nbsp;&nbsp;);<br />
            {"}"}
        </div>
    </div>
);


// 3. Mobile Website Mockup (Phone) - Agency Portfolio
const MobileWeb1 = () => (
    <div className="h-full w-full bg-white flex flex-col font-sans overflow-hidden text-slate-900">
        {/* Mobile Nav */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
            <div className="font-bold text-lg tracking-tighter text-blue-600">FLO.</div>
            <Menu size={20} className="text-slate-800" />
        </div>

        {/* Mobile Hero */}
        <div className="p-6 bg-slate-50 flex-1 flex flex-col justify-center">
            <div className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-widest">Digital Experiences</div>
            <div className="text-3xl font-bold text-slate-900 leading-tight mb-4">We Craft <br /><span className="text-blue-600">Digital Products.</span></div>
            <div className="text-sm text-slate-500 mb-6 leading-relaxed">Top-tier web development services for modern brands.</div>

            <div className="h-48 w-full bg-slate-200 rounded-xl mb-6 overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 opacity-80" />
                <div className="absolute bottom-4 left-4 text-white font-bold flex items-center gap-2">
                    <Globe size={16} className="text-white" /> Project Alpha
                </div>
            </div>

            <div className="w-full bg-slate-900 text-white py-3 px-6 rounded-lg text-center font-bold text-sm hover:bg-slate-800 transition-colors">
                View Our Work
            </div>
        </div>
    </div>
);

// 4. Mobile E-commerce Mockup (Phone)
const MobileWeb2 = () => (
    <div className="h-full w-full bg-white flex flex-col font-sans overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 pb-2">
            <Menu size={20} className="text-slate-800" />
            <div className="font-bold text-lg text-slate-900">STORE</div>
            <ShoppingBag size={20} className="text-slate-800" />
        </div>

        {/* Search */}
        <div className="px-4 py-2">
            <div className="bg-slate-100 rounded-lg py-2 px-3 flex items-center gap-2 text-slate-400 text-sm">
                <Search size={14} />
                <span>Search products...</span>
            </div>
        </div>

        {/* Grid */}
        <div className="p-4 grid grid-cols-2 gap-3 overflow-hidden">
            {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex flex-col group cursor-pointer">
                    <div className="aspect-[3/4] bg-slate-100 rounded-lg mb-2 relative overflow-hidden">
                        <div className="absolute inset-0 bg-slate-200 group-hover:scale-105 transition-transform duration-500" />
                        <div className={`absolute inset-0 opacity-50 bg-gradient-to-tr ${i % 2 === 0 ? 'from-orange-100 to-rose-200' : 'from-blue-100 to-emerald-200'}`} />
                    </div>
                    <div className="text-xs font-bold text-slate-900">Modern Chair {i}</div>
                    <div className="text-xs text-slate-500">NPR {1200 * i}</div>
                </div>
            ))}
        </div>
    </div>
);

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const laptopY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const phoneY = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // Spring physics for smooth scroll following
    const smoothLaptopY = useSpring(laptopY, { damping: 15, stiffness: 100 });
    const smoothPhoneY = useSpring(phoneY, { damping: 15, stiffness: 100 });

    return (
        <section ref={containerRef} className="relative min-h-[150vh] flex flex-col items-center pt-32 overflow-hidden bg-white selection:bg-blue-100 pb-40">

            {/* Background Gradients */}
            <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-white/80 to-white" />
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center"
            >
                {/* Text Content - Centered */}
                <motion.div style={{ opacity }} className="max-w-4xl mx-auto mb-20 relative z-20">
                    <motion.div variants={fadeInUp} className="inline-flex justify-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/60 px-4 py-2 text-sm font-medium text-blue-600 shadow-sm backdrop-blur-md">
                            <Sparkles className="h-4 w-4 text-blue-500" />
                            <span>The Future of Software</span>
                            <ChevronRight size={14} className="text-blue-300" />
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="mt-8 text-5xl font-bold tracking-tight text-slate-900 md:text-6xl lg:text-7xl leading-[1.1]"
                    >
                        Build Faster with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-gradient-x">
                            Intelligent Tools
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="mt-8 text-lg text-slate-600 md:text-xl leading-relaxed max-w-2xl mx-auto"
                    >
                        Flo Software provides the ultimate ecosystem for developers and businesses to scale operations without the complexity.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="mt-10 flex flex-col items-center gap-5 sm:flex-row justify-center"
                    >
                        <Button size="lg" className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-500/20 transition-all duration-300">
                            Start Building
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Button variant="outline" size="lg" className="h-12 px-8 text-base border-slate-200 text-slate-700 hover:bg-slate-50 transition-all duration-300">
                            View Live Demo
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Device Showcase - Centered Below */}
                <div className="relative w-full max-w-[1100px] h-auto min-h-[600px] perspective-[2000px] flex justify-center">

                    {/* Laptop Layer */}
                    <motion.div
                        style={{
                            y: smoothLaptopY,
                            rotateX: useTransform(scrollYProgress, [0, 0.4], [30, 0]),
                            scale: useTransform(scrollYProgress, [0, 0.4], [0.9, 1]),
                            opacity: useTransform(scrollYProgress, [0, 0.2], [0.6, 1]),
                        }}
                        transition={{
                            type: "spring",
                            damping: 30,
                            stiffness: 100
                        }}
                        className="relative z-10 w-full mx-auto origin-bottom group"
                    >
                        <LaptopFrame className="w-[85%] lg:w-[90%] shadow-2xl">
                            <ScreenCarousel slides={[<DashboardSlide key="1" />]} interval={10000} />
                        </LaptopFrame>
                    </motion.div>

                    {/* Phone Layer - Floating in front right */}
                    <motion.div
                        initial={{ x: 100, y: 100, opacity: 0 }}
                        animate={{
                            x: 0,
                            y: 0,
                            opacity: 1,
                        }}
                        style={{ y: smoothPhoneY }} /* Parallax Scroll Effect */
                        transition={{
                            x: { duration: 1, delay: 0.4, type: "spring", damping: 25 },
                            y: { duration: 1, delay: 0.4, type: "spring", damping: 25 },
                            opacity: { duration: 0.8, delay: 0.4 },
                        }}
                        className="absolute -bottom-10 right-0 lg:-right-8 z-20 scale-[0.85] lg:scale-100 drop-shadow-2xl"
                    >
                        <PhoneFrame>
                            <ScreenCarousel slides={[<MobileWeb1 key="p1" />, <MobileWeb2 key="p2" />]} interval={6000} />
                        </PhoneFrame>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
