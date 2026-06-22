import React, { useState, useRef } from "react";
import { TIME_SLOTS, PAPER_TYPES, PRODUCT_CATALOG } from "../data";
import {
  User as UserIcon,
  Calendar,
  Clock,
  Printer,
  Coins,
  UploadCloud,
  FileText,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
const BookingWizard = ({
  currentUser,
  onNavigate,
  onBookingSubmit
}) => {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [visitDate, setVisitDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [paperTypeId, setPaperTypeId] = useState(PAPER_TYPES[0].id);
  const [productType, setProductType] = useState("Business Card");
  const [quantity, setQuantity] = useState(100);
  const [size, setSize] = useState("Standard");
  const [colorType, setColorType] = useState("Full CMYK");
  const [file, setFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [urgency, setUrgency] = useState("Standard (3-5 Days)");
  const fileInputRef = useRef(null);
  const productPriceItem = PRODUCT_CATALOG.find((p) => p.type === productType);
  const baseCost = productPriceItem ? productPriceItem.basePrice * quantity : 0;
  const paperPremium = paperTypeId === "cotton" ? 40 : paperTypeId === "linen" ? 20 : 0;
  const urgencyFee = urgency === "Express (Next Day)" ? 35 : 0;
  const totalEstimatedCost = baseCost + paperPremium + urgencyFee;
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const handleDragLeave = () => {
    setIsDragOver(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };
  const handleNext = () => {
    if (step < 4) {
      setStep((prev) => prev + 1);
    }
  };
  const handlePrev = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      onNavigate("auth");
      return;
    }
    onBookingSubmit({
      userEmail: email,
      userName: fullName,
      userPhone: phone,
      visitDate: visitDate || (/* @__PURE__ */ (new Date())).toISOString().split("T")[0],
      preferredTime,
      productType,
      quantity,
      size,
      colorType,
      fileName: file ? file.name : "Corporate_Identity_Approved.pdf",
      urgency
    });
    onNavigate("history");
  };
  return (
    /* @__PURE__ */ <div className="animate-fade-up max-w-3xl mx-auto px-4 md:px-8 pt-4 pb-4 md:pt-8 md:pb-8">
      {/* @__PURE__ */ <div className="flex items-center justify-between mb-8">
        {/* @__PURE__ */ <div className="flex gap-2" id="wizard-step-stepper-dots">
          {[1, 2, 3, 4].map((i) => /* @__PURE__ */ <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? "w-8 bg-secondary" : "w-2 bg-outline/25"}`} />)}
        </div>}
        {/* @__PURE__ */ <span className="text-xs font-caption text-outline uppercase font-semibold">
          {"Step "}
          {step}
          {" of 4"}
        </span>}
      </div>}
      {/* @__PURE__ */ <h1
        className="font-headline-xl text-3xl sm:text-4xl font-extrabold text-on-surface mb-8">
        Book Your Space
      </h1>}
      {/* @__PURE__ */ <form onSubmit={handleFormSubmit} className="space-y-6">
        {/* @__PURE__ */ <AnimatePresence mode="wait">
          {step === 1 && /* @__PURE__ */ <motion.section
            key="step1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6">
            {/* @__PURE__ */ <div className="glass-panel p-6 rounded-xl ambient-shadow space-y-6">
              {/* @__PURE__ */ <div className="flex items-center gap-3">
                {/* @__PURE__ */ <div
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  {/* @__PURE__ */ <UserIcon size={18} />}
                </div>}
                {/* @__PURE__ */ <h2 className="font-headline-md text-xl font-bold text-on-surface">
                  Personal Info
                </h2>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Full Name
                </label>}
                {/* @__PURE__ */ <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all focus:border-secondary font-body-md"
                  placeholder="Enter your name"
                  required={true} />}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Email Address
                </label>}
                {/* @__PURE__ */ <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all focus:border-secondary font-body-md"
                  placeholder="email@example.com"
                  required={true} />}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Phone Number
                </label>}
                {/* @__PURE__ */ <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all focus:border-secondary font-body-md"
                  placeholder="+1 (555) 000-0000"
                  required={true} />}
              </div>}
            </div>}
          </motion.section>}
          {step === 2 && /* @__PURE__ */ <motion.section
            key="step2"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6">
            {/* @__PURE__ */ <div className="glass-panel p-6 rounded-xl ambient-shadow space-y-6">
              {/* @__PURE__ */ <div className="flex items-center gap-3">
                {/* @__PURE__ */ <div
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  {/* @__PURE__ */ <Calendar size={18} />}
                </div>}
                {/* @__PURE__ */ <h2 className="font-headline-md text-xl font-bold text-on-surface">
                  Booking Schedule
                </h2>}
              </div>}
              {/* @__PURE__ */ <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Visit Date
                  </label>}
                  {/* @__PURE__ */ <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all font-body-md"
                    required={true} />}
                </div>}
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Preferred Time Slot
                  </label>}
                  {/* @__PURE__ */ <div className="relative">
                    {/* @__PURE__ */ <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all appearance-none font-body-md pr-10">
                      {TIME_SLOTS.map((slot) => /* @__PURE__ */ <option key={slot} value={slot}>
                        {slot}
                      </option>)}
                    </select>}
                    {/* @__PURE__ */ <Clock
                      size={16}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant pointer-events-none" />}
                  </div>}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-3">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Select Tactile Premium Paper Stock
                </label>}
                {/* @__PURE__ */ <div className="grid grid-cols-1 gap-3">
                  {PAPER_TYPES.map((paper) => /* @__PURE__ */ <label
                    key={paper.id}
                    className={`flex items-start justify-between p-4 border rounded-xl cursor-pointer hover:border-secondary transition-all ${paperTypeId === paper.id ? "bg-secondary/5 border-secondary shadow-sm shadow-secondary/5" : "border-outline-variant bg-white/40"}`}>
                    {/* @__PURE__ */ <div className="space-y-0.5">
                      {/* @__PURE__ */ <span className="font-label-md text-sm font-bold text-on-surface block">
                        {paper.name}
                        {" ("}
                        {paper.weightGsm}
                        {" GSM)"}
                      </span>}
                      {/* @__PURE__ */ <span className="font-body-md text-xs text-on-surface-variant block">
                        {paper.description}
                      </span>}
                    </div>}
                    {/* @__PURE__ */ <input
                      type="radio"
                      name="paperType"
                      value={paper.id}
                      checked={paperTypeId === paper.id}
                      onChange={() => setPaperTypeId(paper.id)}
                      className="mt-1 text-secondary focus:ring-secondary" />}
                  </label>)}
                </div>}
              </div>}
            </div>}
          </motion.section>}
          {step === 3 && /* @__PURE__ */ <motion.section
            key="step3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6">
            {/* @__PURE__ */ <div className="glass-panel p-6 rounded-xl ambient-shadow space-y-6">
              {/* @__PURE__ */ <div className="flex items-center gap-3">
                {/* @__PURE__ */ <div
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  {/* @__PURE__ */ <Printer size={18} />}
                </div>}
                {/* @__PURE__ */ <h2 className="font-headline-md text-xl font-bold text-on-surface">
                  Printing Specifications
                </h2>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Product Type
                </label>}
                {/* @__PURE__ */ <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all">
                  {PRODUCT_CATALOG.map((item) => /* @__PURE__ */ <option key={item.type} value={item.type}>
                    {item.type}
                  </option>)}
                </select>}
              </div>}
              {/* @__PURE__ */ <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Quantity (units)
                  </label>}
                  {/* @__PURE__ */ <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all font-body-md"
                    min={1}
                    required={true} />}
                </div>}
                {/* @__PURE__ */ <div className="space-y-2">
                  {/* @__PURE__ */ <label
                    className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                    Size Template
                  </label>}
                  {/* @__PURE__ */ <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full bg-surface-container-low border-b border-outline-variant p-3.5 rounded-t-lg transition-all">
                    {/* @__PURE__ */ <option value="Standard">
                      Standard Size
                    </option>}
                    {/* @__PURE__ */ <option value="A4">
                      A4 Page (8.3" x 11.7")
                    </option>}
                    {/* @__PURE__ */ <option value="A3">
                      A3 Page (11.7" x 16.5")
                    </option>}
                    {/* @__PURE__ */ <option value="Custom">
                      Custom Framing
                    </option>}
                  </select>}
                </div>}
              </div>}
              {/* @__PURE__ */ <div className="space-y-3">
                {/* @__PURE__ */ <label
                  className="font-label-md text-xs text-on-surface-variant block font-bold uppercase tracking-wider">
                  Chromacity/Color Type
                </label>}
                {/* @__PURE__ */ <div className="flex gap-4">
                  {/* @__PURE__ */ <label
                    className={`flex-1 text-center border rounded-xl p-4 cursor-pointer hover:border-secondary transition-all ${colorType === "Full CMYK" ? "bg-secondary/5 border-secondary font-bold text-secondary" : "border-outline-variant bg-white/40 text-on-surface"}`}>
                    {/* @__PURE__ */ <input
                      type="radio"
                      name="colorType"
                      checked={colorType === "Full CMYK"}
                      onChange={() => setColorType("Full CMYK")}
                      className="hidden" />}
                    {/* @__PURE__ */ <span className="font-label-md text-sm">
                      Full Ink CMYK
                    </span>}
                  </label>}
                  {/* @__PURE__ */ <label
                    className={`flex-1 text-center border rounded-xl p-4 cursor-pointer hover:border-secondary transition-all ${colorType === "B&W" ? "bg-secondary/5 border-secondary font-bold text-secondary" : "border-outline-variant bg-white/40 text-on-surface"}`}>
                    {/* @__PURE__ */ <input
                      type="radio"
                      name="colorType"
                      checked={colorType === "B&W"}
                      onChange={() => setColorType("B&W")}
                      className="hidden" />}
                    {/* @__PURE__ */ <span className="font-label-md text-sm">
                      Rich Black & White
                    </span>}
                  </label>}
                </div>}
              </div>}
            </div>}
          </motion.section>}
          {step === 4 && /* @__PURE__ */ <motion.section
            key="step4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6">
            {/* @__PURE__ */ <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`glass-panel p-8 rounded-xl border-dashed border-2 flex flex-col items-center justify-center text-center group cursor-pointer transition-all duration-300 ${isDragOver ? "border-secondary bg-secondary/5 scale-95" : "border-outline-variant hover:border-secondary"}`}>
              {/* @__PURE__ */ <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.ai,.psd,.png,.jpg,.jpeg"
                className="hidden" />}
              {file ? /* @__PURE__ */ <div className="space-y-2 animate-fade-up">
                {/* @__PURE__ */ <span
                  className="w-14 h-14 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mx-auto mb-2">
                  {/* @__PURE__ */ <FileText size={28} />}
                </span>}
                {/* @__PURE__ */ <p className="font-label-md text-sm font-bold text-on-surface">
                  {file.name}
                </p>}
                {/* @__PURE__ */ <p className="font-caption text-xs text-tertiary font-medium">
                  {(file.size / (1024 * 1024)).toFixed(2)}
                  {" MB \u2022 Selected and Ready"}
                </p>}
                {/* @__PURE__ */ <span
                  className="inline-block px-3 py-1 bg-tertiary/10 text-tertiary rounded-full text-[10px] font-black uppercase mt-2">
                  Change Artwork File
                </span>}
              </div> : /* @__PURE__ */ <div className="space-y-2">
                {/* @__PURE__ */ <span
                  className="w-14 h-14 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-2 transition-transform duration-300 group-hover:-translate-y-1">
                  {/* @__PURE__ */ <UploadCloud size={28} />}
                </span>}
                {/* @__PURE__ */ <p className="font-label-md text-sm font-bold text-on-surface">
                  Upload Your Artwork
                </p>}
                {/* @__PURE__ */ <p className="font-caption text-xs text-outline leading-normal">
                  {"Drag and drop here, or "}
                  {/* @__PURE__ */ <strong className="text-secondary hover:underline">
                    browse files
                  </strong>}
                </p>}
                {/* @__PURE__ */ <p className="text-[10px] font-caption text-outline-variant pt-1 font-bold">
                  PDF, AI, or High-Res Images up to 50MB
                </p>}
              </div>}
            </div>}
            {/* @__PURE__ */ <div className="glass-panel p-6 rounded-xl ambient-shadow space-y-4">
              {/* @__PURE__ */ <div className="flex items-center gap-3">
                {/* @__PURE__ */ <div
                  className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  {/* @__PURE__ */ <Coins size={18} />}
                </div>}
                {/* @__PURE__ */ <h2 className="font-headline-md text-xl font-bold text-on-surface">
                  Urgency & Shipping
                </h2>}
              </div>}
              {/* @__PURE__ */ <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* @__PURE__ */ <label
                  className={`flex items-start justify-between p-4 border rounded-xl cursor-pointer hover:border-secondary transition-all ${urgency === "Standard (3-5 Days)" ? "bg-secondary/5 border-secondary shadow-sm shadow-secondary/5" : "border-outline-variant bg-white/40"}`}>
                  {/* @__PURE__ */ <div className="space-y-0.5">
                    {/* @__PURE__ */ <span className="font-label-md text-sm font-bold text-on-surface block">
                      Standard Production
                    </span>}
                    {/* @__PURE__ */ <span className="font-body-md text-xs text-on-surface-variant block">
                      完成 3-5 days • Free Studio Pickup
                    </span>}
                  </div>}
                  {/* @__PURE__ */ <input
                    type="radio"
                    name="urgency"
                    checked={urgency === "Standard (3-5 Days)"}
                    onChange={() => setUrgency("Standard (3-5 Days)")}
                    className="mt-1 text-secondary focus:ring-secondary" />}
                </label>}
                {/* @__PURE__ */ <label
                  className={`flex items-start justify-between p-4 border rounded-xl cursor-pointer hover:border-secondary transition-all ${urgency === "Express (Next Day)" ? "bg-secondary/5 border-secondary shadow-sm shadow-secondary/5" : "border-outline-variant bg-white/40"}`}>
                  {/* @__PURE__ */ <div className="space-y-0.5">
                    {/* @__PURE__ */ <span className="font-label-md text-sm font-bold text-on-surface block">
                      Priority Production
                    </span>}
                    {/* @__PURE__ */ <span className="font-body-md text-xs text-on-surface-variant block">
                      完成 1 day! • Priority shipping (+$35.00)
                    </span>}
                  </div>}
                  {/* @__PURE__ */ <input
                    type="radio"
                    name="urgency"
                    checked={urgency === "Express (Next Day)"}
                    onChange={() => setUrgency("Express (Next Day)")}
                    className="mt-1 text-secondary focus:ring-secondary" />}
                </label>}
              </div>}
            </div>}
          </motion.section>}
        </AnimatePresence>}

        {/* @__PURE__ */ <div className="flex gap-4 pt-4">
          {step > 1 && /* @__PURE__ */ <button
            type="button"
            onClick={handlePrev}
            className="flex-1 py-4 bg-white border border-secondary text-secondary font-label-md font-bold rounded-lg hover:bg-secondary/5 hover:scale-[1.01] active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
            id="wizard-btn-prev">
            {/* @__PURE__ */ <ChevronLeft size={16} />}
            Back
          </button>}
          {step < 4 ? /* @__PURE__ */ <button
            type="button"
            onClick={handleNext}
            className="flex-1 py-4 bg-secondary text-white font-label-md font-bold rounded-lg hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 shadow-md shadow-secondary/10"
            id="wizard-btn-continue">
            Continue
            {/* @__PURE__ */ <ChevronRight size={16} />}
          </button> : /* @__PURE__ */ <button
            type="submit"
            className="flex-1 py-4 bg-secondary text-white font-label-md font-bold rounded-lg hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-secondary/15"
            id="wizard-btn-submit">
            {/* @__PURE__ */ <CheckCircle size={18} />}
            Reserve Printing Session
          </button>}
        </div>}
      </form>}
    </div>
  );
};
export {
  BookingWizard
};
