"use client";

import { motion } from "framer-motion";

export function AboutHero() {
    return (
        <section className="relative overflow-hidden bg-white pt-40 pb-24">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <div className="container relative z-10 mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl">
                        We Build The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Future.</span>
                    </h1>
                    <p className="mx-auto max-w-3xl text-xl text-slate-600 md:text-2xl leading-relaxed">
                        Flo Software is a collective of visionary engineers and designers. We don't just write code; we craft digital ecosystems that empower the next generation.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
