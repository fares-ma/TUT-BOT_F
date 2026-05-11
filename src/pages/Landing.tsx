import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Compass,
  Shield,
  Sparkles,
  ArrowRight,
  Bot,
  Star } from
'lucide-react';
import { landmarks, reviews } from '../data/mockData';
import { LandmarkCard } from '../components/LandmarkCard';
export function Landing() {
  const navigate = useNavigate();
  const [searchTab, setSearchTab] = useState('Name');
  const [searchQuery, setSearchQuery] = useState('');
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/discover?q=${searchQuery}&type=${searchTab.toLowerCase()}`);
  };
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-sand/30 to-offwhite z-10" />
          <motion.div
            initial={{
              opacity: 0,
              scale: 1.1
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1.5
            }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1572252009286-268acec5ca0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20 mix-blend-multiply" />
          
          {/* Decorative floating shapes */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-1/4 left-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl" />
          
          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute bottom-1/4 right-10 w-48 h-48 bg-royal/10 rounded-full blur-3xl" />
          
        </div>

        <div className="relative z-20 max-w-4xl mx-auto text-center mt-10">
          <motion.h1
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8
            }}
            className="text-5xl md:text-7xl font-serif font-bold text-navy mb-6 leading-tight text-balance">
            
            Discover the Timeless <br />
            <span className="text-royal">Magic of Egypt</span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="text-lg md:text-xl text-navy/70 mb-12 max-w-2xl mx-auto">
            
            Experience archaeological wonders, religious sanctuaries, and
            breathtaking recreational escapes with our intelligent travel
            companion.
          </motion.p>

          {/* Search Hub */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.4
            }}
            className="glass rounded-[30px] p-4 max-w-3xl mx-auto shadow-2xl border border-white/50">
            
            <div className="flex gap-2 mb-4 px-2">
              {['Name', 'Region', 'Category'].map((tab) =>
              <button
                key={tab}
                onClick={() => setSearchTab(tab)}
                className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${searchTab === tab ? 'bg-royal text-white shadow-md' : 'text-navy/60 hover:bg-royal/5'}`}>
                
                  {tab}
                </button>
              )}
            </div>

            <form
              onSubmit={handleSearch}
              className="relative flex items-center">
              
              <Search className="absolute left-4 w-5 h-5 text-navy/40" />
              <input
                type="text"
                placeholder={`Search by ${searchTab.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/50 border border-sand rounded-2xl py-4 pl-12 pr-32 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy placeholder:text-navy/40" />
              
              <button
                type="submit"
                className="absolute right-2 bg-gold text-white px-6 py-2.5 rounded-xl font-medium hover:bg-gold/90 transition-colors shadow-glow">
                
                Explore
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-2 text-[#D4AF37]">
              Top Destinations
            </h2>
            <p className="text-[#D4AF37]">
              Explore our most popular Egyptian landmarks
            </p>
          </div>
          <Link
            to="/discover"
            className="hidden md:flex items-center gap-2 text-royal font-medium hover:text-gold transition-colors">
            
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {landmarks.slice(0, 3).map((landmark, idx) =>
          <motion.div
            key={landmark.id}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: idx * 0.1
            }}>
            
              <LandmarkCard landmark={landmark} variant="tall" />
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Tutbot */}
      <section className="py-20 bg-sand/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4 text-[#D4AF37]">
              Why Choose TUTBOT
            </h2>
            <p className="max-w-2xl mx-auto text-[#D4AF37]">
              We combine modern technology with ancient wonders to provide an
              unparalleled travel experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
            {
              icon: Bot,
              title: 'AI Assistant',
              desc: 'Smart recommendations tailored to your budget and interests.'
            },
            {
              icon: Compass,
              title: '360° Previews',
              desc: 'Explore landmarks virtually before you book your trip.'
            },
            {
              icon: Shield,
              title: 'Secure Booking',
              desc: 'Trusted platform for all your Egyptian travel needs.'
            },
            {
              icon: Sparkles,
              title: 'Gamified Journey',
              desc: 'Earn badges and level up as you explore historical sites.'
            }].
            map((feature, idx) =>
            <motion.div
              key={idx}
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: idx * 0.1
              }}
              className="bg-white rounded-[25px] p-8 shadow-soft border border-sand hover:border-gold/30 transition-colors">
              
                <div className="w-14 h-14 bg-royal/5 rounded-2xl flex items-center justify-center mb-6 text-royal">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-navy/60 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Wall of Love */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold mb-4 text-[#D4AF37]">
            Wall of Love
          </h2>
          <p className="text-[#D4AF37]">
            Hear from travelers who have explored Egypt with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) =>
          <motion.div
            key={review.id}
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: idx * 0.1
            }}
            className={`bg-white rounded-[25px] p-6 shadow-soft border border-sand flex flex-col ${idx % 2 !== 0 ? 'md:mt-8' : ''}`}>
            
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) =>
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
              )}
              </div>
              <p className="text-navy/80 text-sm italic mb-6 flex-1">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <img
                src={review.avatar}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover" />
              
                <div>
                  <h4 className="font-medium text-navy text-sm">
                    {review.name}
                  </h4>
                  <p className="text-xs text-navy/50">{review.location}</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>);

}