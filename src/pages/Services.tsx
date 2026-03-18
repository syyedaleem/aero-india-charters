import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plane, Briefcase, Heart, Percent, Map, Camera, Vote, Mountain, ArrowRight, Users } from 'lucide-react';

export default function Services() {
  return (
    <div className="pt-24 pb-16 bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop"
            alt="Helicopter"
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
            Our <span className="text-accent">Services</span>
          </motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Comprehensive aviation solutions designed for the discerning traveler.
          </p>
        </div>
      </section>

      {/* Private Jet Charters */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Private Jet Charters</h2>
              <div className="w-24 h-1 bg-accent"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Corporate Travel', icon: Briefcase, desc: 'Maximize productivity with flexible, direct flights to business hubs.' },
              { title: 'Group Charter', icon: Users, desc: 'Seamless travel for sports teams, bands, or large corporate groups.' },
              { title: 'Wedding Charter', icon: Heart, desc: 'Arrive in style on your special day with our luxury jets.' },
              { title: 'Empty Leg Flights', icon: Percent, desc: 'Experience private aviation at a fraction of the cost.' },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-slate-50 p-8 rounded-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-primary">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Helicopter Charters */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Helicopter Charters</h2>
              <div className="w-24 h-1 bg-accent"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'VIP Transport', icon: Plane, desc: 'Point-to-point transfers bypassing traffic for ultimate convenience.' },
              { title: 'Aerial Survey', icon: Map, desc: 'Specialized flights for real estate, infrastructure, and mapping.' },
              { title: 'Election Flying', icon: Vote, desc: 'Rapid mobility for political campaigns across remote regions.' },
              { title: 'Wedding Entry', icon: Camera, desc: 'Make a grand entrance with our specialized wedding helicopter services.' },
              { title: 'Heli-Skiing', icon: Mountain, desc: 'Access untouched powder in the Himalayas with our expert pilots.' },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-primary transition-colors">
                  <service.icon size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-primary">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-wide">Ready to Book Your Flight?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Our team is available 24/7 to assist you with your travel requirements.
          </p>
          <Link
            to="/book"
            className="inline-block bg-accent hover:bg-white text-primary px-10 py-4 rounded-sm font-bold transition-colors uppercase tracking-wider text-lg shadow-xl"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}


