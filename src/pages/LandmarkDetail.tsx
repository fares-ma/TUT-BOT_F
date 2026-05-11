import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Star,
  Clock,
  Calendar,
  Sun,
  Cloud,
  Eye,
  ArrowLeft,
  CheckCircle2,
  X } from
'lucide-react';
import { landmarks, reviews } from '../data/mockData';
export function LandmarkDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show360, setShow360] = useState(false);
  const landmark = landmarks.find((l) => l.id === id) || landmarks[0];
  return (
    <div className="pb-20">
      {/* Hero Image Section */}
      <div className="relative h-[60vh] w-full">
        <img
          src={landmark.image}
          alt={landmark.name}
          className="w-full h-full object-cover" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-offwhite via-navy/20 to-navy/40" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 glass text-white p-3 rounded-full hover:bg-white/20 transition-colors z-10">
          
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[30px] p-8 shadow-soft border border-sand">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="bg-gold/10 text-gold px-3 py-1 rounded-lg text-sm font-medium">
                  {landmark.category}
                </span>
                <span className="bg-royal/10 text-royal px-3 py-1 rounded-lg text-sm font-medium">
                  {landmark.era} Era
                </span>
                <div className="flex items-center gap-1 text-navy font-medium ml-auto">
                  <Star className="w-5 h-5 fill-gold text-gold" />
                  {landmark.rating}{' '}
                  <span className="text-navy/50 text-sm font-normal">
                    ({landmark.reviews} reviews)
                  </span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-4">
                {landmark.name}
              </h1>
              <p className="flex items-center gap-2 text-navy/60 mb-8 text-lg">
                <MapPin className="w-5 h-5" /> {landmark.region}, Egypt
              </p>

              <h3 className="text-xl font-serif font-bold text-navy mb-3">
                About
              </h3>
              <p className="text-navy/70 leading-relaxed mb-8">
                {landmark.description}
                <br />
                <br />
                Experience the grandeur of ancient history. This site offers a
                profound glimpse into the architectural and cultural
                achievements of its era, preserved through millennia for modern
                explorers to witness.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-sand/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                  <Clock className="w-6 h-6 text-royal mb-2" />
                  <span className="text-xs text-navy/60 mb-1">
                    Opening Hours
                  </span>
                  <span className="text-sm font-medium text-navy">
                    08:00 - 17:00
                  </span>
                </div>
                <div className="bg-sand/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                  <Calendar className="w-6 h-6 text-royal mb-2" />
                  <span className="text-xs text-navy/60 mb-1">Best Time</span>
                  <span className="text-sm font-medium text-navy">
                    Oct - April
                  </span>
                </div>
                <div className="bg-sand/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-6 h-6 text-royal mb-2" />
                  <span className="text-xs text-navy/60 mb-1">
                    Accessibility
                  </span>
                  <span className="text-sm font-medium text-navy">Partial</span>
                </div>
                <div className="bg-sand/30 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                  <MapPin className="w-6 h-6 text-royal mb-2" />
                  <span className="text-xs text-navy/60 mb-1">
                    Guided Tours
                  </span>
                  <span className="text-sm font-medium text-navy">
                    Available
                  </span>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-[30px] p-8 shadow-soft border border-sand">
              <h3 className="text-2xl font-serif font-bold text-navy mb-6">
                Traveler Reviews
              </h3>
              <div className="space-y-6">
                {reviews.slice(0, 3).map((review) =>
                <div
                  key={review.id}
                  className="border-b border-sand pb-6 last:border-0 last:pb-0">
                  
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover" />
                      
                        <div>
                          <h4 className="font-medium text-navy text-sm">
                            {review.name}
                          </h4>
                          <p className="text-xs text-navy/50">
                            {review.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(review.rating)].map((_, i) =>
                      <Star
                        key={i}
                        className="w-3 h-3 fill-gold text-gold" />

                      )}
                      </div>
                    </div>
                    <p className="text-navy/70 text-sm">{review.text}</p>
                  </div>
                )}
              </div>
              <button className="w-full mt-6 py-3 border border-sand rounded-xl text-navy font-medium hover:bg-sand/30 transition-colors">
                View All Reviews
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <div className="bg-white rounded-[30px] p-6 shadow-soft border border-sand sticky top-28">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-navy/60 text-sm mb-1">Entry Ticket</p>
                  <p className="text-3xl font-serif font-bold text-navy">
                    {landmark.price === 0 ? 'Free' : `${landmark.price} EGP`}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShow360(true)}
                className="w-full mb-4 bg-royal/5 text-royal border border-royal/20 py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-royal/10 transition-colors">
                
                <Eye className="w-5 h-5" /> Virtual 360° Tour
              </button>

              <button
                onClick={() => navigate(`/book/${landmark.id}`)}
                className="w-full bg-gold text-white py-4 rounded-xl font-medium shadow-glow hover:bg-gold/90 transition-colors text-lg animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] hover:animate-none">
                
                Book Ticket Now
              </button>

              <p className="text-center text-xs text-navy/40 mt-4">
                Secure booking via TUTBOT. Free cancellation up to 24h before.
              </p>
            </div>

            {/* Weather Widget */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-[30px] p-6 shadow-soft border border-blue-200">
              <h4 className="font-serif font-bold text-navy mb-4 flex items-center gap-2">
                Current Weather in {landmark.region}
              </h4>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Sun className="w-10 h-10 text-yellow-500" />
                  <div>
                    <p className="text-3xl font-bold text-navy">28°C</p>
                    <p className="text-sm text-navy/60">Sunny & Clear</p>
                  </div>
                </div>
                <div className="text-right text-sm text-navy/60 space-y-1">
                  <p>Humidity: 30%</p>
                  <p>Wind: 12 km/h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 360 Modal Mock */}
      <AnimatePresence>
        {show360 &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 backdrop-blur-sm p-6">
          
            <motion.div
            initial={{
              scale: 0.9,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            exit={{
              scale: 0.9,
              opacity: 0
            }}
            className="bg-navy w-full max-w-5xl aspect-video rounded-[30px] relative overflow-hidden border border-white/20 shadow-2xl flex items-center justify-center">
            
              <img
              src={landmark.image}
              alt="360 view"
              className="w-full h-full object-cover opacity-50 scale-110 blur-sm" />
            
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <Eye className="w-16 h-16 mb-4 opacity-80" />
                <h2 className="text-3xl font-serif font-bold mb-2">
                  Interactive 360° View
                </h2>
                <p className="text-white/60">
                  Drag to explore (Interactive WebGL preview mocked)
                </p>
              </div>
              <button
              onClick={() => setShow360(false)}
              className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors text-white">
              
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}