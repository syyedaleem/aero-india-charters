import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Pilgrimage() {
  return (
    <div className="pt-24 pb-16 bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=2070&auto=format&fit=crop"
            alt="Kedarnath Temple"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-4 uppercase tracking-wide"
          >
            Spiritual <span className="text-accent">Journeys</span>
          </motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Experience the divine Chardham and Do Dham Yatras with the comfort and safety of our premium helicopter services.
          </p>
        </div>
      </section>

      {/* Chardham Yatra */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Chardham Yatra by Helicopter</h2>
              <div className="w-24 h-1 bg-accent mb-6"></div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Embark on a soul-stirring 5 Nights / 6 Days journey to the sacred shrines of Yamunotri, Gangotri, Kedarnath, and Badrinath. Our all-inclusive package ensures a seamless and luxurious pilgrimage, allowing you to focus entirely on your devotion.
              </p>
              
              <h4 className="font-heading font-bold text-lg text-primary mb-4 uppercase tracking-wide">Package Inclusions:</h4>
              <ul className="space-y-3 mb-8">
                {[
                  'Helicopter transfers from Dehradun',
                  'VIP Darshan at all four shrines',
                  'Premium accommodation for 5 nights',
                  'All meals (Breakfast, Lunch, Dinner)',
                  'Local transport (Palki/Pony at Yamunotri)',
                  'Dedicated ground handling team'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to="/book"
                className="inline-block bg-accent hover:bg-accent-hover text-primary px-8 py-3 rounded-sm font-semibold transition-colors uppercase tracking-wider text-sm"
              >
                Inquire Now
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-sm overflow-hidden border-4 border-slate-100 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop"
                  alt="Chardham Yatra"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent rounded-sm z-0 hidden md:block"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Do Dham Yatra */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Do Dham Yatra by Helicopter</h2>
              <div className="w-24 h-1 bg-accent mb-6"></div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                For those with limited time, our Do Dham Yatra offers a swift and comfortable Same Day or 1 Night journey to the revered shrines of Kedarnath and Badrinath. Experience the divine presence without the physical strain of long treks.
              </p>
              
              <h4 className="font-heading font-bold text-lg text-primary mb-4 uppercase tracking-wide">Package Highlights:</h4>
              <ul className="space-y-3 mb-8">
                {[
                  'Same day return or 1-night stay options',
                  'Helicopter flights from Dehradun',
                  'VIP Darshan at Kedarnath and Badrinath',
                  'Complimentary meals during the trip',
                  'Ground assistance at all helipads'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-accent shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to="/book"
                className="inline-block bg-accent hover:bg-accent-hover text-primary px-8 py-3 rounded-sm font-semibold transition-colors uppercase tracking-wider text-sm"
              >
                Inquire Now
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-sm overflow-hidden border-4 border-slate-100 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1623141626243-70327f311c42?q=80&w=1000&auto=format&fit=crop"
                  alt="Do Dham Yatra"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent rounded-sm z-0 hidden md:block"></div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
