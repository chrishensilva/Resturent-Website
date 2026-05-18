import React from 'react';
import { motion } from 'framer-motion';
import { Beer, ArrowRight, Music, Clock } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/Featured.webp')" }}
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60 z-10" />

            {/* Background Graphic or Gradient Text */}
            <div className="absolute inset-0 bg-gradient-to-t from-pub-dark via-transparent to-transparent z-10" />

            <div className="relative z-20 container mx-auto px-6 text-center">
                <motion.h1
                    className="text-5xl md:text-8xl font-black font-display text-transparent bg-clip-text bg-gradient-to-tr from-white to-gray-400 mb-6 tracking-tight leading-none"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    Harvest Beach Restaurant
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    Where the coastal breeze meets exceptional flavors.
                    <br />
                    Experience the ultimate beachfront dining and <span className="text-pub-gold font-semibold">BYOB</span> vibe.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    {/* Order Button */}
                    <a href="#menu" className="btn-primary flex items-center gap-3 group">
                        <span className="font-bold">Check The Grub</span>
                        <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a href="#byob" className="btn-secondary flex items-center gap-2">
                        <Beer size={20} />
                        <span>BYOB Policy</span>
                    </a>
                </motion.div>

                {/* Floating Icons */}
                <motion.div
                    className="absolute bottom-10 left-10 md:left-20 flex gap-6 text-gray-400 opacity-60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    {/* <div className="flex items-center gap-2">
                        <Music size={18} />
                        <span className="text-sm">Chill Beats</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={18} />
                        <span className="text-sm">Late Night Open</span>
                    </div>*/}
                </motion.div>
            </div>
        </section >
    );
};

export default Hero;
