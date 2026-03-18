import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Send } from 'lucide-react';

export default function Book() {
  const [formData, setFormData] = useState({
    tripType: 'One Way',
    departure: '',
    destination: '',
    date: '',
    passengers: '1',
    name: '',
    email: '',
    phone: '',
    requirements: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking Request:', formData);
    alert('Your booking request has been received. A charter specialist will contact you shortly.');
    // Reset form or redirect
  };

  return (
    <div className="pt-24 pb-16 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-sm shadow-xl overflow-hidden border border-slate-100"
        >
          {/* Header */}
          <div className="bg-primary text-white p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=1000&auto=format&fit=crop"
                alt="Private Jet"
                className="w-full h-full object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10">
              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4 uppercase tracking-wide">Request a Quote</h1>
              <div className="w-16 h-1 bg-accent mx-auto mb-4"></div>
              <p className="text-white/80 text-sm md:text-base font-light">
                Provide your travel details below, and our team will curate the perfect flight solution.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Trip Details */}
              <div>
                <h3 className="font-heading text-xl font-bold text-primary mb-6 border-b border-gray-200 pb-2 uppercase tracking-wide">Trip Details</h3>
                
                <div className="flex gap-6 mb-6">
                  {['One Way', 'Round Trip', 'Multi-Leg'].map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="tripType"
                        value={type}
                        checked={formData.tripType === type}
                        onChange={handleChange}
                        className="text-accent focus:ring-accent"
                      />
                      <span className="text-sm font-medium text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">From</label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="departure"
                        value={formData.departure}
                        onChange={handleChange}
                        required
                        placeholder="City or Airport Code"
                        className="w-full pl-10 pr-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">To</label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                        placeholder="City or Airport Code"
                        className="w-full pl-10 pr-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date</label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Passengers</label>
                    <div className="relative">
                      <Users size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select
                        name="passengers"
                        value={formData.passengers}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all bg-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <div>
                <h3 className="font-heading text-xl font-bold text-primary mb-6 border-b border-gray-200 pb-2 uppercase tracking-wide">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Special Requirements (Optional)</label>
                    <textarea
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Catering preferences, ground transportation, specific aircraft requests..."
                      className="w-full px-4 py-3 rounded-sm border border-gray-300 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-hover text-primary px-8 py-4 rounded-sm font-bold transition-colors uppercase tracking-wider flex items-center justify-center gap-2 text-lg shadow-lg"
                >
                  Submit Request <Send size={20} />
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">
                  By submitting this form, you agree to our Privacy Policy and Terms of Service.
                </p>
              </div>

            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
