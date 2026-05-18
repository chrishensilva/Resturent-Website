import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import menuData from '../menu.json';

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", ...new Set(menuData.map(item => item.category))];

    const filteredMenu = activeCategory === "All"
        ? menuData
        : menuData.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className="w-full section-padding bg-pub-dark text-white relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600 rounded-full filter blur-[120px] opacity-10" />

            <div className="max-w-7xl mx-auto z-10 relative">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-pub-gold font-bold tracking-widest text-sm uppercase mb-2 block">Our Kitchen</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        The Grub
                    </h2>
                    <p className="text-gray-400 mt-4 max-w-xl mx-auto">
                        From bar snacks to hearty feeds, we've got you covered.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${activeCategory === cat
                                ? 'bg-pub-gold text-pub-dark shadow-lg scale-105 font-bold'
                                : 'bg-white/5 hover:bg-white/10 text-gray-300'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredMenu.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={item.id}
                                className="glass-card p-8 group hover:border-pub-gold/30 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-display font-semibold text-white group-hover:text-pub-gold transition-colors">{item.name}</h3>
                                    <span className="text-xl font-bold text-pub-gold">{item.price}</span>
                                </div>

                                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                                    {item.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map(tag => (
                                        <span key={tag} className="text-xs px-3 py-1 bg-pub-dark border border-gray-700 rounded-full text-gray-300">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <a href="./menu.pdf" className="inline-flex items-center gap-2 text-pub-gold hover:text-white transition-colors border-b-2 border-pub-gold pb-1 font-bold">
                        Download Full Menu PDF
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Menu;
