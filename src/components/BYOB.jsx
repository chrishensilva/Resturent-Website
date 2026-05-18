import React from 'react';
import { motion } from 'framer-motion';
import { Wine, Beer, Martini } from 'lucide-react';

const BYOB = () => {
    return (
        <section id="byob" className="relative w-full py-24 bg-pub-dark overflow-hidden">
            {/* Background patterns */}
            <div className="absolute inset-0 bg-gradient-to-b from-pub-dark via-black to-pub-dark z-0" />
            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-transparent via-pub-gold to-transparent opacity-30" />

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-pub-accent font-bold tracking-widest text-sm uppercase mb-4 block">The Policy</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6 leading-tight">
                        Bring Your Own Bottle
                        <br />
                        <span className="text-pub-gold">We Handle The Rest</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left">
                    {/* Card 1 */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="glass-card p-8 border-t-4 border-pub-gold rounded-xl hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="w-16 h-16 bg-pub-gold/10 rounded-full flex items-center justify-center text-pub-gold mb-6">
                            <Wine size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">Corkage Fees</h3>
                        <p className="text-gray-400 mb-4">
                            A flat fee of <span className="text-pub-gold font-bold">£5</span> per bottle of wine or pack of beers.
                            Enjoy your favorite tipple without the markup.
                        </p>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="glass-card p-8 border-t-4 border-pub-accent rounded-xl hover:shadow-2xl transition-all duration-300 transform scale-105"
                    >
                        <div className="w-16 h-16 bg-pub-accent/10 rounded-full flex items-center justify-center text-pub-accent mb-6">
                            <Martini size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">What We Provide</h3>
                        <p className="text-gray-400 mb-4">
                            Premium glassware, ice buckets, mixers, and garnishes. Our staff will keep your drinks chilled and your glasses full.
                        </p>
                        <div className="bg-pub-dark/50 p-4 rounded-lg mt-4 border border-pub-accent/20">
                            <p className="italic text-gray-300 text-sm">
                                "We provide the glasses and the ice; you bring the spirit!"
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className="glass-card p-8 border-t-4 border-pub-gold rounded-xl hover:shadow-2xl transition-all duration-300"
                    >
                        <div className="w-16 h-16 bg-pub-gold/10 rounded-full flex items-center justify-center text-pub-gold mb-6">
                            <Beer size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">House Rules</h3>
                        <p className="text-gray-400 mb-4">
                            Please drink responsibly. We reserve the right to refuse service. Spirits must be 70cl or smaller per group of 4.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default BYOB;
