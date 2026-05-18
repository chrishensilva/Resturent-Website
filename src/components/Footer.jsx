import React from 'react';
import { Facebook, Instagram, Twitter, MapPin } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Footer = () => {
    return (
        <footer id="footer" className="bg-black text-white py-16 px-6 border-t border-pub-secondary/50">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* About */}
                <div>
                    <div className="w-10 h-10 bg-gradient-to-br from-pub-gold to-orange-500 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                        <img src={logo} alt="Logo" className="w-full h-full rounded-full border-none object-cover" />
                    </div>
                    <h4 className="text-xl font-display font-bold text-pub-gold mb-6">Harvest Beach Restaurant</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Coastal breeze, stellar views, and amazing seafood. Your favorite beachside culinary escape in Negombo.
                    </p>
                    <div className="flex gap-4 text-pub-gold">
                        <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#home" className="hover:text-pub-gold transition-colors">Home</a></li>
                        <li><a href="#menu" className="hover:text-pub-gold transition-colors">Digital Menu</a></li>
                        <li><a href="#byob" className="hover:text-pub-gold transition-colors">BYOB Policy</a></li>
                        <li><a href="#reservations" className="hover:text-pub-gold transition-colors">Book a Table</a></li>
                    </ul>
                </div>

                {/* Hours */}
                <div>
                    <h4 className="text-lg font-semibold mb-6">Opening Hours</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li className="flex justify-between"><span>Monday - Sunday</span> <span className="font-bold text-white">10am - 10pm</span></li>
                    </ul>
                </div>

                {/* Location & Contact */}
                <div>
                    <h4 className="text-lg font-semibold mb-6">Find Us</h4>
                    <div className="flex items-start gap-4 mb-4 text-gray-400 text-sm">
                        <MapPin className="text-pub-gold shrink-0" size={20} />
                        <div>
                            <p className="font-medium text-white">Palagathure, Beach Road,<br />Negombo 11500, Sri Lanka</p>
                            <p className="mt-2 text-gray-300">Phone: <a href="tel:+94777290027" className="hover:text-pub-gold text-white font-semibold transition-colors">+94 77 729 0027</a></p>
                        </div>
                    </div>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5960908865685!2d79.83353457499694!3d7.234857492762283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2ee006f8510c9%3A0x633d735071190586!2sHarvest%20Beach%20Restaurant!5e0!3m2!1sen!2slk!4v1716000000000!5m2!1sen!2slk"
                        width="100%"
                        height="150"
                        style={{ border: 0, borderRadius: '8px' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps Location"
                    />
                </div>
            </div>

            <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500 text-xs">
                &copy; {new Date().getFullYear()} Harvest Beach Restaurant | Designed with ❤ by Antigravity
            </div>
        </footer>
    );
};

export default Footer;
