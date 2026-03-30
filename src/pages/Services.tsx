import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';

const services = [
  { 
    title: "Root Canal Treatment", 
    description: "Advanced pain-free root canal procedures using the latest technology to save your natural teeth.",
    icon: <Zap size={32} />
  },
  { 
    title: "Tooth Extraction", 
    description: "Safe and comfortable tooth removal for damaged or problematic teeth with minimal recovery time.",
    icon: <Shield size={32} />
  },
  { 
    title: "Teeth Cleaning & Whitening", 
    description: "Professional scaling and brightening to restore your smile's natural brilliance and health.",
    icon: <Heart size={32} />
  },
  { 
    title: "Wisdom Tooth Removal", 
    description: "Expert surgical care for wisdom teeth, ensuring a smooth and painless extraction process.",
    icon: <CheckCircle size={32} />
  },
  { 
    title: "Cosmetic Dentistry", 
    description: "Smile makeovers, veneers, and aesthetic enhancements to give you the confidence you deserve.",
    icon: <Zap size={32} />
  },
  { 
    title: "General Dental Care", 
    description: "Routine checkups, fillings, and preventive care to maintain your oral health for a lifetime.",
    icon: <Shield size={32} />
  }
];

export default function Services() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 text-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold text-primary tracking-tighter leading-none">
            Our <span className="text-accent">Services</span>
          </h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Comprehensive dental solutions tailored to your unique needs. We combine advanced technology with a gentle touch.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-light p-12 rounded-[40px] flex flex-col md:flex-row gap-10 group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all"
            >
              <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-bold text-primary tracking-tight">{service.title}</h3>
                <p className="text-lg text-gray-500 font-light leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-4">
                  <a href="tel:+919340293636" className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-accent pb-1 hover:text-accent transition-colors">
                    Book this service
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Appointment Form Section */}
      <AppointmentForm />
    </div>
  );
}
