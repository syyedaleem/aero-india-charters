import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Private Jet Charter',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(formData);
    alert('Thank you for your inquiry. Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: 'Private Jet Charter', message: '' });
  };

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
            Contact <span className="text-accent">Us</span>
          </motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light">
            Get in touch with our aviation experts to plan your next journey.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4 uppercase tracking-wide">Get In Touch</h2>
              <div className="w-24 h-1 bg-accent mb-10"></div>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-accent shrink-0 border border-slate-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-primary mb-1">Head Office</h4>
                    <p className="text-gray-600 leading-relaxed">Level 4, Terminal 1, IGI Airport<br />New Delhi, India 110037</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-accent shrink-0 border border-slate-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-primary mb-1">Phone (24/7)</h4>
                    <p className="text-gray-600 leading-relaxed">+91 98765 43210<br />+91 11 2345 6789</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-accent shrink-0 border border-slate-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-lg text-primary mb-1">Email</h4>
                    <p className="text-gray-600 leading-relaxed">charters@aeroindia.com<br />info@aeroindia.com</p>
                  </div>
                </div>
              </div>

              {/* Emergency Banner */}
              <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-sm">
                <h4 className="font-heading font-bold text-red-800 text-lg mb-2 uppercase tracking-wide">Air Ambulance Emergency</h4>
                <p className="text-red-700 mb-4 text-sm">For immediate medical evacuation assistance, call our dedicated hotline.</p>
                <a href="tel:+919876543210" className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-sm font-bold hover:bg-red-700 transition-colors">
                  <Phone size={18} /> +91 98765 43210
                </a>
              </div>
            </motion.div>

            {/* Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-50 p-8 md:p-10 rounded-sm border border-slate-100 shadow-sm"
            >
              <h3 className="font-heading text-2xl font-bold text-primary mb-6 uppercase tracking-wide">Send an Inquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">Service of Interest</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="Private Jet Charter">Private Jet Charter</option>
                    <option value="Helicopter Charter">Helicopter Charter</option>
                    <option value="Air Ambulance">Air Ambulance</option>
                    <option value="Pilgrimage Tours">Pilgrimage Tours</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Please provide details about your travel requirements..."
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary-light text-white px-6 py-4 rounded-sm font-bold transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    Send Message <Send size={18} />
                  </button>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-sm font-bold transition-colors uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    WhatsApp <MessageCircle size={18} />
                  </a>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-96 w-full bg-slate-200 relative">
        {/* Placeholder for actual Google Map iframe */}
        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
          <p className="font-heading uppercase tracking-widest">[ Map Embed Placeholder - New Delhi, India ]</p>
        </div>
      </section>
    </div>
  );
}
