"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { ContactFormData, contactFormSchema } from "@/lib/validations/contact";

export default function Contact() {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const recaptchaRef = useRef<ReCAPTCHA>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            subject: "Project Inquiry",
        },
    });

    const onSubmit = async (data: ContactFormData) => {
        setError(null);
        const recaptchaValue = recaptchaRef.current?.getValue();

        if (!recaptchaValue) {
            setError("Please complete the ReCaptcha verification.");
            return;
        }

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ ...data, recaptchaToken: recaptchaValue }),
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.message || "Failed to send message");
            }

            setSuccess(true);
            reset();
            recaptchaRef.current?.reset();

            // Reset success message after 5 seconds
            setTimeout(() => setSuccess(false), 5000);
        } catch (err: any) {
            setError(err.message || "Failed to send message. Please try again later.");
        }
    };

    return (
        <section id="contact" className="py-20 md:py-32 bg-surface/30">
            <div className="container mx-auto px-4">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent inline-block mb-4">
                        Get In Touch
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Let's Talk</h3>
                        <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                            I'm currently available for freelance work and open to full-time opportunities.
                            If you have a project in mind or just want to say hi, feel free to reach out!
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-primary">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="font-medium">hello@example.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-primary">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="font-medium">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                                <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-primary">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Location</p>
                                    <p className="font-medium">San Francisco, CA</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-background border border-gray-800 rounded-2xl p-8 shadow-xl"
                    >
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                <input
                                    {...register("name")}
                                    className={`w-full px-4 py-3 rounded-lg bg-surface border ${errors.name ? 'border-red-500' : 'border-gray-700'} text-gray-900 dark:text-white focus:outline-none focus:border-primary transition-colors`}
                                    placeholder="Your name"
                                />
                                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                <input
                                    {...register("email")}
                                    className={`w-full px-4 py-3 rounded-lg bg-surface border ${errors.email ? 'border-red-500' : 'border-gray-700'} text-gray-900 dark:text-white focus:outline-none focus:border-primary transition-colors`}
                                    placeholder="your.email@example.com"
                                />
                                {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                                <select
                                    {...register("subject")}
                                    className={`w-full px-4 py-3 rounded-lg bg-surface border ${errors.subject ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:border-primary transition-colors`}
                                >
                                    <option value="Project Inquiry">Project Inquiry</option>
                                    <option value="Job Opportunity">Job Opportunity</option>
                                    <option value="Collaboration">Collaboration</option>
                                    <option value="General">General</option>
                                </select>
                                {errors.subject && <p className="text-sm text-red-500">{errors.subject.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className={`w-full px-4 py-3 rounded-lg bg-surface border ${errors.message ? 'border-red-500' : 'border-gray-700'} text-white focus:outline-none focus:border-primary transition-colors resize-none`}
                                    placeholder="How can I help you?"
                                />
                                {errors.message && <p className="text-sm text-red-500">{errors.message.message}</p>}
                            </div>

                            <div className="flex justify-center">
                                <ReCAPTCHA
                                    ref={recaptchaRef}
                                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ""}
                                    theme="dark"
                                />
                            </div>

                            {error && (
                                <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="p-3 bg-green-500/10 border border-green-500/50 rounded-lg text-green-500 text-sm">
                                    Message sent successfully!
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-primary text-white rounded-lg font-bold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>

                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
