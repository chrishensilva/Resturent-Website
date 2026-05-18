import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Menu', href: '#menu' },
        { name: 'BYOB', href: '#byob' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Find Us', href: '#footer' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-pub-dark/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-pub-gold to-orange-500 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                        <img src={logo} alt="Logo" className="w-full h-full rounded-full border-none object-cover" />
                    </div>
                    <span className="text-2xl font-display font-bold text-white tracking-wide group-hover:text-pub-gold transition-colors">
                        Harvest Beach Restaurant
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-gray-300 hover:text-pub-gold font-medium transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pub-gold transition-all duration-300 group-hover:w-full"></span>
                        </a>
                    ))}

                    {/*<a
                        href="https://wa.me/1234567890"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center gap-2 text-sm"
                    >
                        <ShoppingBag size={18} />
                        <span>Order Now</span>
                </a>*/}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white hover:text-pub-gold transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-pub-dark/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col items-center gap-6 py-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-xl font-medium text-gray-200 hover:text-pub-gold transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="https://wa.me/94777290027"
                                className="btn-primary w-3/4 flex justify-center items-center gap-2"
                            >
                                <PhoneCall size={20} />
                                Order Takeaway
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav >
    );
};

export default Navbar;
