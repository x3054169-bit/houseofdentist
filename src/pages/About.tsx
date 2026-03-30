import React from 'react';
import { motion } from 'motion/react';
import { Shield, Heart, Zap, CheckCircle, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h1 className="text-6xl md:text-8xl font-extrabold text-primary tracking-tighter leading-[1.05]">
              Meet Dr. Shrashti <br />
              <span className="text-accent">Mittal (MDS)</span>
            </h1>
            <p className="text-xl text-gray-500 font-light leading-relaxed max-w-lg">
              A specialist in advanced dental care, Dr. Shrashti Mittal combines academic excellence with a compassionate approach to patient treatment.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-bg-light px-6 py-3 rounded-full text-primary font-bold text-sm flex items-center gap-2">
                <Award size={18} className="text-accent" />
                MDS Qualified
              </div>
              <div className="bg-bg-light px-6 py-3 rounded-full text-primary font-bold text-sm flex items-center gap-2">
                <Users size={18} className="text-accent" />
                Patient-Focused
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="aspect-[4/5] bg-gray-100 rounded-[40px] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://picsum.photos/seed/doctor/800/1000" 
              alt="Dr. Shrashti Mittal" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Clinic Philosophy */}
      <section className="bg-primary text-white py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div className="w-16 h-16 bg-accent/20 rounded-3xl flex items-center justify-center text-accent">
              <Heart size={32} />
            </div>
            <h3 className="text-3xl font-bold">Patient Comfort</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              We prioritize a stress-free environment. From the moment you walk in, our focus is on making your dental visit as comfortable as possible.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 bg-accent/20 rounded-3xl flex items-center justify-center text-accent">
              <Shield size={32} />
            </div>
            <h3 className="text-3xl font-bold">Transparency</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              Clear communication is our hallmark. We explain every procedure, cost, and expected outcome before we begin any treatment.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 bg-accent/20 rounded-3xl flex items-center justify-center text-accent">
              <Zap size={32} />
            </div>
            <h3 className="text-3xl font-bold">Precision Treatment</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              Using modern equipment and evidence-based techniques, we ensure that every treatment is performed with the highest level of precision.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-bg-light rounded-[60px] p-12 md:p-24 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-6 max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">An Inclusive & <br />Safe Space for All</h2>
            <p className="text-lg text-gray-500 font-light leading-relaxed">
              House of Dentist is proud to be a women-owned clinic that welcomes everyone. We are committed to providing a safe, respectful, and inclusive environment for all our patients.
            </p>
            <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                  <CheckCircle size={24} />
                </div>
                <span className="font-bold text-primary">Women-Owned</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                  <CheckCircle size={24} />
                </div>
                <span className="font-bold text-primary">LGBTQ+ Friendly</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-32 h-32 bg-white rounded-3xl shadow-sm flex items-center justify-center p-6 grayscale">
              <img src="https://picsum.photos/seed/trust1/100/100" alt="Trust" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="w-32 h-32 bg-white rounded-3xl shadow-sm flex items-center justify-center p-6 grayscale mt-8">
              <img src="https://picsum.photos/seed/trust2/100/100" alt="Trust" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
