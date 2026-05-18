import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import BYOB from './components/BYOB';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="bg-pub-dark min-h-screen">
      <Navbar />
      <Hero />
      <Gallery />
      <Menu />
      <BYOB />

      {/* Testimonials / Social Proof */}
      <section id="reviews" className="bg-pub-secondary/20 py-24 border-t border-b border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-16">What The Locals Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <p className="text-xl text-gray-300 italic mb-6">"Best spot in town for a chill Friday night. The burgers are insane!"</p>
              <div className="flex items-center gap-4 justify-center">
                <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Alex+M&background=random" alt="Avatar" />
                </div>
                <div className="text-left">
                  <p className="text-white font-bold text-sm">Alex M.</p>
                  <p className="text-pub-gold text-xs">★★★★★</p>
                </div>
              </div>
            </div>
            <div className="glass-card p-8">
              <p className="text-xl text-gray-300 italic mb-6">"Love the BYOB policy. Great vibe and super friendly staff."</p>
              <div className="flex items-center gap-4 justify-center">
                <div className="w-10 h-10 rounded-full bg-gray-600 overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Sarah+J&background=random" alt="Avatar" />
                </div>
                <div className="text-left">
                  <p className="text-white font-bold text-sm">Sarah J.</p>
                  <p className="text-pub-gold text-xs">★★★★★</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
