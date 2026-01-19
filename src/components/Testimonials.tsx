"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Jenisha Shrestha",
        role: "Product Manager",
        content:
            "EchoNepal helped us communicate better with customers. Amazing experience! The integration was seamless and the support team was incredible.",
        stars: 5,
    },
    {
        name: "Prashant Karki",
        role: "Business Owner",
        content:
            "Very smooth and professional service. Loved the innovation! It completely transformed how we handle our daily operations.",
        stars: 5,
    },
    {
        name: "Apeksha Parajuli",
        role: "CEO, TechCorp",
        content:
            "The team did a great job. Simple, effective, and impactful. I highly recommend Flo Software to anyone looking to scale.",
        stars: 5,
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

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
                        Don't just take our word for it. Here's what our customers have to say.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid gap-8 md:grid-cols-3"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="relative p-8 rounded-xl bg-white border border-slate-200 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                        >
                            <div className="flex gap-1 mb-4 text-primary">
                                {[...Array(testimonial.stars)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-current" />
                                ))}
                            </div>
                            <p className="mb-6 text-slate-700 leading-relaxed text-base font-medium">
                                "{testimonial.content}"
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm border border-slate-200">
                                    {testimonial.name[0]}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 text-sm">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-xs text-slate-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
