"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, X, Download, FileText } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { ResumeRequestData, resumeRequestSchema } from "@/lib/validations/resume";

interface ResumeRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ResumeRequestModal({ isOpen, onClose }: ResumeRequestModalProps) {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [mounted, setMounted] = useState(false);
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ResumeRequestData>({
        resolver: zodResolver(resumeRequestSchema),
    });

    const onReCAPTCHAChange = (token: string | null) => {
        setValue("recaptchaToken", token || "");
    };

    const onSubmit = async (data: ResumeRequestData) => {
        setError(null);
        try {
            const response = await fetch("/api/resume", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to submit request.");
            }

            setSuccess(true);
            reset();
            if (recaptchaRef.current) {
                recaptchaRef.current.reset();
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong.");
        }
    };

    // Close formatting for reusability
    const handleClose = () => {
        setSuccess(false);
        setError(null);
        onClose();
    }

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    onClick={handleClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-md bg-surface border border-gray-800 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                    >
                        <button
                            onClick={handleClose}
                            className="absolute right-4 top-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="mb-6 flex flex-col items-center text-center">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                                <FileText size={24} />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Request Resume</h2>
                            <p className="text-gray-400 text-sm">
                                Please provide your details to receive a copy of my resume via email.
                            </p>
                        </div>

                        {success ? (
                            <div className="text-center py-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 mb-4">
                                    <Download size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
                                <p className="text-gray-400 mb-6">
                                    Check your email inbox for the resume file.
                                </p>
                                <button
                                    onClick={handleClose}
                                    className="btn-primary w-full py-2 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium transition-colors"
                                >
                                    Close
                                </button>
                                <p className="text-xs text-gray-600 mt-4">(Dev Note: Since email is simulated, <a href="/resume.pdf" target="_blank" className="text-primary hover:underline">click here to download</a>)</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                                        Name
                                    </label>
                                    <input
                                        {...register("name")}
                                        type="text"
                                        placeholder="Your Name"
                                        className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.name ? "border-red-500 focus:border-red-500" : "border-gray-700 focus:border-primary"
                                            }`}
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                                        Email
                                    </label>
                                    <input
                                        {...register("email")}
                                        type="email"
                                        placeholder="your.email@example.com"
                                        className={`w-full px-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${errors.email ? "border-red-500 focus:border-red-500" : "border-gray-700 focus:border-primary"
                                            }`}
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                                    )}
                                </div>

                                <div className="flex justify-center my-4 overflow-hidden">
                                    <ReCAPTCHA
                                        ref={recaptchaRef}
                                        sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                                        onChange={onReCAPTCHAChange}
                                        theme="dark"
                                    />
                                </div>
                                {!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                                    <p className="text-xs text-yellow-500 text-center">
                                        ReCaptcha Site Key missing in .env.local
                                    </p>
                                )}

                                {error && (
                                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                                        {error}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            Sending Request...
                                        </>
                                    ) : (
                                        <>
                                            Request Resume
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
