"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Cpu } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Lightning Fast",
        description:
            "Optimized for speed with edge computing and next-gen caching protocols.",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description:
            "Bank-grade encryption and automated security audits to keep your data safe.",
    },
    {
        icon: Globe,
        title: "Global CDN",
        description:
            "Deploy instantly to 35+ regions worldwide with a single click.",
    },
    {
        icon: Cpu,
        title: "AI Integrations",
        description:
            "Native support for LLMs and machine learning pipelines out of the box.",
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 10 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                        Powering the Next Generation
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                        Everything you need to build world-class applications, designed for performance.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="group relative rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-blue-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                        >
                            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-slate-900 group-hover:bg-blue-50 group-hover:text-primary transition-colors duration-300">
                                <feature.icon className="h-5 w-5" />
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-slate-900">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
