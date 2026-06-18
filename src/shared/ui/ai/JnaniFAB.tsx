'use client';

import React, { useState } from 'react';
import { BrainCircuit, X, Send, Sparkles, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/shared/context/AuthContext';
import Link from 'next/link';

export function JnaniFAB() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{role: 'user' | 'ai', content: string}[]>([
        { role: 'ai', content: 'Hi there! I am Jnani, your personal learning assistant. How can I help you today?' }
    ]);
    const [inputValue, setInputValue] = useState("");
    const { isAuthenticated } = useAuth();

    React.useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener('open-jnani-ai', handleOpen);
        return () => window.removeEventListener('open-jnani-ai', handleOpen);
    }, []);

    const handleSend = () => {
        if (!inputValue.trim()) return;
        
        setMessages(prev => [...prev, { role: 'user', content: inputValue }]);
        setInputValue("");
        
        // Mock response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', content: 'I am a mock AI assistant. Once backend integration is complete, I will provide personalized tutoring and guidance based on your current course context!' }]);
        }, 1000);
    };

    return (
        <>
            {/* Global FAB */}
            <div className="fixed bottom-6 right-6 z-50">
                <button 
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-indigo-500/30 hover:scale-110 hover:shadow-indigo-500/50 transition-all duration-300 group"
                >
                    <BrainCircuit className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    {/* Notification Dot */}
                    <span className="absolute top-0 right-0 w-3 h-3 bg-pink-500 border-2 border-background rounded-full animate-pulse" />
                </button>
            </div>

            {/* AI Drawer / Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-24 right-6 w-full max-w-[380px] h-[550px] bg-popover rounded-3xl shadow-2xl border border-border z-50 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 p-5 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                                    <BrainCircuit className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm">Jnani AI</h3>
                                    <p className="text-violet-100 text-xs flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Online
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Content Area */}
                        {isAuthenticated ? (
                            <>
                                {/* Chat Area */}
                                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-background/40">
                                    {messages.map((msg, i) => (
                                        <div key={i} className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-secondary text-muted-foreground' : 'bg-primary/15 text-primary'}`}>
                                                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                                            </div>
                                            <div className={`max-w-[75%] p-3 text-sm rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-sm' : 'bg-card border border-border text-foreground rounded-bl-sm shadow-sm'}`}>
                                                {msg.content}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Input Area */}
                                <div className="p-4 bg-popover border-t border-border shrink-0">
                                    <div className="relative flex items-center">
                                        <input 
                                            type="text" 
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                            placeholder="Ask Jnani anything..."
                                            className="w-full bg-secondary border-none rounded-full py-3 pl-4 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 focus:outline-none"
                                        />
                                        <button 
                                            onClick={handleSend}
                                            className="absolute right-1.5 w-9 h-9 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
                                        >
                                            <Send className="w-4 h-4 ml-0.5" />
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-background/40">
                                <div className="w-16 h-16 bg-primary/15 text-primary rounded-full flex items-center justify-center mb-6 shadow-sm">
                                    <BrainCircuit className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-black text-foreground tracking-tight mb-2">Sign in to Ask Jnani</h3>
                                <p className="text-muted-foreground text-[15px] leading-relaxed mb-8">
                                    Jnani is your personalized AI learning assistant. Sign in to get tutoring, code explanations, and career advice.
                                </p>
                                <div className="w-full space-y-3">
                                    <Link href="/login" onClick={() => setIsOpen(false)} className="w-full flex items-center justify-center h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all">
                                        Login to Gnanadhan
                                    </Link>
                                    <Link href="/register" onClick={() => setIsOpen(false)} className="w-full flex items-center justify-center h-12 bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-xl font-bold transition-all">
                                        Create Free Account
                                    </Link>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
