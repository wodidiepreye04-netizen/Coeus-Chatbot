
import React, { useState } from 'react';

interface BookingPageProps {
  onBack: () => void;
  onConfirm: () => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({ onBack, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isBooked, setIsBooked] = useState(false);

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      setIsBooked(true);
      setTimeout(() => onConfirm(), 2000);
    }
  };

  if (isBooked) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center animate-bounce">
          <svg className="w-10 h-10 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-teal-900">Session Confirmed!</h2>
        <p className="text-teal-800/60 text-sm">We've reserved your spot. You'll receive a magic link via email shortly.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full p-8 bg-[#F0FDF4]/30">
      <button onClick={onBack} className="self-start text-teal-600 hover:text-teal-800 flex items-center mb-8 text-sm font-semibold">
        <svg className="w-5 h-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <div className="flex-1 space-y-8">
        <div>
          <h2 className="text-3xl font-extrabold text-teal-900 mb-2">Book a <span className="text-teal-500">Session</span></h2>
          <p className="text-teal-900/40 text-xs font-bold uppercase tracking-widest">Connect with a Human Practitioner</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-teal-900/30 uppercase tracking-[0.2em] ml-2">Select Date</label>
            <input 
              type="date" 
              className="w-full p-5 bg-white border border-teal-50 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-teal-100/50 text-teal-900"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-teal-900/30 uppercase tracking-[0.2em] ml-2">Available Slots</label>
            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map(time => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`p-4 rounded-xl text-xs font-bold transition-all border ${
                    selectedTime === time 
                    ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20 scale-105' 
                    : 'bg-white text-teal-900 border-teal-50 hover:border-teal-200'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={handleBooking}
        disabled={!selectedDate || !selectedTime}
        className={`w-full py-5 rounded-3xl font-bold shadow-xl transition-all active:scale-[0.98] ${
          selectedDate && selectedTime 
          ? 'bg-teal-600 text-white shadow-teal-600/20' 
          : 'bg-teal-50 text-teal-200 cursor-not-allowed shadow-none'
        }`}
      >
        Confirm Booking
      </button>
    </div>
  );
};
