"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Home, AlertCircle, Zap } from "lucide-react";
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
        className="absolute w-2 h-2 bg-linear-to-r from-blue-400 to-purple-600 rounded-full opacity-20"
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

export function NotFoundPage() {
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
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <FloatingElement delay={0} duration={6} startX={10} startY={20} />
                <FloatingElement delay={1} duration={8} startX={80} startY={60} />
                <FloatingElement delay={2} duration={7} startX={60} startY={10} />
                <FloatingElement delay={0.5} duration={9} startX={20} startY={80} />
                <FloatingElement delay={1.5} duration={6.5} startX={70} startY={40} />

                {/* Gradient Blur Background */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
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
                    <div className="absolute -inset-1 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-1000 animate-pulse" />

                    {/* Main Card */}
                    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-10 md:p-12 shadow-2xl hover:border-white/20 transition-all duration-500">
                        {/* Animated Icon */}
                        <motion.div
                            className="flex justify-center mb-8"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <div className="relative">
                                <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-600 rounded-full blur-xl opacity-50 animate-pulse" />
                                <div className="relative bg-linear-to-br from-blue-500 to-purple-600 p-6 rounded-full">
                                    <AlertCircle className="w-12 h-12 text-white" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Error Code Animation */}
                        <motion.div
                            className="text-center mb-6"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <div className="text-6xl sm:text-7xl md:text-8xl font-black bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                                404
                            </div>
                            <p className="text-white/40 text-sm tracking-widest uppercase">
                                Page Not Found
                            </p>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-white mb-4"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            Oops! Something Went Wrong
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            className="text-center text-white/60 text-base sm:text-lg mb-8 leading-relaxed"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            We couldn&apos;t find the page you&apos;re looking for. The page might have been
                            moved, deleted, or you might not have access to it. Let&apos;s get you back on
                            track!
                        </motion.p>

                        {/* Status Badge */}
                        <motion.div
                            className="flex items-center justify-center gap-2 mb-8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                        >
                            <div className="h-1 w-1 bg-yellow-400 rounded-full animate-pulse" />
                            <span className="text-yellow-400/80 text-sm font-medium">
                                Under Development / Page Not Found
                            </span>
                            <div className="h-1 w-1 bg-yellow-400 rounded-full animate-pulse" />
                        </motion.div>

                        {/* Buttons Container */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            {/* Go Back Button */}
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

                            {/* Go to Home Button */}
                            <motion.button
                                onClick={() => router.push("/")}
                                className="group relative px-8 py-3 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-pink-600 opacity-100 group-hover:opacity-90 transition-opacity" />
                                <div className="relative flex items-center justify-center gap-2">
                                    <Home className="w-4 h-4" />
                                    <span>Go to Home</span>
                                </div>
                            </motion.button>
                        </motion.div>

                        {/* Helpful Links */}
                        <motion.div
                            className="mt-10 pt-8 border-t border-white/10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                        >
                            <p className="text-center text-white/50 text-sm mb-4">
                                Quick Links
                            </p>
                            <div className="grid grid-cols-3 gap-3 sm:gap-4">
                                {[
                                    { label: "Courses", href: "/courses", icon: Zap },
                                    { label: "Blog", href: "/articles", icon: AlertCircle },
                                    { label: "Contact", href: "/contact", icon: Home },
                                ].map((link, index) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        className="group relative flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                                        whileHover={{ y: -2 }}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                                    >
                                        <span className="text-xs sm:text-sm font-medium truncate">
                                            {link.label}
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Footer Text */}
                <motion.p
                    className="text-center text-white/40 text-xs sm:text-sm mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                >
                    Error Code: 404 | Need help?{" "}
                    <a
                        href="/contact"
                        className="text-blue-400 hover:text-blue-300 transition-colors duration-200"
                    >
                        Contact Support
                    </a>
                </motion.p>
            </motion.div>

            {/* Mobile Optimization - Reduce animations on smaller screens */}
            <style jsx>{`
        @media (max-width: 640px) {
          @keyframes pulse-slow {
            0%,
            100% {
              opacity: 0.5;
            }
            50% {
              opacity: 1;
            }
          }
        }
      `}</style>
        </div>
    );
}
