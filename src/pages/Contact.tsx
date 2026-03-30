import React from 'react';
import { motion } from 'motion/react';
import { Phone, MapPin, Clock, ArrowRight, Navigation, Mail } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';

export default function Contact() {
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
            Get in <span className="text-accent">Touch</span>
          </h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            We are here to help you with your dental needs. Reach out to us for appointments or emergency care.
          </p>
        </motion.div>
      </section>

      {/* Contact Info & Map */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Visit Our Clinic</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6 p-8 bg-bg-light rounded-[32px] group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-2">Address</h4>
                    <p className="text-gray-500 leading-relaxed font-light">
                      19/1, N Raj Mohalla, opposite Bafna hospital, Indore, Madhya Pradesh, India
                    </p>
                    <a 
                      href="https://www.google.com/maps/dir/?api=1&destination=19/1,+N+Raj+Mohalla,+opposite+Bafna+hospital,+Indore" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent font-bold mt-4 hover:text-primary transition-colors"
                    >
                      Get Directions
                      <Navigation size={16} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-8 bg-bg-light rounded-[32px] group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-2">Phone</h4>
                    <p className="text-gray-500 leading-relaxed font-light">
                      +91 93402 93636
                    </p>
                    <a 
                      href="tel:+919340293636" 
                      className="inline-flex items-center gap-2 text-accent font-bold mt-4 hover:text-primary transition-colors"
                    >
                      Call Now
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-8 bg-bg-light rounded-[32px] group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Clock size={24} />
                  </div>
                  <div className="w-full">
                    <h4 className="text-xl font-bold text-primary mb-4">Timing</h4>
                    <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-500 font-light">
                      <span className="font-medium text-primary">Mon - Thu</span>
                      <span>10:00 am – 9:00 pm</span>
                      
                      <span className="font-medium text-primary">Friday</span>
                      <span>9:00 am – 9:00 pm</span>
                      
                      <span className="font-medium text-primary">Saturday</span>
                      <span>10:00 am – 9:00 pm</span>
                      
                      <span className="font-medium text-primary">Sunday</span>
                      <span>9:00 am – 12:30 pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[600px] bg-gray-100 rounded-[40px] overflow-hidden shadow-2xl relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2921.086946745127!2d75.83862584401635!3d22.71564228863191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdafb3e77063%3A0x95bfb6f0d672486!2sHouse%20of%20Dentist%20-%20Dr.%20Shrashti%20Mittal%20(MDS)!5e0!3m2!1sen!2sin!4v1774851410833!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="House of Dentist Location"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <AppointmentForm />
    </div>
  );
}
