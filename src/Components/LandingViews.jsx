import React, { useRef, useState, useEffect } from "react";
import { SERVICES } from "../data";
import { Printer, Palette, LayoutGrid, Layers, ArrowRight, ChevronLeft, ChevronRight, Copy, Scan } from "lucide-react";
const iconMap = {
  Printer,
  Palette,
  LayoutGrid,
  Copy,
  Scan
};
import homeOneImg from "../assets/Homeone.jpg";
import homeTwoImg from "../assets/Home2.jpg";
const LandingView = ({ onNavigate }) => {
  const scrollRef = useRef(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [homeOneImg, homeTwoImg];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 30000); // 30 seconds
    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    /* @__PURE__ */ <div className="animate-fade-up">
      {/* @__PURE__ */ <section
        className="relative px-4 md:px-8 pt-0 md:pt-2 pb-8 md:pb-12 overflow-hidden">
        {/* @__PURE__ */ <div
          className="absolute top-[-5%] right-[-5%] w-72 h-72 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />}
        {/* @__PURE__ */ <div
          className="absolute bottom-[5%] left-[-5%] w-96 h-96 bg-tertiary/5 rounded-full blur-[120px] pointer-events-none" />}
        {/* @__PURE__ */ <div
          className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center z-10">
          {/* @__PURE__ */ <div className="lg:col-span-7 space-y-6">
            {/* @__PURE__ */ <h1
              className="font-headline-xl text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface leading-tight">
              {"Precision in "}
              {/* @__PURE__ */ <br />}
              {/* @__PURE__ */ <span className="text-secondary bg-clip-text">
                Every Printed Pixel
              </span>}
            </h1>}
            {/* @__PURE__ */ <p
              className="text-on-surface-variant font-body-lg text-base md:text-lg max-w-xl leading-relaxed">
              Industrial high-definition printing solutions merging surgical color calibration with heritage tactile craft. We bring elite design visions to life on raw premium media.
            </p>}
            {/* @__PURE__ */ <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("booking")}
                className="px-8 py-4 bg-secondary text-white font-label-md font-bold rounded-lg hover:bg-secondary/90 hover:scale-[1.02] active:scale-95 transition-all duration-200 text-center shadow-lg shadow-secondary/15"
                id="hero-btn-book">
                Book Your Space
              </button>}
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("story")}
                className="px-8 py-4 glass-panel border border-secondary/30 text-secondary font-label-md font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-white/80 hover:scale-[1.02] active:scale-95 transition-all duration-200"
                id="hero-btn-portfolio">
                Our Story & Reviews
                {/* @__PURE__ */ <ArrowRight size={16} />}
              </button>}
            </div>}
          </div>}
          {/* @__PURE__ */ <div className="lg:col-span-5 flex justify-center relative">
            {/* @__PURE__ */ <div
              className="relative w-full aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden shadow-2xl border border-white/20 scale-95 hover:scale-100 transition-transform duration-500">
              {/* @__PURE__ */ <img
                src={heroImages[currentImageIndex]}
                alt="Modern Printing Machines"
                className="w-full h-full object-cover transition-opacity duration-500"
                referrerPolicy="no-referrer" />}
              {/* @__PURE__ */ <div
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />}
              {/* @__PURE__ */ <div
                className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-xl text-on-surface shadow-lg hover:-translate-y-1 transition-transform duration-300 cursor-default">
                {/* @__PURE__ */ <p
                  className="font-label-md text-xs text-secondary font-black uppercase tracking-widest">
                  Modern Printing Machines & Tools
                </p>}
                {/* @__PURE__ */ <p className="font-headline-md text-sm mt-0.5 font-bold">
                  Advanced Technology at Work
                </p>}
              </div>}
            </div>}
          </div>}
        </div>}
      </section>}
      {/* @__PURE__ */ <section
        className="py-8 px-4 md:px-8 bg-surface-container-lowest border-y border-outline/5">
        {/* @__PURE__ */ <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* @__PURE__ */ <div className="text-center space-y-1 hover:scale-105 transition-transform duration-300 cursor-default">
            {/* @__PURE__ */ <h2
              className="font-headline-xl text-5xl md:text-6xl font-black text-secondary">
              10+
            </h2>}
            {/* @__PURE__ */ <div className="w-12 h-0.5 bg-secondary mx-auto my-2" />}
            {/* @__PURE__ */ <p
              className="font-label-md text-sm text-on-surface-variant uppercase tracking-wider font-bold">
              Years Experience
            </p>}
            {/* @__PURE__ */ <p className="text-xs text-on-surface-variant/80 font-body-md">
              Refining analog & digital systems
            </p>}
          </div>}
          {/* @__PURE__ */ <div
            className="text-center space-y-1 md:border-x md:border-outline/10 md:px-6 hover:scale-105 transition-transform duration-300 cursor-default">
            {/* @__PURE__ */ <h2
              className="font-headline-xl text-5xl md:text-6xl font-black text-tertiary">
              5k+
            </h2>}
            {/* @__PURE__ */ <div className="w-12 h-0.5 bg-tertiary mx-auto my-2" />}
            {/* @__PURE__ */ <p
              className="font-label-md text-sm text-on-surface-variant uppercase tracking-wider font-bold">
              Projects Completed
            </p>}
            {/* @__PURE__ */ <p className="text-xs text-on-surface-variant/80 font-body-md">
              Delivered with zero visual alignment errors
            </p>}
          </div>}
          {/* @__PURE__ */ <div className="text-center space-y-1 hover:scale-105 transition-transform duration-300 cursor-default">
            {/* @__PURE__ */ <h2
              className="font-headline-xl text-5xl md:text-6xl font-black text-secondary">
              2k+
            </h2>}
            {/* @__PURE__ */ <div className="w-12 h-0.5 bg-secondary mx-auto my-2" />}
            {/* @__PURE__ */ <p
              className="font-label-md text-sm text-on-surface-variant uppercase tracking-wider font-bold">
              Happy Customers
            </p>}
            {/* @__PURE__ */ <p className="text-xs text-on-surface-variant/80 font-body-md">
              Sovereign luxury brands & boutiques
            </p>}
          </div>}
        </div>}
      </section>}
      {/* @__PURE__ */ <section className="pt-8 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12 overflow-hidden">
        {/* @__PURE__ */ <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-outline/5 pb-4">
          {/* @__PURE__ */ <div className="space-y-3">
            {/* @__PURE__ */ <h2
              className="font-headline-xl text-3xl md:text-4xl font-extrabold text-on-surface">
              {"Our Artisan "}
              {/* @__PURE__ */ <span className="text-secondary">
                Services
              </span>}
            </h2>}
            {/* @__PURE__ */ <div className="w-16 h-1 bg-secondary rounded-full" />}
          </div>}
          {/* @__PURE__ */ <div className="flex gap-2 self-end mb-1">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full glass-panel border border-outline/10 flex items-center justify-center text-on-surface hover:bg-secondary hover:text-white transition-all duration-300 active:scale-90"
              title="Previous Services">
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 rounded-full glass-panel border border-outline/10 flex items-center justify-center text-on-surface hover:bg-secondary hover:text-white transition-all duration-300 active:scale-90"
              title="Next Services">
              <ChevronRight size={20} />
            </button>
          </div>}
        </div>}
        {/* @__PURE__ */ <div 
          ref={scrollRef} 
          className="flex overflow-x-auto gap-8 pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              /* @__PURE__ */ <div
                key={service.id}
                className="glass-panel p-6 rounded-xl ambient-shadow flex flex-col justify-between group hover:-translate-y-2 hover:border-secondary/20 transition-all duration-300 w-[85vw] md:w-[calc(33.333%-1.33rem)] shrink-0 snap-start">
                {/* @__PURE__ */ <div>
                  {/* @__PURE__ */ <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg ${service.accentClass}`}>
                    {IconComponent && /* @__PURE__ */ <IconComponent size={24} />}
                  </div>}
                  {/* @__PURE__ */ <h3 className="font-headline-md text-lg md:text-xl font-bold mb-2">
                    {service.title}
                  </h3>}
                  {/* @__PURE__ */ <p
                    className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6">
                    {service.description}
                  </p>}
                </div>}
                {/* @__PURE__ */ <button
                  onClick={() => onNavigate("booking")}
                  className="inline-flex items-center text-secondary font-label-md text-sm font-bold text-left group-hover:gap-1.5 transition-all self-start">
                  Book this Session
                  {/* @__PURE__ */ <span className="material-symbols-outlined ml-1 text-sm">
                    chevron_right
                  </span>}
                </button>}
              </div>
            );
          })}
        </div>}
      </section>}
      {/* @__PURE__ */ <section className="px-4 md:px-8 pb-8 max-w-4xl mx-auto">
        {/* @__PURE__ */ <div
          className="relative w-full aspect-video md:aspect-[2/1] glass-panel rounded-2xl overflow-hidden ambient-shadow border border-white/50 p-3">
          {/* @__PURE__ */ <div
            className="relative w-full h-full rounded-xl overflow-hidden bg-surface-container-high flex items-center justify-center p-6">
            {/* @__PURE__ */ <div
              className="absolute inset-0 bg-gradient-to-tr from-secondary/15 via-transparent to-transparent" />}
            {/* @__PURE__ */ <div className="z-10 text-center space-y-4 max-w-md">
              {/* @__PURE__ */ <div
                className="mx-auto w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center text-secondary ambient-float">
                {/* @__PURE__ */ <Layers size={28} />}
              </div>}
              {/* @__PURE__ */ <h4 className="font-headline-md text-xl md:text-2xl font-bold">
                Print Tactile Preview
              </h4>}
              {/* @__PURE__ */ <p
                className="font-body-md text-xs md:text-sm text-on-surface-variant font-medium leading-relaxed">
                Experience simulated high-depth paper weights. We print only on tactile grade papers including Refined Matte, cotton fiber, and linen fabrics, giving physical weight to your concepts.
              </p>}
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("booking")}
                className="px-6 py-2.5 bg-secondary text-white font-label-md font-bold text-xs rounded-full hover:scale-105 active:scale-95 transition-all duration-200">
                Go to Book you Session
              </button>}
            </div>}
            {/* @__PURE__ */ <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper.png")' }} />}
          </div>}
        </div>}
      </section>}
    </div>
  );
};
export {
  LandingView
};
