import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plane, ShieldCheck, Clock, Users, Star, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2070&auto=format&fit=crop"
            alt="Private Jet"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight uppercase">
              Fly Beyond <span className="text-accent">Luxury</span>
            </h1>
            <p className="text-lg md:text-2xl font-light mb-10 max-w-3xl mx-auto text-white/90">
              Private Aviation Tailored to Your Needs. Experience the pinnacle of safety, exclusivity, and comfort.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/book"
                className="bg-accent hover:bg-accent-hover text-primary px-8 py-4 rounded-sm font-semibold transition-colors uppercase tracking-wider w-full sm:w-auto text-center"
              >
                Book Now
              </Link>
              <Link
                to="/services"
                className="bg-transparent border border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-sm font-semibold transition-colors uppercase tracking-wider w-full sm:w-auto text-center"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Our Premium Services</h2>
            <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From business travel to emergency medical transport, we offer a comprehensive suite of aviation solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Private Jet Charter', icon: Plane, desc: 'Bespoke corporate and leisure travel with unmatched privacy.', link: '/services' },
              { title: 'Helicopter Charter', icon: Plane, desc: 'Swift transfers, aerial surveys, and VIP transport.', link: '/services' },
              { title: 'Air Ambulance', icon: ShieldCheck, desc: 'ICU-equipped flights for critical medical emergencies.', link: '/air-ambulance' },
              { title: 'Pilgrimage Tours', icon: Star, desc: 'Exclusive Chardham and Do Dham Yatra packages.', link: '/pilgrimage' },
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
                <Link to={service.link} className="text-accent font-semibold flex items-center gap-2 text-sm uppercase tracking-wider group-hover:text-primary transition-colors">
                  Learn More <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white relative">
        <div className="absolute inset-0 opacity-10">
          <img
             src="https://images.unsplash.com/photo-1559067515-bf7d799b6d4d?q=80&w=2070&auto=format&fit=crop"
             alt="Background pattern"
             className="w-full h-full object-cover"
             referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 uppercase tracking-wide">Why Choose Aero India</h2>
              <div className="w-24 h-1 bg-accent mb-8"></div>
              <p className="text-white/80 mb-10 text-lg leading-relaxed">
                We don't just fly; we curate experiences. Our commitment to safety, luxury, and punctuality makes us the preferred choice for India's elite.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: 'Safety First', icon: ShieldCheck, desc: 'Stringent safety protocols and certified aircraft.' },
                  { title: '24/7 Availability', icon: Clock, desc: 'Ready to fly whenever and wherever you need.' },
                  { title: 'Experienced Crew', icon: Users, desc: 'Highly trained pilots and attentive cabin staff.' },
                  { title: 'Confidentiality', icon: CheckCircle2, desc: 'Absolute privacy and secure travel arrangements.' },
                ].map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="text-accent mt-1"><feature.icon size={24} /></div>
                    <div>
                      <h4 className="font-heading font-bold text-lg mb-1">{feature.title}</h4>
                      <p className="text-white/60 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-sm overflow-hidden border-4 border-accent/20 relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=1000&auto=format&fit=crop"
                  alt="Luxury Interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-accent rounded-sm z-0 hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pilgrimage */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Featured Pilgrimages</h2>
              <div className="w-24 h-1 bg-accent"></div>
            </div>
            <Link to="/pilgrimage" className="hidden md:flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors uppercase tracking-wider text-sm">
              View All Packages <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Chardham Yatra by Helicopter',
                image: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop',
                duration: '5 Nights / 6 Days',
                desc: 'Experience the divine journey to Yamunotri, Gangotri, Kedarnath, and Badrinath with VIP darshan and luxury stays.'
              },
              {
                title: 'Do Dham Yatra by Helicopter',
                image: 'https://images.unsplash.com/photo-1623141626243-70327f311c42?q=80&w=1000&auto=format&fit=crop',
                duration: 'Same Day / 1 Night',
                desc: 'A swift and comfortable pilgrimage to Kedarnath and Badrinath, perfect for those with limited time.'
              }
            ].map((pkg, index) => (
              <motion.div
                key={pkg.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="group relative overflow-hidden rounded-sm cursor-pointer"
              >
                <div className="aspect-[16/9] w-full">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-8">
                  <span className="text-accent font-semibold text-sm mb-2 uppercase tracking-wider">{pkg.duration}</span>
                  <h3 className="text-white font-heading text-2xl font-bold mb-3">{pkg.title}</h3>
                  <p className="text-white/80 text-sm mb-6 max-w-md line-clamp-2">{pkg.desc}</p>
                  <Link to="/pilgrimage" className="inline-block bg-accent text-primary px-6 py-2 rounded-sm font-semibold text-sm uppercase tracking-wider w-max hover:bg-white transition-colors">
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/pilgrimage" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors uppercase tracking-wider text-sm">
              View All Packages <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Client Experiences</h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-16"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh S.', role: 'Corporate Executive', text: 'Impeccable service. The private jet was ready on short notice, and the crew was exceptionally professional.' },
              { name: 'Meera V.', role: 'Pilgrim', text: 'The Chardham Yatra by helicopter was a blessing. Aero India handled everything, allowing us to focus purely on our devotion.' },
              { name: 'Dr. Anil K.', role: 'Medical Director', text: 'Their air ambulance service is top-tier. Rapid response and state-of-the-art ICU equipment saved my patient\'s life.' },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-slate-50 p-8 rounded-sm border border-slate-100 relative"
              >
                <div className="text-accent mb-6 flex justify-center">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-8 text-sm leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-heading font-bold text-primary">{testimonial.name}</h4>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{testimonial.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=2070&auto=format&fit=crop"
            alt="Helicopter"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wide">Ready to Elevate Your Journey?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Contact our aviation experts today to tailor your perfect flight experience.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-accent hover:bg-white text-primary px-10 py-4 rounded-sm font-bold transition-colors uppercase tracking-wider text-lg shadow-xl"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
