import React, { useState } from "react";
import { StoreConfig } from "../types";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowLeft, CheckCircle } from "lucide-react";

interface ContactViewProps {
  onNavigate: (path: string) => void;
  storeConfig: StoreConfig | null;
}

export default function ContactView({ onNavigate, storeConfig }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderRef: "",
    subject: "custom_formulation",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate beautiful luxury processing
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        orderRef: "",
        subject: "custom_formulation",
        message: "",
      });
    }, 1500);
  };

  const headingText = storeConfig?.contactHeading || "Have questions about our formulations?";
  const descriptionText = storeConfig?.contactDescription || "Drop us a prompt or connect with our customer concierge team below. We typically respond within 2 hours.";
  const supportEmail = storeConfig?.supportEmail || "support@enlightcandles.com";
  const supportPhone = storeConfig?.supportPhone || "+91 98765 43210";
  const contactAddress = storeConfig?.contactAddress || "108 Serenade Labs, Candle Street, NY 10012";

  return (
    <div className="max-w-4xl mx-auto px-4 py-12" id="contact-us-view">
      {/* Return to gallery trigger */}
      <button
        onClick={() => onNavigate("/")}
        className="group mb-8 inline-flex items-center space-x-2 text-xs font-mono text-stone-500 hover:text-stone-900 transition-colors uppercase tracking-wider bg-stone-100/60 hover:bg-stone-100 py-2 px-4 rounded-full"
        id="contact-back-to-showroom"
      >
        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
        <span>Return to showroom</span>
      </button>

      {/* Hero Section */}
      <div className="text-center mb-12">
        <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#8C6D58] font-bold block mb-2">
          Customer Helpline & Concierge
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#3A2B20] font-bold tracking-widest uppercase mb-4 leading-tight">
          Contact Us
        </h1>
        <div className="w-12 h-[1.5px] bg-[#B19379]/45 mx-auto mb-6"></div>
        <p className="max-w-xl mx-auto text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
          Whether querying batch formulations, seeking customized soy poured vessels, or tracing checkout dispatch orders, our support alchemists stand ready.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start mb-12">
        
        {/* Customizable Concierge Info Side Card Block */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[#FAF7F3] border border-[#F0EAE1]/80 rounded-3xl p-6 space-y-6 shadow-sm" id="contact-info-card">
            
            <div>
              <h3 className="font-serif text-sm font-bold text-stone-800 uppercase tracking-widest mb-1.5">
                Our Atelier
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed font-sans">
                Every Enlight Candle Scent is created, poured, and inspected individually on-site inside our botanical laboratories.
              </p>
            </div>

            <div className="space-y-4 border-t border-stone-200/50 pt-5 text-stone-700">
              {/* Address */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-white p-2 rounded-xl border border-stone-200/40 text-[#8C6D58] shadow-sm shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono uppercase text-stone-400 tracking-wider">Atelier Address</span>
                  <p className="text-xs font-sans text-stone-600 font-medium leading-relaxed mt-0.5">
                    {contactAddress}
                  </p>
                </div>
              </div>

              {/* Support Phone */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-white p-2 rounded-xl border border-stone-200/40 text-[#8C6D58] shadow-sm shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono uppercase text-stone-400 tracking-wider">Concierge Helpline</span>
                  <a href={`tel:${supportPhone}`} className="text-xs font-sans font-bold text-amber-800 hover:underline block mt-0.5">
                    {supportPhone}
                  </a>
                </div>
              </div>

              {/* Support Email */}
              <div className="flex items-start space-x-3.5">
                <div className="bg-white p-2 rounded-xl border border-stone-200/40 text-[#8C6D58] shadow-sm shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono uppercase text-[#3A2B20] text-stone-400 tracking-wider">Email Inquiry</span>
                  <a href={`mailto:${supportEmail}`} className="text-xs font-sans font-bold text-amber-800 hover:underline block mt-0.5 break-all">
                    {supportEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-stone-200/50 pt-4 text-center">
              <span className="text-[10px] font-mono text-stone-400 block">SUPPORT HOURS</span>
              <span className="text-[10px] font-bold text-stone-600 block mt-0.5 font-sans">Mon - Sat: 10:00 AM - 7:00 PM IST</span>
            </div>

          </div>
        </div>

        {/* Interactive Dynamic Form Container */}
        <div className="md:col-span-3 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          
          <div className="mb-6">
            <h2 className="font-serif text-lg font-bold text-stone-800 uppercase tracking-wider" id="contact-custom-heading">
              {headingText}
            </h2>
            <p className="text-xs text-stone-500 font-sans leading-relaxed mt-2">
              {descriptionText}
            </p>
          </div>

          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 px-4 bg-stone-50 rounded-2xl border border-stone-200"
              id="contact-submission-success"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-4 border border-emerald-100">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-base font-bold text-stone-800 uppercase tracking-wide">Message Registered</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto mt-2 leading-relaxed">
                Thank you! Your inquiry has been dispatched to our candle laboratory. Our support alchemists are reviewing details and will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs font-mono text-amber-800 hover:text-amber-900 border border-stone-300 hover:border-stone-400 py-1.5 px-4 rounded-xl transition-all font-bold"
                id="contact-reset-form-btn"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" id="contact-us-interactive-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-[#3A2B20] text-stone-500 uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAF7F3]/40 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-500 text-xs text-stone-900 rounded-xl py-2.5 px-3.5 transition-colors placeholder:text-stone-400/80"
                    placeholder="e.g. Somi Wahal"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-[#3A2B20] text-stone-500 uppercase tracking-wider mb-1">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAF7F3]/40 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-500 text-xs text-stone-900 rounded-xl py-2.5 px-3.5 transition-colors placeholder:text-stone-400/80"
                    placeholder="e.g. Client@gmail.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-[#3A2B20] text-stone-500 uppercase tracking-wider mb-1">
                    Topic Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#FAF7F3]/40 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-500 text-xs text-stone-900 rounded-xl py-2.5 px-3.5 transition-colors"
                  >
                    <option value="custom_formulation">Organic Batch Customization</option>
                    <option value="order_status">Checkout Delivery Query</option>
                    <option value="feedback">Scent Experience Feedback</option>
                    <option value="other">General Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-[#3A2B20] text-stone-500 uppercase tracking-wider mb-1">
                    Order Reference # (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.orderRef}
                    onChange={(e) => setFormData({ ...formData, orderRef: e.target.value })}
                    className="w-full bg-[#FAF7F3]/40 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-500 text-xs text-stone-900 rounded-xl py-2.5 px-3.5 transition-colors placeholder:text-stone-400/80"
                    placeholder="e.g. ord_71852"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#3A2B20] text-stone-500 uppercase tracking-wider mb-1">
                  Your Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAF7F3]/40 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-500 text-xs text-stone-900 rounded-xl py-2.5 px-3.5 transition-colors placeholder:text-stone-400/80"
                  placeholder="Tell us what you would like to know or customize..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center space-x-2 bg-[#1C120C] hover:bg-stone-850 text-[#FAFAFA] font-sans font-bold text-xs py-3 px-6 rounded-xl transition-all uppercase tracking-wider cursor-pointer shadow disabled:opacity-75"
              >
                {submitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-amber-300 border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Inquiries...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Atelier alchemists</span>
                  </>
                )}
              </button>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}
