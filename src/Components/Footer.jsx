import React from "react";
import { Printer } from "lucide-react";
const Footer = ({ onNavigate }) => {
  return (
    /* @__PURE__ */ <footer
      className="bg-surface-container-lowest border-t border-outline-variant/30 mt-auto">
      {/* @__PURE__ */ <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 md:pt-8">
        {/* @__PURE__ */ <div className="mb-4">
          <div className="inline-block py-1.5 px-3 bg-secondary/10 text-secondary rounded-full font-label-md text-xs tracking-wider uppercase font-bold">
            Master Artisans Since 2014
          </div>
        </div>}
        {/* @__PURE__ */ <div
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-6 md:pb-8">
          {/* @__PURE__ */ <div className="md:col-span-6 space-y-4">
            {/* @__PURE__ */ <div className="flex items-center gap-2">
              {/* @__PURE__ */ <span className="text-secondary">
              {/* @__PURE__ */ <Printer size={22} strokeWidth={2.5} />}
            </span>}
            {/* @__PURE__ */ <span className="font-headline-md text-lg font-bold text-secondary">
              RICHTECH
            </span>}
          </div>}
          {/* @__PURE__ */ <p
            className="text-on-surface-variant font-body-md text-sm md:text-base max-w-sm leading-relaxed">
            Premier printing house specializing in precision manufacturing and artisanal finishing. Merging tactile excellence with surgical color fidelity for global visionaries.
          </p>}
          {/* @__PURE__ */ <div className="flex items-center gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all duration-300" title="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all duration-300" title="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all duration-300" title="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white transition-all duration-300" title="TikTok">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
          </div>}
        </div>}
        {/* @__PURE__ */ <div className="md:col-span-3 space-y-3">
          {/* @__PURE__ */ <h5
            className="font-label-md text-sm font-bold text-on-surface uppercase tracking-wider">
            Explore
          </h5>}
          {/* @__PURE__ */ <ul className="space-y-2 text-sm font-body-md">
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("home")}
                className="text-on-surface-variant hover:text-secondary transition-colors"
                id="footer-nav-home">
                Services & Gallery
              </button>}
            </li>}
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("story")}
                className="text-on-surface-variant hover:text-secondary transition-colors"
                id="footer-nav-story">
                Our Story
              </button>}
            </li>}
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("booking")}
                className="text-on-surface-variant hover:text-secondary transition-colors font-bold"
                id="footer-nav-booking">
                Book Your Space
              </button>}
            </li>}
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <button
                onClick={() => onNavigate("contact")}
                className="text-on-surface-variant hover:text-secondary transition-colors"
                id="footer-nav-contact">
                Contact Us
              </button>}
            </li>}
          </ul>}
        </div>}
        {/* @__PURE__ */ <div className="md:col-span-3 space-y-3">
          {/* @__PURE__ */ <h5
            className="font-label-md text-sm font-bold text-on-surface uppercase tracking-wider">
            Legal
          </h5>}
          {/* @__PURE__ */ <ul className="space-y-2 text-sm font-body-md">
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <a
                href="#"
                className="text-on-surface-variant hover:text-secondary transition-colors block">
                Sustainability Code
              </a>}
            </li>}
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <a
                href="#"
                className="text-on-surface-variant hover:text-secondary transition-colors block">
                Privacy Strategy
              </a>}
            </li>}
            {/* @__PURE__ */ <li>
              {/* @__PURE__ */ <a
                href="#"
                className="text-on-surface-variant hover:text-secondary transition-colors block">
                Terms of Craft
              </a>}
            </li>}
          </ul>}
        </div>}
        </div>}
      </div>}
      {/* @__PURE__ */ <div
        className="bg-surface-container-low border-t border-outline-variant/10 py-4 text-center">
        {/* @__PURE__ */ <p className="font-caption text-xs md:text-sm text-on-surface-variant">
          © 2024 RICHTECH PRINTING HOUSE. Precision in Every Pixel.
        </p>}
      </div>}
    </footer>
  );
};
export {
  Footer
};
