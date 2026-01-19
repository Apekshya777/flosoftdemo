"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass"
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link href="/" className="text-xl font-bold tracking-tighter text-slate-850">
                    FLO<span className="text-primary">.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden items-center gap-8 md:flex">
                    <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                        About
                    </Link>
                    <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                        Features
                    </Link>
                    <Link href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                        Testimonials
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
                        Pricing
                    </Link>
                    <Button variant="primary" size="sm">
                        Get Started
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-slate-850"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="border-b border-gray-100 bg-white md:hidden"
                >
                    <div className="flex flex-col space-y-4 p-6">
                        <Link href="/about" className="text-slate-600 hover:text-primary">
                            About
                        </Link>
                        <Link href="#features" className="text-slate-600 hover:text-primary">
                            Features
                        </Link>
                        <Link href="#testimonials" className="text-slate-600 hover:text-primary">
                            Testimonials
                        </Link>
                        <Link href="#pricing" className="text-slate-600 hover:text-primary">
                            Pricing
                        </Link>
                        <Button className="w-full">Get Started</Button>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
}
