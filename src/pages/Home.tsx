import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, Star, ArrowRight, Shield, Heart, Zap } from 'lucide-react';
import AppointmentForm from '../components/AppointmentForm';

const services = [
  { title: "Root Canal Treatment", description: "Advanced pain-free root canal procedures." },
  { title: "Tooth Extraction", description: "Safe and comfortable tooth removal." },
  { title: "Teeth Cleaning & Whitening", description: "Professional scaling and brightening." },
  { title: "Wisdom Tooth Removal", description: "Expert surgical care for wisdom teeth." },
  { title: "Cosmetic Dentistry", description: "Smile makeovers and aesthetic enhancements." },
  { title: "General Dental Care", description: "Routine checkups and preventive care." }
];

const reviews = [
  { name: "Shreyash Bansal", text: "I was travelling when I suddenly started having severe tooth pain and needed an urgent root canal. I’m really thankful for the quick response and proper care during my emergency." },
  { name: "Vidhi Nevatia", text: "Very professional and polite. The clinic is very hygienic and well maintained. My previous dentist ruined my root canal and she fixed it with precision." },
  { name: "Ashwini Pateriya", text: "I had severe pain because of my wisdom tooth. She explained everything calmly and clearly. The extraction went much smoother than I expected." }
];

export default function Home() {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
              <Shield size={14} />
              Trusted Dental Care in Indore
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-primary leading-[1.05] tracking-tighter">
              Modern Dental <br />
              <span className="text-accent">Care You Can Trust</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg leading-relaxed font-light">
              Advanced treatments with comfort, hygiene, and precision. Experience the next level of dentistry with Dr. Shrashti Mittal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/contact" className="bg-primary text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-primary/10">
                Book Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:+919340293636" className="border-2 border-primary/10 text-primary px-10 py-5 rounded-2xl text-lg font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                <Phone size={20} />
                Call Now
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="aspect-[4/5] bg-gray-100 rounded-[40px] overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Modern Dental Clinic" 
                className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-lg">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Star fill="currentColor" size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-primary">4.9/5 Rating</div>
                    <div className="text-xs text-gray-500">Based on 200+ Google Reviews</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
              Meet Dr. Shrashti Mittal <br />
              <span className="text-gray-400 font-light italic">MDS Qualified Specialist</span>
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed font-light">
              At House of Dentist, we believe in a patient-focused approach. Dr. Shrashti Mittal brings advanced academic knowledge and clinical precision to every procedure, ensuring your comfort and long-term oral health.
            </p>
            <ul className="space-y-4">
              {[
                "MDS Qualified Specialist",
                "Professional & Patient-Focused",
                "Emergency Care Availability",
                "Hygienic & Well-Maintained Clinic"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-primary font-medium">
                  <CheckCircle size={20} className="text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/about" className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-accent pb-1 hover:text-accent transition-colors">
              Learn more about our philosophy
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-lg">
              <img src="https://picsum.photos/seed/clinic1/400/400" alt="Clinic" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-lg mt-12">
              <img src="https://picsum.photos/seed/clinic2/400/400" alt="Clinic" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-bg-light py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-bold text-primary tracking-tight">Our Services</h2>
              <p className="text-xl text-gray-500 font-light max-w-xl">Comprehensive dental solutions tailored to your unique needs.</p>
            </div>
            <Link to="/services" className="bg-white text-primary px-8 py-4 rounded-2xl font-bold border border-primary/10 hover:bg-primary hover:text-white transition-all">
              View All Services
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-[32px] shadow-sm border border-primary/5 group"
              >
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Zap size={24} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-[60px] p-12 md:p-24 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Why Choose <br />House of Dentist?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { icon: <Shield />, title: "Modern Equipment", desc: "Latest dental technology for precision." },
                  { icon: <Heart />, title: "Hygienic Environment", desc: "Strict sterilization protocols." },
                  { icon: <CheckCircle />, title: "Transparent Treatment", desc: "No hidden costs or procedures." },
                  { icon: <Zap />, title: "Comfortable Procedures", desc: "Focus on pain-free experience." }
                ].map((item, i) => (
                  <div key={i} className="space-y-4">
                    <div className="text-accent">{item.icon}</div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-square bg-white/5 rounded-[40px] border border-white/10 flex items-center justify-center p-12">
                <div className="text-center space-y-4">
                  <div className="text-8xl font-black text-accent">100%</div>
                  <div className="text-xl font-medium tracking-widest uppercase">Patient Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative circle */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold text-primary tracking-tight">What Our Patients Say</h2>
          <p className="text-xl text-gray-500 font-light">Real feedback from our community.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-bg-light p-10 rounded-[32px] space-y-6">
              <div className="flex text-accent gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg text-primary italic font-light leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xs">
                  {review.name.charAt(0)}
                </div>
                <span className="font-bold text-primary">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment Form Section */}
      <AppointmentForm />
    </div>
  );
}
