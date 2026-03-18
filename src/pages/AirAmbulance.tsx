import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, HeartPulse, Stethoscope, Clock, PhoneCall } from 'lucide-react';

export default function AirAmbulance() {
  return (
    <div className="pt-24 pb-16 bg-white">
      {/* Header */}
      <section className="bg-red-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
            alt="Medical Equipment"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-4 uppercase tracking-wide"
          >
            Air <span className="text-white">Ambulance</span>
          </motion.h1>
          <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Rapid, reliable, and life-saving medical transport when every second counts.
          </p>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="bg-red-600 py-6 text-white text-center">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <ShieldAlert size={32} className="animate-pulse" />
          <span className="text-xl md:text-2xl font-bold uppercase tracking-wider">24/7 Emergency Hotline:</span>
          <a href="tel:+919876543210" className="text-2xl md:text-3xl font-bold hover:underline">+91 98765 43210</a>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Critical Care in the Air</h2>
              <div className="w-24 h-1 bg-red-600 mb-6"></div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Aero India Charters Ltd. provides state-of-the-art air ambulance services for domestic and international medical evacuations. Our aircraft are fully equipped flying ICUs, staffed by highly trained medical professionals dedicated to patient care and safety.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {[
                  { icon: HeartPulse, title: 'ICU Equipped', desc: 'Advanced life support systems, ventilators, and monitors.' },
                  { icon: Stethoscope, title: 'Medical Team', desc: 'Specialized doctors and paramedics on every flight.' },
                  { icon: Clock, title: 'Rapid Response', desc: 'Airborne within hours of confirmation.' },
                  { icon: PhoneCall, title: 'Bed-to-Bed', desc: 'Complete coordination from hospital to hospital.' },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="text-red-600 mt-1"><feature.icon size={24} /></div>
                    <div>
                      <h4 className="font-heading font-bold text-lg mb-1">{feature.title}</h4>
                      <p className="text-gray-500 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-sm overflow-hidden border-4 border-slate-100 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop"
                  alt="Medical Team"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-red-600 rounded-sm z-0 hidden md:block"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Our Medical Transport Solutions</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Domestic Evacuation', desc: 'Swift transfer of patients between cities within India, ensuring continuity of care.' },
              { title: 'International Repatriation', desc: 'Bringing loved ones home or transferring them to specialized facilities abroad.' },
              { title: 'Organ Transport', desc: 'Time-critical transport of organs for transplant surgeries with utmost priority.' },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-sm shadow-sm border border-slate-100 text-center"
              >
                <h3 className="font-heading font-bold text-xl mb-3 text-primary">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
