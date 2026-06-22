import React from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const ContactView = () => {
  return (
    <section className="animate-fade-up px-4 md:px-8 pt-4 pb-4 md:pt-8 md:pb-8 max-w-7xl mx-auto">
      <div className="space-y-4 mb-16 text-center max-w-2xl mx-auto">
        <h1 className="font-headline-xl text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface">
          Get in <span className="text-secondary">Touch</span>
        </h1>
        <p className="text-on-surface-variant font-body-md text-base leading-relaxed">
          Whether you need a custom quote, want to see our paper samples, or just have a question about our processes, our artisans are ready to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Contact Information & Location */}
        <div className="space-y-10">
          <div className="glass-panel p-8 rounded-2xl ambient-shadow border border-white/50 space-y-8">
            <h3 className="font-headline-md text-2xl font-bold border-b border-outline-variant/30 pb-4">
              Contact Information
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex flex-shrink-0 items-center justify-center text-secondary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-label-md font-bold text-on-surface text-lg">Location</h4>
                  <p className="font-body-md text-on-surface-variant leading-relaxed mt-1">
                    RICHTECH PRINTING HOUSE<br />
                    123 Artisan Avenue, Design District<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex flex-shrink-0 items-center justify-center text-secondary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-label-md font-bold text-on-surface text-lg">Phone Number</h4>
                  <p className="font-body-md text-on-surface-variant leading-relaxed mt-1">
                    +1 (555) 019-2834<br />
                    <span className="text-sm opacity-80">Mon-Fri, 9am - 6pm EST</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex flex-shrink-0 items-center justify-center text-secondary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-label-md font-bold text-on-surface text-lg">Email Address</h4>
                  <p className="font-body-md text-on-surface-variant leading-relaxed mt-1">
                    hello@richtechprint.com<br />
                    support@richtechprint.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map */}
          <div className="w-full h-64 bg-surface-container-high rounded-2xl overflow-hidden relative ambient-shadow border border-white/50">
            <iframe 
              src="https://maps.google.com/maps?q=-1.9564067,30.1161417&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale-[20%] contrast-[1.1] opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            ></iframe>
          </div>
        </div>

        {/* Direct Message Form */}
        <div className="glass-panel p-8 md:p-10 rounded-2xl ambient-shadow border border-white/50">
          <h3 className="font-headline-md text-2xl font-bold mb-2">Send a Direct Message</h3>
          <p className="font-body-md text-sm text-on-surface-variant mb-8">
            Fill out the form below and we will get back to you as soon as possible.
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-md text-sm font-bold text-on-surface block">First Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John"
                  className="w-full px-4 py-3 bg-surface border border-outline-variant/50 rounded-xl input-glow font-body-md text-sm transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-sm font-bold text-on-surface block">Last Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Doe"
                  className="w-full px-4 py-3 bg-surface border border-outline-variant/50 rounded-xl input-glow font-body-md text-sm transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-md text-sm font-bold text-on-surface block">Email Address</label>
              <input 
                type="email" 
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 bg-surface border border-outline-variant/50 rounded-xl input-glow font-body-md text-sm transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="font-label-md text-sm font-bold text-on-surface block">Subject</label>
              <input 
                type="text" 
                required
                placeholder="How can we help?"
                className="w-full px-4 py-3 bg-surface border border-outline-variant/50 rounded-xl input-glow font-body-md text-sm transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="font-label-md text-sm font-bold text-on-surface block">Message</label>
              <textarea 
                required
                rows={5}
                placeholder="Write your message here..."
                className="w-full px-4 py-3 bg-surface border border-outline-variant/50 rounded-xl input-glow font-body-md text-sm transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-secondary text-white font-label-md font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-secondary/90 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg shadow-secondary/20 mt-4"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export { ContactView };
