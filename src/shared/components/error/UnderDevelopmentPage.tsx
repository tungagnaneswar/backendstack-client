"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Zap } from "lucide-react";
import { useEffect, useState } from "react";

interface FloatingElementProps {
    delay: number;
    duration: number;
    startX: number;
    startY: number;
}

const FloatingElement = ({
    delay,
    duration,
    startX,
    startY,
}: FloatingElementProps) => (
    <motion.div
        className="absolute w-2 h-2 bg-linear-to-r from-yellow-400 to-orange-600 rounded-full opacity-20"
        animate={{
            x: [startX, startX + 50, startX - 30, startX],
            y: [startY, startY - 40, startY + 30, startY],
        }}
        transition={{
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut",
        }}
    />
);

interface UnderDevelopmentPageProps {
    featureName?: string;
    subtitle?: string;
    showBackButton?: boolean;
}

export function UnderDevelopmentPage({
    featureName = "Feature",
    subtitle = "We're working hard to bring this feature to you. Stay tuned!",
    showBackButton = true,
}: UnderDevelopmentPageProps) {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const handleGoBack = () => {
        if (typeof window !== "undefined" && window.history.length > 1) {
            router.back();
        } else {
            router.push("/");
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-amber-950 to-slate-900 flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <FloatingElement delay={0} duration={6} startX={10} startY={20} />
                <FloatingElement delay={1} duration={8} startX={80} startY={60} />
                <FloatingElement delay={2} duration={7} startX={60} startY={10} />
                <FloatingElement delay={0.5} duration={9} startX={20} startY={80} />
                <FloatingElement delay={1.5} duration={6.5} startX={70} startY={40} />

                {/* Gradient Blur Background */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>

            {/* Main Content */}
            <motion.div
                className="relative z-10 max-w-2xl w-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {/* Glass Card Container */}
                <div className="relative group">
                    {/* Animated Border Gradient */}
                    <div className="absolute -inset-1 bg-linear-to-r from-yellow-500 via-orange-500 to-red-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-1000 animate-pulse" />

                    {/* Main Card */}
                    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-10 md:p-12 shadow-2xl hover:border-white/20 transition-all duration-500">
                        {/* Construction Icon Animation */}
                        <motion.div
                            className="flex justify-center mb-8"
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-linear-to-r from-yellow-400 to-orange-600 rounded-full blur-xl opacity-50 animate-pulse" />
                                <div className="relative bg-linear-to-br from-yellow-500 to-orange-600 p-6 rounded-full">
                                    <div className="text-4xl">🚧</div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Status Badge */}
                        <motion.div
                            className="flex items-center justify-center gap-2 mb-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="h-1 w-1 bg-yellow-400 rounded-full animate-pulse" />
                            <span className="text-yellow-400 text-sm font-semibold tracking-widest uppercase">
                                Page Under Development
                            </span>
                            <div className="h-1 w-1 bg-yellow-400 rounded-full animate-pulse" />
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-white mb-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            {featureName} Coming Soon
                        </motion.h1>

                        {/* Subheading */}
                        <motion.p
                            className="text-center text-white/60 text-base sm:text-lg mb-8 leading-relaxed"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            {subtitle}
                        </motion.p>

                        {/* Progress Indicator */}
                        <motion.div
                            className="mb-8 space-y-3"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            <div className="flex items-center gap-3 text-white/70 text-sm">
                                <Zap className="w-4 h-4 text-yellow-400" />
                                <span>Building innovative features</span>
                            </div>
                            <div className="flex items-center gap-3 text-white/70 text-sm">
                                <Zap className="w-4 h-4 text-yellow-400" />
                                <span>Testing for quality assurance</span>
                            </div>
                            <div className="flex items-center gap-3 text-white/70 text-sm">
                                <Zap className="w-4 h-4 text-yellow-400" />
                                <span>Almost ready to launch</span>
                            </div>
                        </motion.div>

                        {/* Loading Animation */}
                        <motion.div
                            className="flex gap-2 justify-center mb-8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            {[0, 1, 2].map((i) => (
                                <motion.div
                                    key={i}
                                    className="w-2 h-2 rounded-full bg-linear-to-r from-yellow-400 to-orange-600"
                                    animate={{ scale: [1, 1.5, 1] }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        delay: i * 0.2,
                                    }}
                                />
                            ))}
                        </motion.div>

                        {/* Buttons Container */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                        >
                            {showBackButton && (
                                <motion.button
                                    onClick={handleGoBack}
                                    className="group relative px-8 py-3 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                                    <div className="relative flex items-center justify-center gap-2">
                                        <ArrowLeft className="w-4 h-4" />
                                        <span>Go Back</span>
                                    </div>
                                </motion.button>
                            )}

                            {/* Go to Home Button */}
                            <motion.button
                                onClick={() => router.push("/")}
                                className="group relative px-8 py-3 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="absolute inset-0 bg-linear-to-r from-yellow-600 to-orange-600 opacity-100 group-hover:opacity-90 transition-opacity" />
                                <div className="relative flex items-center justify-center gap-2">
                                    <Home className="w-4 h-4" />
                                    <span>Go to Home</span>
                                </div>
                            </motion.button>
                        </motion.div>

                        {/* Subscribe Section */}
                        <motion.div
                            className="mt-10 pt-8 border-t border-white/10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            <p className="text-center text-white/70 text-sm mb-4 font-medium">
                                Want to know when this launches?
                            </p>
                            <div className="flex gap-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500/50 transition-colors duration-300 text-sm"
                                />
                                <motion.button
                                    className="px-6 py-2 rounded-lg bg-linear-to-r from-yellow-600 to-orange-600 text-white font-semibold text-sm hover:opacity-90 transition-opacity duration-300"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Notify Me
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Footer Text */}
                <motion.p
                    className="text-center text-white/40 text-xs sm:text-sm mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.9 }}
                >
                    Check out our{" "}
                    <a
                        href="/courses"
                        className="text-yellow-400 hover:text-yellow-300 transition-colors duration-200"
                    >
                        available courses
                    </a>{" "}
                    while you wait
                </motion.p>
            </motion.div>
        </div>
    );
}
