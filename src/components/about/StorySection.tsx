"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Cpu, Zap } from "lucide-react";

export function StorySection() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Story</h2>
                        <h2 className="mb-8 text-4xl font-bold text-slate-900 leading-tight">
                            Driven by <span className="text-blue-600 border-b-4 border-blue-100">Innovation</span>, <br />
                            Defined by Quality.
                        </h2>
                        <div className="space-y-6 text-lg text-slate-600">
                            <p>
                                It started 2024. The landscape of web development was cluttered with complexity. We asked a simple question:
                                <span className="font-semibold text-slate-900"> "Why can't powerful software be beautiful?"</span>
                            </p>
                            <p>
                                At Flo, we bridge the gap between heavy-duty engineering and masterful design. We believe that the tools you use should feel like an extension of your mind—fast, fluid, and flawless.
                            </p>
                        </div>

                        <div className="mt-10 flex gap-8">
                            <div>
                                <h4 className="text-3xl font-bold text-slate-900">100+</h4>
                                <p className="text-sm text-slate-500 mt-1">Projects Shipped</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-slate-900">99.9%</h4>
                                <p className="text-sm text-slate-500 mt-1">Uptime Guaranteed</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-slate-900">24/7</h4>
                                <p className="text-sm text-slate-500 mt-1">Expert Support</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Premium Bento Grid Visual */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Card 1 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="col-span-2 rounded-3xl bg-white p-6 shadow-xl shadow-blue-100/50 border border-slate-100"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                                    <Globe size={24} />
                                </div>
                                <h3 className="font-bold text-slate-900">Global Reach</h3>
                            </div>
                            <p className="text-slate-500 text-sm">Serving clients across 3 continents with latency-free experiences.</p>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white shadow-xl shadow-blue-200"
                        >
                            <Cpu size={28} className="mb-4 text-blue-100" />
                            <h3 className="font-bold text-lg mb-1">Architecture</h3>
                            <p className="text-blue-100 text-xs">Next-gen scalable systems.</p>
                        </motion.div>

                        {/* Card 3 */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="rounded-3xl bg-white p-6 shadow-xl shadow-blue-100/50 border border-slate-100"
                        >
                            <Zap size={28} className="mb-4 text-amber-500" />
                            <h3 className="font-bold text-slate-900 text-lg mb-1">Speed</h3>
                            <p className="text-slate-500 text-xs">Blazing fast performance.</p>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
