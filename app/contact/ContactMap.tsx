"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function ContactMap() {
  return (
    <section id="contact-map" className="w-full max-w-[1400px] mx-auto px-5 sm:px-8 mt-24 mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h2 className="text-sm font-bold tracking-[0.1em] uppercase text-zinc-400 mb-2 text-center md:text-left">Find Us</h2>
        <p className="text-[#0B2540] font-black text-3xl md:text-4xl tracking-tight mb-8 text-center md:text-left">
          Visit us or connect with our team.
        </p>

        <div id="contact-map-card" className="bg-white rounded-[2rem] border border-zinc-200 shadow-sm overflow-hidden flex flex-col lg:flex-row">

          {/* Side Panel */}
          <div className="lg:w-1/3 bg-white p-8 md:p-12 text-[#0B2540] flex flex-col justify-between border-r border-zinc-200">
            <div>
              <div className="w-12 h-12 bg-[#E8F3FA] rounded-full flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-[#1D79C5]" />
              </div>

              {/* India Office */}
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E7651A] mb-1">1. INDIA OFFICE (PRIMARY)</h3>
                <p className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed">
                  G1, No. 10 Bharathi Street, Srinivasa Nagar,<br />
                  New Perungalathur, Chennai, Tamil Nadu 600063, IN.
                </p>
              </div>

              {/* Mexico Office */}
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E7651A] mb-1">2. MEXICO OFFICE</h3>
                <p className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed">
                  Arroz #6734, Granjero,<br />
                  Ciudad Juárez, Chihuahua 32690.
                </p>
              </div>

              {/* Canada Office */}
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E7651A] mb-1">3. CANADA OFFICE</h3>
                <p className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed">
                  2600B John St, Markham,<br />
                  Ontario (ON) L3R 3W3.
                </p>
              </div>

              {/* US Office */}
              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E7651A] mb-1">4. US OFFICE</h3>
                <p className="text-slate-700 font-medium text-xs sm:text-sm leading-relaxed">
                  7080 Columbia Gateway Dr,<br />
                  Columbia, Maryland (MD) 21046-2132.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-100">
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-[#1D79C5]" />
                  <a href="tel:+918886711810" className="font-bold tracking-wide text-[#0B2540] hover:text-[#E7651A] transition-colors">+91 88867 11810</a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-[#1D79C5]" />
                  <a href="mailto:info@vestinnovations.com" className="font-bold tracking-wide text-[#0B2540] hover:text-[#E7651A] transition-colors">info@vestinnovations.com</a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://maps.google.com/?q=New+Perungalathur,+Chennai,+Tamil+Nadu+600063"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-100 hover:bg-zinc-200 transition-colors rounded-full text-sm font-bold tracking-wider text-[#0B2540]"
              >
                GET DIRECTIONS <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Map Container */}
          <div className="lg:w-2/3 h-[400px] lg:h-auto bg-zinc-100 relative">
            <iframe
              title="Google Maps"
              src="https://maps.google.com/maps?q=Srinivasa+Nagar,+New+Perungalathur,+Chennai,+Tamil+Nadu+600063&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[20%] contrast-125 opacity-90"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
