import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-16 bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2070&auto=format&fit=crop"
            alt="Private Jet"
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
            About <span className="text-accent">Aero India</span>
          </motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Redefining luxury aviation with unparalleled safety, exclusivity, and personalized service.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6 uppercase tracking-wide">Our Legacy</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Founded on the principles of uncompromising safety and exceptional service, Aero India Charters Ltd. has established itself as a premier provider of private aviation solutions in India and beyond.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether it's a critical medical evacuation, a spiritual journey to the Himalayas, or a high-stakes corporate flight, our fleet of state-of-the-art aircraft and highly trained crew ensure a seamless experience from takeoff to touchdown.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-heading font-bold text-2xl text-primary mb-1">15+</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
                </div>
                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-heading font-bold text-2xl text-primary mb-1">10k+</h4>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Flights Completed</p>
                </div>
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
                  src="https://images.unsplash.com/photo-1559067515-bf7d799b6d4d?q=80&w=1000&auto=format&fit=crop"
                  alt="Aviation Team"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent rounded-sm z-0 hidden md:block"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Our Core Values</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Safety First', desc: 'Rigorous maintenance and strict adherence to international safety protocols.' },
              { icon: Award, title: 'Excellence', desc: 'Delivering premium, flawless experiences tailored to individual preferences.' },
              { icon: Users, title: 'Client Centric', desc: 'Your schedule, your comfort, and your privacy are our top priorities.' },
              { icon: Globe, title: 'Global Reach', desc: 'Connecting you to destinations worldwide with efficiency and discretion.' },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-sm shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-16 h-16 bg-primary/5 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-primary">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
