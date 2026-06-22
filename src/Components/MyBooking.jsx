import React from "react";
import { Calendar, Clock, Layers, FileText, CheckCircle2, Activity, ArrowRight, Printer } from "lucide-react";
const MyBookingsView = ({
  currentUser,
  bookings,
  onNavigate
}) => {
  const userBookings = bookings.filter((b) => b.userEmail === currentUser?.email);
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20";
      case "Approved":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "In Production":
        return "bg-secondary/10 text-secondary border-secondary/20";
      case "Ready for Pickup":
        return "bg-tertiary/10 text-tertiary border-tertiary/20";
      default:
        return "bg-outline/10 text-outline border-outline/20";
    }
  };
  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return (
          /* @__PURE__ */ <Activity size={14} className="animate-pulse" />
        );
      case "Approved":
        return (
          /* @__PURE__ */ <CheckCircle2 size={14} />
        );
      case "In Production":
        return (
          /* @__PURE__ */ <Activity size={14} className="animate-spin" />
        );
      case "Ready for Pickup":
        return (
          /* @__PURE__ */ <CheckCircle2 size={14} className="fill-tertiary text-white" />
        );
      default:
        return null;
    }
  };
  return (
    /* @__PURE__ */ <div
      className="animate-fade-up max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-8">
      {/* @__PURE__ */ <div>
        {/* @__PURE__ */ <h1
          className="font-headline-xl text-3xl sm:text-4xl font-extrabold text-on-surface">
          My Reserved Spaces
        </h1>}
        {/* @__PURE__ */ <p
          className="text-on-surface-variant font-body-md text-sm md:text-base mt-2">
          Monitor active print calibrations and production statuses in real time.
        </p>}
      </div>}
      {userBookings.length === 0 ? /* @__PURE__ */ <div
        className="glass-panel p-12 rounded-2xl ambient-shadow text-center space-y-6 flex flex-col items-center justify-center">
        {/* @__PURE__ */ <div
          className="w-16 h-14 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto">
          {/* @__PURE__ */ <Printer size={32} />}
        </div>}
        {/* @__PURE__ */ <div className="space-y-2">
          {/* @__PURE__ */ <h3 className="font-headline-md text-xl font-bold text-on-surface">
            No Active Sessions
          </h3>}
          {/* @__PURE__ */ <p
            className="font-body-md text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
            You haven't reserved any offset/digital printing spaces or workshop times yet. Ready to experience absolute pixel precision?
          </p>}
        </div>}
        {/* @__PURE__ */ <button
          onClick={() => onNavigate("booking")}
          className="px-8 py-3.5 bg-secondary text-white font-label-md font-bold rounded-lg hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-secondary/10"
          id="empty-bookings-btn-start">
          Create My First Booking
          {/* @__PURE__ */ <ArrowRight size={16} />}
        </button>}
      </div> : /* @__PURE__ */ <div className="space-y-6">
        {userBookings.map((booking) => /* @__PURE__ */ <div
          key={booking.id}
          className="glass-panel p-6 rounded-2xl ambient-shadow border border-white/40 space-y-4 hover:border-secondary/25 transition-all duration-300"
          id={`booking-card-${booking.id}`}>
          {/* @__PURE__ */ <div
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-outline/5 pb-4">
            {/* @__PURE__ */ <div className="space-y-1">
              {/* @__PURE__ */ <span
                className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider block">
                {"Session ID: "}
                {booking.id}
              </span>}
              {/* @__PURE__ */ <h3 className="font-headline-md text-lg font-bold text-on-surface">
                {booking.productType}
              </h3>}
            </div>}
            {/* @__PURE__ */ <div
              className={`py-1.5 px-3 rounded-full border text-xs font-bold flex items-center gap-1.5 self-start ${getStatusColor(booking.status)}`}>
              {getStatusIcon(booking.status)}
              {booking.status}
            </div>}
          </div>}
          {/* @__PURE__ */ <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm font-body-md py-2">
            {/* @__PURE__ */ <div className="flex items-center gap-2.5 text-on-surface-variant">
              {/* @__PURE__ */ <Calendar size={16} className="text-secondary" />}
              {/* @__PURE__ */ <div>
                {/* @__PURE__ */ <span
                  className="text-[10px] text-outline font-bold uppercase tracking-widest block leading-none">
                  Visit Date
                </span>}
                {/* @__PURE__ */ <strong className="text-on-surface text-sm mt-0.5 block">
                  {booking.visitDate}
                </strong>}
              </div>}
            </div>}
            {/* @__PURE__ */ <div className="flex items-center gap-2.5 text-on-surface-variant">
              {/* @__PURE__ */ <Clock size={16} className="text-secondary" />}
              {/* @__PURE__ */ <div>
                {/* @__PURE__ */ <span
                  className="text-[10px] text-outline font-bold uppercase tracking-widest block leading-none">
                  Time Slot
                </span>}
                {/* @__PURE__ */ <strong className="text-on-surface text-sm mt-0.5 block">
                  {booking.preferredTime}
                </strong>}
              </div>}
            </div>}
            {/* @__PURE__ */ <div className="flex items-center gap-2.5 text-on-surface-variant">
              {/* @__PURE__ */ <Layers size={16} className="text-secondary" />}
              {/* @__PURE__ */ <div>
                {/* @__PURE__ */ <span
                  className="text-[10px] text-outline font-bold uppercase tracking-widest block leading-none">
                  Job Dimensions
                </span>}
                {/* @__PURE__ */ <strong className="text-on-surface text-sm mt-0.5 block">
                  {booking.quantity}
                  {"x "}
                  {booking.size}
                </strong>}
              </div>}
            </div>}
          </div>}
          {booking.fileName && /* @__PURE__ */ <div
            className="flex items-center gap-2 p-3 bg-surface-container-low rounded-lg text-xs font-body-md text-on-surface-variant">
            {/* @__PURE__ */ <FileText size={14} className="text-secondary shrink-0" />}
            {/* @__PURE__ */ <span
              className="font-medium mr-1 uppercase text-[10px] text-outline py-0.5 px-1 bg-outline/5 rounded">
              File:
            </span>}
            {/* @__PURE__ */ <span className="truncate max-w-xs font-bold text-on-surface">
              {booking.fileName}
            </span>}
          </div>}
          {/* @__PURE__ */ <div className="flex justify-between items-center pt-2">
            {/* @__PURE__ */ <div className="text-xs font-caption text-on-surface-variant">
              {"Delivery Option: "}
              {/* @__PURE__ */ <strong className="text-on-surface font-semibold">
                {booking.urgency}
              </strong>}
            </div>}
            {/* @__PURE__ */ <div className="text-right">
              {/* @__PURE__ */ <span
                className="text-[10px] text-outline font-bold uppercase tracking-wider block">
                Estimated Fee
              </span>}
              {/* @__PURE__ */ <strong className="text-secondary text-base font-bold">
                $
                {booking.urgency === "Express (Next Day)" ? "75.00" : "40.00"}
              </strong>}
            </div>}
          </div>}
        </div>)}
      </div>}
    </div>
  );
};
export {
  MyBookingsView
};
