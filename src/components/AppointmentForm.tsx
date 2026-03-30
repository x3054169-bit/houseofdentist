import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Phone, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function AppointmentForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto bg-accent rounded-[40px] p-12 md:p-20 text-center space-y-8">
          <div className="w-20 h-20 bg-primary text-accent rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-primary tracking-tighter leading-none">
            Appointment <br />Requested!
          </h2>
          <p className="text-xl text-primary/70 font-medium max-w-lg mx-auto leading-relaxed">
            Thank you for choosing House of Dentist. Our team will contact you shortly to confirm your preferred slot.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all"
          >
            Book Another Appointment
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-20" id="book-appointment">
      <div className="max-w-7xl mx-auto bg-primary rounded-[60px] overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side: Content */}
          <div className="p-12 md:p-20 space-y-10 text-white relative z-10">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-7xl font-extrabold tracking-tighter leading-none">
                Book Your <br /><span className="text-accent">Appointment</span>
              </h2>
              <p className="text-xl text-gray-400 font-light max-w-md leading-relaxed">
                Take the first step towards a healthier, brighter smile. Fill out the form and we'll get back to you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/10">
                  <Calendar size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Flexible Slots</h4>
                  <p className="text-sm text-gray-500">Choose a time that works for you.</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/10">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Expert Consultation</h4>
                  <p className="text-sm text-gray-500">Directly with Dr. Shrashti Mittal.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-white p-12 md:p-20">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <User size={14} /> Full Name
                  </label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-bg-light border-none rounded-2xl px-6 py-4 text-primary focus:ring-2 focus:ring-accent transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                    <Phone size={14} /> Phone Number
                  </label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91 00000 00000"
                    className="w-full bg-bg-light border-none rounded-2xl px-6 py-4 text-primary focus:ring-2 focus:ring-accent transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <Calendar size={14} /> Preferred Date
                </label>
                <input 
                  required
                  type="date" 
                  className="w-full bg-bg-light border-none rounded-2xl px-6 py-4 text-primary focus:ring-2 focus:ring-accent transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                  <MessageSquare size={14} /> Message (Optional)
                </label>
                <textarea 
                  placeholder="Tell us about your concern..."
                  rows={4}
                  className="w-full bg-bg-light border-none rounded-2xl px-6 py-4 text-primary focus:ring-2 focus:ring-accent transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/10"
              >
                <Send size={20} />
                Request Appointment
              </button>
            </form>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>
    </section>
  );
}
