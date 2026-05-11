import React, { useState, Children, Fragment } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { landmarks, userData } from '../data/mockData';
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  Users,
  CreditCard,
  Smartphone,
  QrCode,
  Banknote,
  CheckCircle2,
  Download,
  ArrowRight,
  MapPin } from
'lucide-react';
export function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const landmark = landmarks.find((l) => l.id === id);
  const [step, setStep] = useState(1);
  const [date, setDate] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [personalDetails, setPersonalDetails] = useState({
    name: userData.name,
    email: userData.email,
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  if (!landmark) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif font-bold text-navy mb-4">
          Landmark not found
        </h2>
        <button
          onClick={() => navigate('/discover')}
          className="text-royal hover:underline">
          
          Return to Discover
        </button>
      </div>);

  }
  const ticketPrice = landmark.price;
  const subtotal = adults * ticketPrice + children * ticketPrice * 0.5;
  const serviceFee = ticketPrice === 0 ? 0 : 50;
  const total = ticketPrice === 0 ? 0 : subtotal + serviceFee;
  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };
  const handleBack = () => {
    if (step > 1) setStep(step - 1);else
    navigate(-1);
  };
  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 pb-24">
      {step < 4 &&
      <button
        onClick={handleBack}
        className="flex items-center gap-2 text-navy/60 hover:text-navy transition-colors mb-8 font-medium">
        
          <ChevronLeft className="w-5 h-5" /> Back
        </button>
      }

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Form Area */}
        <div className="lg:col-span-2">
          {step < 4 &&
          <div className="mb-10">
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
                {step === 1 && 'Select Tickets'}
                {step === 2 && 'Personal Details'}
                {step === 3 && 'Payment Method'}
              </h1>

              {/* Progress Steps */}
              <div className="flex items-center gap-2 mt-6">
                {[1, 2, 3].map((s) =>
              <Fragment key={s}>
                    <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-gold text-white shadow-glow' : 'bg-sand/50 text-navy/40'}`}>
                  
                      {s}
                    </div>
                    {s < 3 &&
                <div
                  className={`h-1 w-12 rounded-full transition-colors ${step > s ? 'bg-gold' : 'bg-sand/50'}`} />

                }
                  </Fragment>
              )}
              </div>
            </div>
          }

          <AnimatePresence mode="wait">
            {step === 1 &&
            <motion.div
              key="step1"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-8">
              
                <div className="bg-white rounded-[25px] p-8 shadow-soft border border-sand">
                  <h3 className="text-xl font-serif font-bold text-navy mb-6 flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-royal" /> Select Date
                  </h3>
                  <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full max-w-md bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy"
                  min={new Date().toISOString().split('T')[0]} />
                
                </div>

                <div className="bg-white rounded-[25px] p-8 shadow-soft border border-sand">
                  <h3 className="text-xl font-serif font-bold text-navy mb-6 flex items-center gap-2">
                    <Users className="w-5 h-5 text-royal" /> Number of Tickets
                  </h3>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-navy">Adults</p>
                        <p className="text-sm text-navy/60">
                          {ticketPrice === 0 ? 'Free' : `${ticketPrice} EGP`}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 bg-sand/20 rounded-xl p-1 border border-sand">
                        <button
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy font-bold hover:bg-sand/50 transition-colors">
                        
                          -
                        </button>
                        <span className="w-4 text-center font-bold text-navy">
                          {adults}
                        </span>
                        <button
                        onClick={() => setAdults(adults + 1)}
                        className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy font-bold hover:bg-sand/50 transition-colors">
                        
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-navy">
                          Children (Under 12)
                        </p>
                        <p className="text-sm text-navy/60">
                          {ticketPrice === 0 ?
                        'Free' :
                        `${ticketPrice * 0.5} EGP`}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 bg-sand/20 rounded-xl p-1 border border-sand">
                        <button
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy font-bold hover:bg-sand/50 transition-colors">
                        
                          -
                        </button>
                        <span className="w-4 text-center font-bold text-navy">
                          {children}
                        </span>
                        <button
                        onClick={() => setChildren(children + 1)}
                        className="w-10 h-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy font-bold hover:bg-sand/50 transition-colors">
                        
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                onClick={handleNext}
                disabled={!date}
                className="w-full bg-gold text-white py-4 rounded-xl font-medium shadow-glow hover:bg-gold/90 transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                
                  Continue to Details <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            }

            {step === 2 &&
            <motion.div
              key="step2"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-8">
              
                <div className="bg-white rounded-[25px] p-8 shadow-soft border border-sand space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Full Name
                    </label>
                    <input
                    type="text"
                    value={personalDetails.name}
                    onChange={(e) =>
                    setPersonalDetails({
                      ...personalDetails,
                      name: e.target.value
                    })
                    }
                    className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                  
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Email Address
                    </label>
                    <input
                    type="email"
                    value={personalDetails.email}
                    onChange={(e) =>
                    setPersonalDetails({
                      ...personalDetails,
                      email: e.target.value
                    })
                    }
                    className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                  
                    <p className="text-xs text-navy/50 mt-2">
                      Your tickets will be sent to this email.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Phone Number
                    </label>
                    <input
                    type="tel"
                    value={personalDetails.phone}
                    onChange={(e) =>
                    setPersonalDetails({
                      ...personalDetails,
                      phone: e.target.value
                    })
                    }
                    placeholder="+20 123 456 7890"
                    className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                  
                  </div>
                </div>

                <button
                onClick={handleNext}
                disabled={
                !personalDetails.name ||
                !personalDetails.email ||
                !personalDetails.phone
                }
                className="w-full bg-gold text-white py-4 rounded-xl font-medium shadow-glow hover:bg-gold/90 transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                
                  Continue to Payment <ArrowRight className="w-5 h-5" />
                </button>
              </motion.div>
            }

            {step === 3 &&
            <motion.div
              key="step3"
              initial={{
                opacity: 0,
                x: 20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: -20
              }}
              className="space-y-8">
              
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                {
                  id: 'card',
                  icon: CreditCard,
                  label: 'Credit / Debit Card'
                },
                {
                  id: 'vodafone',
                  icon: Smartphone,
                  label: 'Vodafone Cash'
                },
                {
                  id: 'instapay',
                  icon: QrCode,
                  label: 'InstaPay'
                },
                {
                  id: 'cash',
                  icon: Banknote,
                  label: 'Cash on Arrival'
                }].
                map((method) =>
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-6 rounded-[20px] border-2 flex flex-col items-center justify-center gap-3 transition-all ${paymentMethod === method.id ? 'border-gold bg-gold/5 shadow-md' : 'border-sand bg-white hover:border-gold/30'}`}>
                  
                      <method.icon
                    className={`w-8 h-8 ${paymentMethod === method.id ? 'text-gold' : 'text-navy/40'}`} />
                  
                      <span
                    className={`font-medium ${paymentMethod === method.id ? 'text-navy' : 'text-navy/60'}`}>
                    
                        {method.label}
                      </span>
                    </button>
                )}
                </div>

                <div className="bg-white rounded-[25px] p-8 shadow-soft border border-sand">
                  {paymentMethod === 'card' &&
                <div className="space-y-4">
                      <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/40" />
                        <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full bg-sand/20 border border-sand rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                    
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                    
                        <input
                      type="text"
                      placeholder="CVC"
                      className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                    
                      </div>
                      <input
                    type="text"
                    placeholder="Cardholder Name"
                    className="w-full bg-sand/20 border border-sand rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                  
                    </div>
                }
                  {paymentMethod === 'vodafone' &&
                <div className="space-y-4">
                      <p className="text-sm text-navy/70 mb-4">
                        Enter your Vodafone Cash wallet number. You will receive
                        a prompt on your phone to confirm the payment.
                      </p>
                      <div className="relative">
                        <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy/40" />
                        <input
                      type="tel"
                      placeholder="010 XXXX XXXX"
                      className="w-full bg-sand/20 border border-sand rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold/50 text-navy" />
                    
                      </div>
                    </div>
                }
                  {paymentMethod === 'instapay' &&
                <div className="flex flex-col items-center justify-center py-6 text-center">
                      <div className="w-48 h-48 bg-sand/30 rounded-2xl border-2 border-dashed border-sand flex items-center justify-center mb-4">
                        <QrCode className="w-16 h-16 text-navy/20" />
                      </div>
                      <p className="text-sm text-navy/70">
                        Scan the QR code with your InstaPay app or enter our
                        VPA: <strong>tutbot@instapay</strong>
                      </p>
                    </div>
                }
                  {paymentMethod === 'cash' &&
                <div className="text-center py-6">
                      <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Banknote className="w-8 h-8 text-gold" />
                      </div>
                      <p className="text-navy font-medium mb-2">
                        Pay when you arrive
                      </p>
                      <p className="text-sm text-navy/60 max-w-sm mx-auto">
                        Your tickets will be reserved. Please present your
                        booking confirmation at the ticket counter to pay and
                        collect your physical tickets.
                      </p>
                    </div>
                }
                </div>

                <button
                onClick={handleCheckout}
                disabled={isProcessing}
                className="w-full bg-gold text-white py-4 rounded-xl font-medium shadow-glow hover:bg-gold/90 transition-colors text-lg disabled:opacity-70 flex items-center justify-center gap-2">
                
                  {isProcessing ?
                <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </> :

                `Pay ${total} EGP`
                }
                </button>
              </motion.div>
            }

            {step === 4 &&
            <motion.div
              key="step4"
              initial={{
                opacity: 0,
                scale: 0.95
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              className="bg-white rounded-[30px] p-10 shadow-soft border border-sand text-center">
              
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-navy mb-2">
                  Booking Confirmed!
                </h2>
                <p className="text-navy/60 mb-8">
                  Your tickets for {landmark.name} have been successfully
                  booked. A confirmation email has been sent to{' '}
                  {personalDetails.email}.
                </p>

                <div className="bg-sand/20 rounded-2xl p-6 max-w-md mx-auto mb-8 border border-sand">
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-navy/60">Booking Reference</span>
                    <span className="font-bold text-navy">
                      #TB-{Math.floor(Math.random() * 1000000)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-navy/60">Date</span>
                    <span className="font-bold text-navy">{date}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-6">
                    <span className="text-navy/60">Tickets</span>
                    <span className="font-bold text-navy">
                      {adults} Adult{adults > 1 ? 's' : ''}
                      {children > 0 ?
                    `, ${children} Child${children > 1 ? 'ren' : ''}` :
                    ''}
                    </span>
                  </div>

                  <div className="w-40 h-40 bg-white mx-auto rounded-xl p-2 shadow-sm border border-sand flex items-center justify-center mb-4">
                    <QrCode className="w-32 h-32 text-navy" />
                  </div>
                  <p className="text-xs text-navy/50">
                    Show this QR code at the entrance
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="flex items-center justify-center gap-2 px-6 py-3 bg-royal/5 text-royal font-medium rounded-xl hover:bg-royal/10 transition-colors">
                    <Download className="w-5 h-5" /> Download PDF Ticket
                  </button>
                  <Link
                  to="/profile"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gold text-white font-medium rounded-xl hover:bg-gold/90 shadow-glow transition-colors">
                  
                    View in Profile
                  </Link>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>

        {/* Sticky Order Summary */}
        {step < 4 &&
        <div className="lg:col-span-1">
            <div className="bg-white rounded-[30px] p-6 shadow-soft border border-sand sticky top-28">
              <h3 className="text-xl font-serif font-bold text-navy mb-6">
                Order Summary
              </h3>

              <div className="flex gap-4 mb-6 pb-6 border-b border-sand">
                <img
                src={landmark.image}
                alt={landmark.name}
                className="w-20 h-20 rounded-xl object-cover" />
              
                <div>
                  <h4 className="font-bold text-navy line-clamp-1">
                    {landmark.name}
                  </h4>
                  <p className="text-xs text-navy/60 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" /> {landmark.region}
                  </p>
                  {date &&
                <p className="text-xs font-medium text-royal mt-2">
                      {date}
                    </p>
                }
                </div>
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-sand">
                <div className="flex justify-between text-sm">
                  <span className="text-navy/70">{adults}x Adult Ticket</span>
                  <span className="font-medium text-navy">
                    {adults * ticketPrice} EGP
                  </span>
                </div>
                {children > 0 &&
              <div className="flex justify-between text-sm">
                    <span className="text-navy/70">
                      {children}x Child Ticket
                    </span>
                    <span className="font-medium text-navy">
                      {children * ticketPrice * 0.5} EGP
                    </span>
                  </div>
              }
                <div className="flex justify-between text-sm">
                  <span className="text-navy/70">Service Fee</span>
                  <span className="font-medium text-navy">
                    {serviceFee} EGP
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-2">
                <span className="text-navy font-bold">Grand Total</span>
                <span className="text-2xl font-serif font-bold text-gold">
                  {total} EGP
                </span>
              </div>
              <p className="text-xs text-navy/40 text-right">
                Including all taxes and fees
              </p>
            </div>
          </div>
        }
      </div>
    </div>);

}