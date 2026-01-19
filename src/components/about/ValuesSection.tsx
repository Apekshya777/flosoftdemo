"use client";

import { motion } from "framer-motion";
import { Lightbulb, Shield, Zap, Heart, ArrowRight } from "lucide-react";

const values = [
    {
        icon: Lightbulb,
        title: "Innovation First",
        desc: "We don't just follow trends; we set them. Pushing technical boundaries is our daily routine.",
    },
    {
        icon: Shield,
        title: "Uncompromising Integrity",
        desc: "Transparency is our foundation. We build secure, reliable systems you can trust implicitly.",
    },
    {
        icon: Zap,
        title: "High Velocity",
        desc: "Time is money. Our workflows are optimized for extreme speed without sacrificing quality.",
    },
    {
        icon: Heart,
        title: "User Obsessed",
        desc: "We design with empathy. Every interaction is crafted to delight and empower the user.",
    },
];

export function ValuesSection() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="mb-20 text-center max-w-2xl mx-auto">
                    <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-4">Our DNA</h2>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                        Principles that <span className="text-blue-600">drive us forward.</span>
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {values.map((val, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative overflow-hidden rounded-3xl bg-white p-10 shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
                        >
                            {/* Hover Gradient Background */}
                            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />

                            <div className="relative z-10">
                                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-white/20 group-hover:text-white transition-colors duration-500">
                                    <val.icon size={32} />
                                </div>

                                <h3 className="mb-4 text-2xl font-bold text-slate-900 group-hover:text-white transition-colors duration-500">
                                    {val.title}
                                </h3>
                                <p className="text-slate-600 group-hover:text-blue-100 transition-colors duration-500 leading-relaxed text-lg">
                                    {val.desc}
                                </p>

                                <div className="mt-8 flex items-center gap-2 text-blue-600 font-semibold group-hover:text-white opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100">
                                    <span>Learn more</span>
                                    <ArrowRight size={18} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
