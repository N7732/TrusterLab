import React, { useState } from "react";
import { TESTIMONIALS } from "../data";
import { Target, CheckCircle, Award, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ourStoryImg from "../assets/OurStory.png";

const OurStoryView = () => {
  const [activeIdx, setActiveIndex] = useState(0);
  const prevSlide = () => {
    setActiveIndex((prev) => prev === 0 ? TESTIMONIALS.length - 1 : prev - 1);
  };
  const nextSlide = () => {
    setActiveIndex((prev) => prev === TESTIMONIALS.length - 1 ? 0 : prev + 1);
  };
  return (
    /* @__PURE__ */ <div
      className="animate-fade-up max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-16">
      {/* @__PURE__ */ <section className="space-y-6">
        {/* @__PURE__ */ <div
          className="relative overflow-hidden rounded-2xl h-80 shadow-lg border border-white/20">
          {/* @__PURE__ */ <img
            src={ourStoryImg}
            alt="RICHTECH Front Desk"
            className="w-full h-full object-cover"
             />}
          {/* @__PURE__ */ <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
            {/* @__PURE__ */ <h1
              className="font-headline-xl text-3xl sm:text-4xl text-white font-extrabold tracking-tight">
              Our Story
            </h1>}
          </div>}
        </div>}
        {/* @__PURE__ */ <div className="glass-panel p-6 md:p-8 rounded-xl ambient-shadow space-y-4">
          {/* @__PURE__ */ <p
            className="font-body-md text-base text-on-surface-variant leading-relaxed">
            Founded on the solid principles of absolute artisan precision and modern efficiency, RICHTECH began as a small, specialized boutique studio dedicated exclusively to the high art of the perfect physical impression.
          </p>}
          {/* @__PURE__ */ <p
            className="font-body-md text-base text-on-surface-variant leading-relaxed">
            Today, we stand at the premium intersection of heritage offset craftsmanship and lightning-fast digital inkjet technology. We deliver high-definition specialty print media that speaks volumes of volume, weight, and presence before a single word is read.
          </p>}
        </div>}
      </section>}
      {/* @__PURE__ */ <section className="space-y-6">
        {/* @__PURE__ */ <div className="flex items-center gap-3">
          {/* @__PURE__ */ <div
            className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-white">
            {/* @__PURE__ */ <Target size={24} />}
          </div>}
          {/* @__PURE__ */ <h2 className="font-headline-lg text-2xl font-bold text-on-surface">
            Our Mission
          </h2>}
        </div>}
        {/* @__PURE__ */ <div className="border-l-4 border-secondary pl-6">
          {/* @__PURE__ */ <p
            className="font-body-lg text-lg text-on-surface-variant italic font-medium leading-relaxed">
            "To empower elite brands and luxury institutions through tactile, high-depth paper excellence, ensuring every single printed pixel reflects the genuine soul and clarity of their creative vision with unmatched technical fidelity."
          </p>}
        </div>}
      </section>}
      {/* @__PURE__ */ <section className="space-y-6">
        {/* @__PURE__ */ <h2 className="font-headline-lg text-2xl font-bold text-on-surface">
          Quality Assurance Standards
        </h2>}
        {/* @__PURE__ */ <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* @__PURE__ */ <div
            className="glass-panel p-6 rounded-xl border-l-4 border-tertiary space-y-2">
            {/* @__PURE__ */ <div className="flex items-center gap-2 text-tertiary">
              {/* @__PURE__ */ <CheckCircle size={20} />}
              {/* @__PURE__ */ <h3 className="font-label-md text-sm font-bold uppercase tracking-wider">
                Micro-Calibration
              </h3>}
            </div>}
            {/* @__PURE__ */ <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Every press and print plate undergoes dynamic 0.01mm optical laser alignment checks daily to guarantee razor-sharp text and graphics.
            </p>}
          </div>}
          {/* @__PURE__ */ <div
            className="glass-panel p-6 rounded-xl border-l-4 border-tertiary space-y-2">
            {/* @__PURE__ */ <div className="flex items-center gap-2 text-tertiary">
              {/* @__PURE__ */ <Award size={20} />}
              {/* @__PURE__ */ <h3 className="font-label-md text-sm font-bold uppercase tracking-wider">
                Pantone Color Fidelity
              </h3>}
            </div>}
            {/* @__PURE__ */ <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Full-spectrum colorimeter readings on every run matching Pantone® systems exactly, ensuring 99.9% chromatic consistency between proofs and production.
            </p>}
          </div>}
        </div>}
      </section>}
      {/* @__PURE__ */ <section className="space-y-6">
        {/* @__PURE__ */ <div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-outline/5 pb-4">
          {/* @__PURE__ */ <div>
            {/* @__PURE__ */ <h2 className="font-headline-lg text-2xl font-bold text-on-surface">
              Client Voices
            </h2>}
            {/* @__PURE__ */ <p
              className="font-label-md text-xs text-secondary font-bold uppercase tracking-widest mt-0.5">
              Premium Partnerships
            </p>}
          </div>}
          {/* @__PURE__ */ <div className="flex gap-2 self-end">
            {/* @__PURE__ */ <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full glass-panel border border-outline/10 flex items-center justify-center text-on-surface hover:bg-secondary hover:text-white transition-all duration-300 active:scale-90"
              title="Previous Review"
              id="carousel-prev">
              {/* @__PURE__ */ <ChevronLeft size={20} />}
            </button>}
            {/* @__PURE__ */ <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full glass-panel border border-outline/10 flex items-center justify-center text-on-surface hover:bg-secondary hover:text-white transition-all duration-300 active:scale-90"
              title="Next Review"
              id="carousel-next">
              {/* @__PURE__ */ <ChevronRight size={20} />}
            </button>}
          </div>}
        </div>}
        {/* @__PURE__ */ <div className="relative overflow-hidden w-full">
          {/* @__PURE__ */ <AnimatePresence mode="wait">
            {/* @__PURE__ */ <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 sm:p-8 rounded-xl ambient-shadow border border-white/50 space-y-4"
              id={`testimonial-slide-${activeIdx}`}>
              {/* @__PURE__ */ <div className="flex items-center justify-between gap-4">
                {/* @__PURE__ */ <div className="flex items-center gap-3">
                  {/* @__PURE__ */ <div
                    className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary shadow-md shrink-0">
                    {/* @__PURE__ */ <img
                      src={TESTIMONIALS[activeIdx].avatarUrl}
                      alt={TESTIMONIALS[activeIdx].name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer" />}
                  </div>}
                  {/* @__PURE__ */ <div>
                    {/* @__PURE__ */ <h4 className="font-label-md text-sm font-bold text-on-surface">
                      {TESTIMONIALS[activeIdx].name}
                    </h4>}
                    {/* @__PURE__ */ <p className="font-caption text-xs text-on-surface-variant font-medium">
                      {TESTIMONIALS[activeIdx].company}
                    </p>}
                  </div>}
                </div>}
                {/* @__PURE__ */ <div
                  className="bg-tertiary/10 text-tertiary py-1 px-2.5 rounded-full flex items-center gap-1 shrink-0">
                  {/* @__PURE__ */ <CheckCircle size={12} className="fill-tertiary text-white" />}
                  {/* @__PURE__ */ <span
                    className="text-[10px] font-extrabold uppercase tracking-widest leading-none">
                    Verified
                  </span>}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="flex text-amber-500 gap-0.5">
                {Array.from({ length: TESTIMONIALS[activeIdx].rating }).map((_, i) => /* @__PURE__ */ <Star key={i} size={15} fill="currentColor" stroke="none" />)}
              </div>}
              {/* @__PURE__ */ <p
                className="font-body-md text-sm sm:text-base text-on-surface-variant italic leading-relaxed pt-2">
                {TESTIMONIALS[activeIdx].feedback}
              </p>}
            </motion.div>}
          </AnimatePresence>}
        </div>}
        {/* @__PURE__ */ <div className="flex justify-center gap-2 pt-2" id="carousel-dots-tracker">
          {TESTIMONIALS.map((_, index) => /* @__PURE__ */ <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${index === activeIdx ? "w-6 bg-secondary" : "w-2 bg-outline/25 hover:bg-outline/50"}`}
            title={`View slide ${index + 1}`} />)}
        </div>}
      </section>}
    </div>
  );
};
export {
  OurStoryView
};
