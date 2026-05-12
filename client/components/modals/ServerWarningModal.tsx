'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

export const ServerWarningModal = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Check if user has already seen the warning in this session
        const hasSeenWarning = sessionStorage.getItem('server-warning-seen');
        if (!hasSeenWarning) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 1000); // Show after 1 second
            return () => clearTimeout(timer);
        }
    }, []);

    const closePortal = () => {
        setIsOpen(false);
        sessionStorage.setItem('server-warning-seen', 'true');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closePortal}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-zinc-900"
                    >
                        {/* Header Image/Icon */}
                        <div className="flex h-32 items-center justify-center bg-zinc-100 dark:bg-zinc-800/50">
                            <div className="rounded-full bg-orange-100 p-4 dark:bg-orange-500/10">
                                <AlertCircle className="h-12 w-12 text-orange-600 dark:text-orange-500" />
                            </div>
                        </div>

                        {/* Text Content */}
                        <div className="p-6 text-center">
                            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                                Server Awareness
                            </h2>
                            <div className="mt-4 space-y-3 text-zinc-600 dark:text-zinc-400">
                                <p>
                                    This project is hosted on a <strong>free-tier server</strong>. It may take up to 
                                    <span className="font-semibold text-zinc-900 dark:text-zinc-100"> 1-2 minutes</span> to 
                                    spin up if it has been inactive.
                                </p>
                                <p className="text-sm">
                                    Additionally, AI features use free-tier APIs and may occasionally be unavailable 
                                    due to credit limits.
                                </p>
                            </div>

                            <button
                                onClick={closePortal}
                                className="mt-8 w-full rounded-xl bg-zinc-900 py-3 font-semibold text-white transition-all hover:bg-zinc-800 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                            >
                                Understood, Continue
                            </button>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={closePortal}
                            className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
