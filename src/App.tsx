/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Home, MapPin, Bed, Bath, Square, ChevronRight, Star, ArrowRight, CheckCircle2, Instagram, Facebook, Twitter, Linkedin, Phone, Mail, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative font-sans bg-white text-[#1c1c1c]">
      {/* Navbar */}
      <header className="sticky top-0 bg-[#f9f9f9] px-6 lg:px-12 py-4 flex items-center justify-between z-50 border-b border-gray-200">
        <div className="flex items-center gap-4 cursor-pointer">
          <img 
            src="https://scontent.flos5-1.fna.fbcdn.net/v/t39.30808-6/659003719_122198909384519475_8915670947359250508_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=osCJKkuClHAQ7kNvwHR-X8O&_nc_oc=AdqaL6J30-V42tiswrebMoEualfViX1uORXQeDGD4WzILK25yQWC4EmYlTsRynXKqTY&_nc_zt=23&_nc_ht=scontent.flos5-1.fna&_nc_gid=8VMa4-RKwjfdmx3fl2dw_g&_nc_ss=7b289&oh=00_Af4yo23nCx3PUVioLJVF1LdrR7SPjiBQAYuY6nRqngihPg&oe=69FA9B6C" 
            alt="Urban Messiah Enterprise Logo" 
            className="w-14 h-14 object-contain"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="font-serif text-xl lg:text-2xl text-[#1c1c1c] leading-none tracking-wide">
              Urban Messiah
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-gray-500 uppercase mt-1 leading-none">
              Enterprise
            </p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden xl:flex items-center gap-10 text-[15px] text-gray-600">
          <a href="#" className="hover:text-black transition-colors">Properties</a>
          <a href="#" className="hover:text-black transition-colors">About</a>
          <a href="#" className="hover:text-black transition-colors">Services</a>
          <a href="#" className="hover:text-black transition-colors">Neighborhoods</a>
          <a href="#" className="hover:text-black transition-colors">Reviews</a>
          <a href="#" className="hover:text-black transition-colors">Blog</a>
          <a href="#" className="hover:text-black transition-colors">Search</a>
        </nav>

        {/* Right Side */}
        <div className="hidden xl:flex items-center gap-8">
          <span className="text-[15px] text-gray-800 font-medium">(555) 123-4567</span>
          <button className="bg-[#1c1c1c] text-white px-8 py-3.5 text-sm font-medium hover:bg-black transition-colors">
            Book Consultation
          </button>
        </div>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="xl:hidden text-[#1c1c1c] p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 top-[89px] bg-white z-40 xl:hidden overflow-y-auto px-6 py-8"
        >
          <div className="flex flex-col gap-6 text-lg">
            <a href="#" className="hover:text-[#ccab82] transition-colors">Properties</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">About</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">Services</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">Neighborhoods</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">Reviews</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">Blog</a>
            <a href="#" className="hover:text-[#ccab82] transition-colors">Search</a>
            <hr className="border-gray-100 my-4" />
            <div className="flex flex-col gap-4">
              <span className="text-gray-800 font-medium">(555) 123-4567</span>
              <button className="bg-[#1c1c1c] text-white px-8 py-4 text-sm font-medium hover:bg-black transition-colors text-center">
                Book Consultation
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-89px)] flex items-center">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Modern Luxurious Home" 
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient overlay to make text pop while keeping the image vibrant */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>

        {/* Main Hero Text Content */}
        <div className="relative z-10 px-6 lg:px-16 xl:px-24 max-w-4xl pt-20 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
          {/* Tagline */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#ccab82]"></div>
            <span className="text-[#ccab82] tracking-[0.2em] text-xs font-semibold uppercase">
              Real Estate Consultant
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[80px] text-white leading-[1.1] mb-6 font-medium">
            Find Your Dream <br />Home With <br />
            <span className="text-[#ccab82] italic pr-2">Confidence.</span>
          </h2>

          {/* Paragraph */}
          <p className="text-white/90 text-lg md:text-xl max-w-lg mb-8 font-normal leading-relaxed">
            Expert local guidance for buying, selling, and investing in real estate. A dedicated partner who puts your goals first.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-[#ccab82] text-[#1c1c1c] px-8 py-4 font-semibold text-sm hover:bg-[#b89569] transition-colors">
              View Listings
            </button>
            <button className="border border-white/50 text-white px-8 py-4 font-semibold text-sm hover:bg-white hover:text-[#1c1c1c] transition-colors backdrop-blur-sm">
              Book Consultation
            </button>
          </div>
          </motion.div>
        </div>

        {/* Bottom Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#161616] text-white py-5 px-6 lg:px-16 xl:px-24 flex flex-col md:flex-row justify-between items-center text-sm gap-4 z-20">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12">
            <div className="flex items-center gap-3 text-[#d0d0d0]">
              <Home size={18} className="text-[#ccab82]" />
              <span className="font-light tracking-wide text-sm">Urban Messiah Enterprise</span>
            </div>
            <div className="flex items-center gap-3 text-[#d0d0d0]">
              <MapPin size={18} className="text-[#ccab82]" />
              <span className="font-light tracking-wide text-sm">Beverly Hills, CA 90210</span>
            </div>
          </div>
          <div className="font-medium tracking-[0.15em] text-[#8c8c8c] text-[11px] uppercase">
            Trusted By 100+ Families
          </div>
        </div>
        </section>

        {/* Featured Properties Section */}
        <section className="py-24 px-6 lg:px-16 xl:px-24 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-[1px] bg-[#ccab82]"></div>
                  <span className="text-[#ccab82] tracking-[0.2em] text-xs font-semibold uppercase">
                    Exclusive Selection
                  </span>
                </div>
                <h3 className="font-serif text-4xl md:text-5xl text-[#1c1c1c]">Featured Properties</h3>
              </div>
              <button className="flex items-center gap-2 text-sm font-medium hover:text-[#ccab82] transition-colors border-b border-transparent hover:border-[#ccab82] pb-1">
                View All Properties <ArrowRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", price: "$4,250,000", title: "Beverly Hills Estate", address: "123 Palm Drive, Beverly Hills, CA 90210", beds: 5, baths: 6, sqft: "6,500" },
                { img: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", price: "$2,895,000", title: "Modern Hollywood Hills", address: "890 Skyline Blvd, Los Angeles, CA 90046", beds: 4, baths: 4, sqft: "4,200" },
                { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", price: "$5,100,000", title: "Oceanfront Villa", address: "456 Pacific Way, Malibu, CA 90265", beds: 6, baths: 7, sqft: "7,800" }
              ].map((prop, idx) => (
                <motion.div 
                  key={idx} 
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  <div className="relative h-80 overflow-hidden mb-6">
                    <img src={prop.img} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-[#1c1c1c] px-4 py-2 font-medium text-sm">
                      {prop.price}
                    </div>
                  </div>
                  <h4 className="font-serif text-2xl mb-2">{prop.title}</h4>
                  <p className="text-gray-500 text-sm mb-4">{prop.address}</p>
                  <div className="flex items-center gap-6 border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Bed size={16} className="text-[#ccab82]" /> {prop.beds} Beds
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Bath size={16} className="text-[#ccab82]" /> {prop.baths} Baths
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Square size={16} className="text-[#ccab82]" /> {prop.sqft} SqFt
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 px-6 lg:px-16 xl:px-24 bg-[#1c1c1c] text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-8 h-[1px] bg-[#ccab82]"></div>
                <span className="text-[#ccab82] tracking-[0.2em] text-xs font-semibold uppercase">
                  Our Expertise
                </span>
                <div className="w-8 h-[1px] bg-[#ccab82]"></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl mb-6">Comprehensive Real Estate Services</h3>
              <p className="text-gray-400">Whether you're looking to acquire a new property, sell your current estate, or build an investment portfolio, we provide tailored solutions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Buy a Home", desc: "Find your perfect place with our immersive photo experiences and the most listings, including things you won't find anywhere else." },
                { title: "Sell a Home", desc: "From strategic pricing to unrivaled marketing, we ensure your property gets the visibility it deserves to secure the best offers." },
                { title: "Property Investing", desc: "Access off-market opportunities and expert analysis to build a robust portfolio that generates long-term wealth." }
              ].map((service, idx) => (
                <motion.div 
                  key={idx} 
                  className="bg-[#2a2a2a] p-10 border border-gray-800 hover:border-[#ccab82] transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                >
                  <div className="w-14 h-14 bg-[#1c1c1c] flex items-center justify-center rounded-full mb-8 text-[#ccab82]">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="font-serif text-2xl mb-4">{service.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">{service.desc}</p>
                  <button className="flex items-center gap-2 text-sm text-[#ccab82] font-medium hover:text-white transition-colors">
                    Learn More <ChevronRight size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 px-6 lg:px-16 xl:px-24 bg-[#f9f9f9] overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Urban Messiah Team" className="w-full h-auto object-cover" />
              <div className="absolute -bottom-8 -right-8 bg-[#1c1c1c] text-white p-8 shadow-xl hidden md:block">
                <div className="font-serif text-5xl text-[#ccab82] mb-2">15+</div>
                <div className="text-sm font-medium tracking-wide uppercase">Years Experience</div>
              </div>
            </motion.div>
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-[1px] bg-[#ccab82]"></div>
                <span className="text-[#ccab82] tracking-[0.2em] text-xs font-semibold uppercase">
                  About Urban Messiah
                </span>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#1c1c1c] mb-6">Redefining the standard of luxury real estate.</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We believe that buying or selling a home is more than just a transaction: it's a life-changing experience. That's why our team of highly-seasoned real estate professionals is dedicated to providing exceptional, personalized service for all of our clients.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We take immense pride in the relationships we build and always work relentlessly on the client's behalf to help them achieve their real estate goals.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                <button className="bg-[#1c1c1c] text-white px-8 py-4 font-semibold text-sm hover:bg-black transition-colors">
                  Meet the Team
                </button>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center">
                    <Star className="text-[#ccab82]" size={16} fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-xl font-serif font-bold text-[#1c1c1c]">4.9/5</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">Client Rating</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-24 px-6 lg:px-16 xl:px-24 bg-[#f8f5f0]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-8 h-[1px] bg-[#ccab82]"></div>
                <span className="text-[#ccab82] tracking-[0.2em] text-xs font-semibold uppercase">
                  Client Stories
                </span>
                <div className="w-8 h-[1px] bg-[#ccab82]"></div>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-[#1c1c1c]">What Our Clients Say</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  text: "Urban Messiah made finding our dream home in Beverly Hills an absolute breeze. Their attention to detail and market knowledge is unmatched. We felt completely supported throughout the entire process.",
                  author: "Sarah & James T.",
                  role: "Purchased in Beverly Hills"
                },
                {
                  text: "We were looking to sell our property quickly but didn't want to compromise on price. The team's marketing strategy was phenomenal, resulting in multiple offers above asking price within a week.",
                  author: "Michael C.",
                  role: "Sold in West Hollywood"
                },
                {
                  text: "As an overseas investor, I needed a team I could trust blindly. Urban Messiah provided exceptional guidance, identifying lucrative opportunities and handling all the complex logistics seamlessly.",
                  author: "Elena R.",
                  role: "Real Estate Investor"
                }
              ].map((review, idx) => (
                <motion.div 
                  key={idx} 
                  className="bg-white p-10 shadow-sm border border-[#ccab82]/20 hover:border-[#ccab82] transition-colors relative"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <div className="font-serif text-[#ccab82] text-6xl absolute top-6 right-8 opacity-20 hover:-translate-y-1 transition-transform">"</div>
                  <div className="flex gap-1 mb-6 relative z-10">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-[#ccab82]" fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-[15px] leading-relaxed mb-8 italic relative z-10">"{review.text}"</p>
                  <div>
                    <div className="font-serif text-lg text-[#1c1c1c] mb-1">{review.author}</div>
                    <div className="text-[#ccab82] text-[11px] font-semibold uppercase tracking-[0.1em]">{review.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 lg:px-16 xl:px-24 bg-white text-left">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 xl:gap-24">
            {/* Left Content */}
            <motion.div 
              className="lg:w-5/12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-[#ccab82] italic text-lg font-serif mb-4">Contact</div>
              <h3 className="font-serif text-5xl md:text-6xl text-[#1c1c1c] mb-6 leading-[1.1]">
                Let's find your <br />
                <span className="text-gray-400 italic pr-2">place.</span>
              </h3>
              <p className="text-gray-600 mb-12 text-lg">
                Ready to buy, sell, or invest? Schedule a free consultation to discuss your goals.
              </p>

              <div className="space-y-8">
                {/* Office */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#f9f9f9] flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-[#1c1c1c] stroke-[1.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Office</div>
                    <div className="text-[#1c1c1c] font-medium text-[17px] mb-1">Realty World Allensworth</div>
                    <div className="text-gray-600 text-[15px] leading-relaxed">
                      10803 Lakewood Blvd.<br />
                      Downey, CA 90241
                    </div>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#f9f9f9] flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-[#1c1c1c] stroke-[1.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Phone</div>
                    <div className="text-[#1c1c1c] text-[17px]">(562) 980-6173</div>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-[#f9f9f9] flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-[#1c1c1c] stroke-[1.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Email</div>
                    <div className="text-[#1c1c1c] text-[17px]">mattlex21@gmail.com</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Form Card */}
            <motion.div 
              className="lg:w-7/12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-[#fcfcfc] border border-gray-100 rounded-xl p-8 md:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
                <h4 className="font-serif text-2xl md:text-3xl text-[#1c1c1c] mb-8">Book a Consultation</h4>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#1c1c1c] focus:ring-1 focus:ring-[#1c1c1c] transition-all rounded-sm placeholder:text-gray-400" />
                    <input type="tel" placeholder="Phone Number" className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#1c1c1c] focus:ring-1 focus:ring-[#1c1c1c] transition-all rounded-sm placeholder:text-gray-400" />
                  </div>
                  <input type="email" placeholder="Email Address" className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#1c1c1c] focus:ring-1 focus:ring-[#1c1c1c] transition-all rounded-sm placeholder:text-gray-400" />

                  <div className="relative">
                    <select className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#1c1c1c] focus:ring-1 focus:ring-[#1c1c1c] transition-all rounded-sm appearance-none text-gray-500">
                      <option value="">I am interested in...</option>
                      <option value="buy">Buying a property</option>
                      <option value="sell">Selling a property</option>
                      <option value="invest">Investing</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                  </div>

                  <textarea placeholder="Tell me about your goals" rows={4} className="w-full border border-gray-200 bg-white px-4 py-3.5 text-[15px] focus:outline-none focus:border-[#1c1c1c] focus:ring-1 focus:ring-[#1c1c1c] transition-all rounded-sm resize-none placeholder:text-gray-400"></textarea>

                  <div className="pt-2">
                    <button type="button" className="w-full bg-[#1c1c1c] text-white flex items-center justify-center gap-2 py-4 text-[15px] hover:bg-black transition-colors rounded-sm">
                      Submit Request <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#161616] text-white py-16 px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800 pb-16 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://scontent.flos5-1.fna.fbcdn.net/v/t39.30808-6/659003719_122198909384519475_8915670947359250508_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=osCJKkuClHAQ7kNvwHR-X8O&_nc_oc=AdqaL6J30-V42tiswrebMoEualfViX1uORXQeDGD4WzILK25yQWC4EmYlTsRynXKqTY&_nc_zt=23&_nc_ht=scontent.flos5-1.fna&_nc_gid=8VMa4-RKwjfdmx3fl2dw_g&_nc_ss=7b289&oh=00_Af4yo23nCx3PUVioLJVF1LdrR7SPjiBQAYuY6nRqngihPg&oe=69FA9B6C" 
                alt="Urban Messiah" 
                className="w-10 h-10 object-contain grayscale opacity-80"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif text-xl tracking-wide">Urban Messiah</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Premier real estate consulting focusing on luxury properties and dedicated client experiences in the greater metropolitan area.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#2a2a2a] flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-[#ccab82] transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-[#2a2a2a] flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-[#ccab82] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-[#2a2a2a] flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-[#ccab82] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-[#2a2a2a] flex items-center justify-center rounded-full text-gray-400 hover:text-white hover:bg-[#ccab82] transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-[#ccab82] transition-colors">Properties</a></li>
              <li><a href="#" className="hover:text-[#ccab82] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#ccab82] transition-colors">Our Services</a></li>
              <li><a href="#" className="hover:text-[#ccab82] transition-colors">Neighborhood Guides</a></li>
              <li><a href="#" className="hover:text-[#ccab82] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#ccab82] shrink-0 mt-0.5" />
                <span>123 Real Estate Blvd, Suite 400<br/>Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#ccab82] shrink-0">T:</div>
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-[#ccab82] shrink-0">E:</div>
                <span>info@urbanmessiah.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to receive the latest updates, market reports, and exclusive listings.</p>
            <form className="flex flex-col gap-3">
              <input type="email" placeholder="Your email address" className="bg-[#2a2a2a] border border-gray-800 px-4 py-3 text-sm focus:outline-none focus:border-[#ccab82] text-white" />
              <button type="button" className="bg-[#ccab82] text-[#1c1c1c] font-semibold px-4 py-3 text-sm hover:bg-[#b89569] transition-colors">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Urban Messiah Enterprise. All Rights Reserved.</p>
          <div className="flex gap-6 relative z-10">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
