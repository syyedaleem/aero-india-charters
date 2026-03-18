import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Gauge, Maximize, ArrowRight } from 'lucide-react';

export default function Fleet() {
  const fleetData = [
    {
      name: 'Gulfstream G650ER',
      type: 'Ultra Long Range Jet',
      image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=1000&auto=format&fit=crop',
      pax: '14-19',
      speed: 'Mach 0.925',
      range: '7,500 nm',
      desc: 'The pinnacle of private aviation, offering unparalleled range, speed, and cabin comfort for intercontinental travel.'
    },
    {
      name: 'Bombardier Challenger 350',
      type: 'Super Midsize Jet',
      image: 'https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=1000&auto=format&fit=crop',
      pax: '8-10',
      speed: 'Mach 0.83',
      range: '3,200 nm',
      desc: 'A class-leading super midsize jet, perfect for cross-country flights with a spacious, quiet cabin.'
    },
    {
      name: 'Embraer Phenom 300E',
      type: 'Light Jet',
      image: 'https://images.unsplash.com/photo-1559067515-bf7d799b6d4d?q=80&w=1000&auto=format&fit=crop',
      pax: '6-8',
      speed: 'Mach 0.80',
      range: '2,010 nm',
      desc: 'The most popular light jet in the world, combining performance, comfort, and efficiency for regional travel.'
    },
    {
      name: 'AgustaWestland AW139',
      type: 'Twin-Engine Helicopter',
      image: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=1000&auto=format&fit=crop',
      pax: '12-15',
      speed: '165 knots',
      range: '573 nm',
      desc: 'A versatile, high-performance helicopter ideal for VIP transport, offshore operations, and emergency medical services.'
    },
    {
      name: 'Bell 429 GlobalRanger',
      type: 'Light Twin Helicopter',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop',
      pax: '6-7',
      speed: '150 knots',
      range: '411 nm',
      desc: 'Exceptional speed and a spacious cabin make this the preferred choice for corporate transport and air ambulance missions.'
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-white">
      {/* Header */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2070&auto=format&fit=crop"
            alt="Private Jet Fleet"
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
            Our <span className="text-accent">Fleet</span>
          </motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Discover our curated selection of world-class aircraft, meticulously maintained for your safety and comfort.
          </p>
        </div>
      </section>

      {/* Fleet Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {fleetData.map((aircraft, index) => (
              <motion.div
                key={aircraft.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-slate-50 rounded-sm overflow-hidden border border-slate-100 group hover:shadow-xl transition-all"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={aircraft.image}
                    alt={aircraft.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-accent px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-sm">
                    {aircraft.type}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="font-heading text-2xl font-bold text-primary mb-4">{aircraft.name}</h3>
                  <p className="text-gray-600 mb-8 text-sm leading-relaxed">{aircraft.desc}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-8 border-t border-b border-gray-200 py-6">
                    <div className="text-center">
                      <Users size={20} className="mx-auto text-accent mb-2" />
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Passengers</p>
                      <p className="font-bold text-primary">{aircraft.pax}</p>
                    </div>
                    <div className="text-center border-l border-r border-gray-200">
                      <Gauge size={20} className="mx-auto text-accent mb-2" />
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Cruise Speed</p>
                      <p className="font-bold text-primary">{aircraft.speed}</p>
                    </div>
                    <div className="text-center">
                      <Maximize size={20} className="mx-auto text-accent mb-2" />
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Max Range</p>
                      <p className="font-bold text-primary">{aircraft.range}</p>
                    </div>
                  </div>
                  
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors uppercase tracking-wider text-sm"
                  >
                    Request this Aircraft <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
