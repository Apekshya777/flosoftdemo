"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, ExternalLink } from "lucide-react";

const team = [
    {
        name: "Alex Chen",
        role: "Founder & CEO",
        bio: "Ex-Google engineer with a passion for scalable systems and minimalist design.",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        name: "Sarah Miller",
        role: "Head of Design",
        bio: "Award-winning designer crafting intuitive interfaces for the next billion users.",
        gradient: "from-indigo-500 to-purple-500"
    },
    {
        name: "James Wilson",
        role: "Lead Engineer",
        bio: "Full-stack wizard focused on performance optimization and cloud architecture.",
        gradient: "from-blue-600 to-indigo-600"
    },
    {
        name: "Emily Davis",
        role: "Product Manager",
        bio: "Bridging the gap between user needs and technical implementation.",
        gradient: "from-sky-500 to-blue-500"
    },
];

export function TeamSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-4">The Team</h2>
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Visionaries.</span>
                        </h2>
                    </div>
                    <p className="text-lg text-slate-600 max-w-md text-right hidden md:block">
                        We are a diverse group of thinkers and doers from around the globe.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {team.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-slate-100"
                        >
                            {/* Top Banner Gradient */}
                            <div className={`h-24 w-full bg-gradient-to-r ${member.gradient}`} />

                            {/* Avatar (Overlapping) */}
                            <div className="relative px-6 -mt-12 mb-4">
                                <div className="h-24 w-24 rounded-2xl bg-white p-1 shadow-md">
                                    <div className={`h-full w-full rounded-xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-3xl font-bold`}>
                                        {member.name.charAt(0)}
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 pb-8">
                                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                                <p className="text-blue-600 font-medium mb-4 text-sm">{member.role}</p>
                                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                                    {member.bio}
                                </p>

                                <div className="flex gap-4 pt-6 border-t border-slate-100">
                                    <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={18} /></a>
                                    <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors"><Twitter size={18} /></a>
                                    <a href="#" className="text-slate-400 hover:text-blue-700 transition-colors"><Linkedin size={18} /></a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
