import React from 'react';
import { motion } from 'framer-motion';

const sections = [
    {
        id: 1,
        title: "A Warm Welcome",
        text: "Step into Harvest Beach Restaurant and experience a cozy, inviting atmosphere perfect for family gatherings and intimate beachfront dinners. Our space is designed to make you feel right at home with warm lighting and comfortable seating.",
        image: "/Gallery/1.webp"
    },
    {
        id: 2,
        title: "Culinary Excellence",
        text: "Our chefs prepare every dish with passion and precision, using only the freshest locally sourced ingredients. From traditional favorites to modern twists, every bite is a delight for your taste buds.",
        image: "/Gallery/2.webp"
    },
    {
        id: 3,
        title: "Perfect Atmosphere",
        text: "Whether you're celebrating a special occasion or just enjoying a casual meal, our vibrant yet relaxed setting sets the perfect mood. Enjoy great music, great food, and great company in a stylish environment.",
        image: "/Gallery/3.webp"
    },
    {
        id: 4,
        title: "Memorable Moments",
        text: "We believe that dining is not just about food, but about creating memories. Let us be part of your story with our exceptional service and unforgettable dining experience that will keep you coming back.",
        image: "/Gallery/4.webp"
    }
];

const Gallery = () => {
    return (
        <section id="gallery" className="bg-pub-dark py-24 overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pub-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pub-accent/5 rounded-full filter blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <span className="text-pub-gold font-bold tracking-widest text-sm uppercase mb-2 block">Our Story</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-white">
                        Experience <span className="text-pub-accent">Harvest</span>
                    </h2>
                </motion.div>

                <div className="space-y-32">
                    {sections.map((section, index) => (
                        <div key={section.id} className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                            {/* Text Side */}
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="flex-1 space-y-8"
                            >
                                <div className="space-y-4">
                                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">{section.title}</h3>
                                    <div className={`w-24 h-1.5 bg-gradient-to-r from-pub-gold to-pub-accent rounded-full ${index % 2 !== 0 ? 'ml-auto' : ''}`}></div>
                                </div>
                                <p className="text-gray-300 leading-relaxed text-lg font-light">
                                    {section.text}
                                </p>
                            </motion.div>

                            {/* Image Side */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="flex-1 w-full"
                            >
                                <div className="relative group rounded-2xl shadow-2xl">
                                    {/* Offset Border Effect */}
                                    <div className={`absolute top-4 ${index % 2 !== 0 ? '-left-4' : '-right-4'} w-full h-full border-2 border-pub-gold/30 rounded-2xl pointer-events-none transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2`}></div>

                                    {/* Image Container */}
                                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-pub-secondary">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                        <img
                                            src={section.image}
                                            alt={section.title}
                                            className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
