'use client';

import React, { useState, useEffect } from 'react';
import { format, addHours, isBefore, startOfDay } from 'date-fns';
import { bookSession } from '../actions/bookSession';

// You would typically install react-day-picker for the calendar UI:
// import { DayPicker } from 'react-day-picker';
// import 'react-day-picker/dist/style.css';

interface Artist {
  id: string;
  name: string;
  specialty?: string;
}

// Mocking available slots for demonstration. In a real app, 
// you would fetch these from an API endpoint that queries the Prisma database.
const MOCK_ARTISTS: Artist[] = [
  { id: '1', name: 'Leo', specialty: 'Fine Line Specialist' },
  { id: '2', name: 'Eliza', specialty: 'Black & Grey Realism' },
  { id: '3', name: 'Kai', specialty: 'Traditional / Japanese' }
];

const AVAILABLE_TIMES = [
  '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'
];

export default function BookingCalendar() {
  const [selectedArtist, setSelectedArtist] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    style: '',
    placement: '',
    referenceNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedArtist || !selectedDate || !selectedTime) {
      setError('Please select an artist, date, and time slot.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Construct exact start and end times
      const [hours, minutes] = selectedTime.split(':');
      const startTime = new Date(selectedDate);
      startTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0);
      
      // Assume a standard session is 2 hours for this example
      const endTime = addHours(startTime, 2);

      const response = await bookSession({
        ...formData,
        artistId: selectedArtist,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
      });

      if (response.success && response.whatsappLink) {
        // Redirect to WhatsApp
        window.location.href = response.whatsappLink;
      } else {
        setError(response.error || 'Failed to book session. Please try again.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Simple calendar rendering function since react-day-picker might not be installed in the environment
  const renderSimpleCalendar = () => {
    if (!selectedArtist) return <p className="text-gray-500 italic">Please select an artist to view their availability.</p>;
    
    return (
      <div className="w-full">
        <label className="block text-sm font-semibold text-gray-800 mb-2">Preferred Date</label>
        <input 
          type="date" 
          className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white text-gray-800"
          min={format(new Date(), 'yyyy-MM-dd')}
          onChange={(e) => setSelectedDate(e.target.value ? new Date(e.target.value) : undefined)}
        />
        {/* If react-day-picker is used:
          <DayPicker 
            mode="single" 
            selected={selectedDate} 
            onSelect={setSelectedDate} 
            disabled={{ before: new Date() }}
            modifiersClassNames={{ selected: 'bg-[#D4AF37] text-white rounded-full' }}
          />
        */}
      </div>
    );
  };

  const renderTimeSlots = () => {
    if (!selectedDate) return null;

    return (
      <div className="mt-4">
        <label className="block text-sm font-semibold text-gray-800 mb-2">Available Times</label>
        <div className="grid grid-cols-3 gap-2">
          {AVAILABLE_TIMES.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => setSelectedTime(time)}
              className={`p-2 border transition-colors ${
                selectedTime === time 
                  ? 'bg-[#D4AF37] text-white border-[#D4AF37]' 
                  : 'bg-white text-gray-700 border-gray-300 hover:border-[#D4AF37]'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-none">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-black uppercase tracking-wider mb-2">Booking System</h2>
        <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
      </div>

      <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Column: Calendar & Artist Selection */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Artist Dropdown</label>
            <select
              className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white text-gray-800"
              value={selectedArtist}
              onChange={(e) => {
                setSelectedArtist(e.target.value);
                setSelectedDate(undefined);
                setSelectedTime('');
              }}
              required
            >
              <option value="" disabled>Select an Artist</option>
              {MOCK_ARTISTS.map(artist => (
                <option key={artist.id} value={artist.id}>{artist.name} - {artist.specialty}</option>
              ))}
            </select>
          </div>

          {renderSimpleCalendar()}
          {renderTimeSlots()}
        </div>

        {/* Right Column: Customer Details */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                name="customerName"
                placeholder="Name"
                value={formData.customerName}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
            <div>
              <input
                type="email"
                name="customerEmail"
                placeholder="Email"
                value={formData.customerEmail}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
          </div>

          <div>
            <input
              type="tel"
              name="customerPhone"
              placeholder="Phone"
              value={formData.customerPhone}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <select
              name="style"
              value={formData.style}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white text-gray-800"
            >
              <option value="" disabled>Style</option>
              <option value="Fine Line">Fine Line</option>
              <option value="Black & Grey">Black & Grey</option>
              <option value="Traditional">Traditional</option>
              <option value="Realism">Realism</option>
            </select>

            <select
              name="placement"
              value={formData.placement}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] bg-white text-gray-800"
            >
              <option value="" disabled>Placement</option>
              <option value="Arm">Arm</option>
              <option value="Leg">Leg</option>
              <option value="Back">Back</option>
              <option value="Chest">Chest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-500 mb-1">Upload Ref</label>
            <input
              type="file"
              className="w-full border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-white hover:file:bg-yellow-600 cursor-pointer"
            />
          </div>

          <div>
            <textarea
              name="referenceNotes"
              placeholder="Additional Notes..."
              value={formData.referenceNotes}
              onChange={handleInputChange}
              rows={3}
              className="w-full border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
          </div>

          {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#D4AF37] hover:bg-yellow-600 text-white font-bold py-4 px-4 uppercase tracking-widest transition-colors mt-4 disabled:opacity-50"
          >
            {isSubmitting ? 'Processing...' : 'Submit & Send via WhatsApp'}
          </button>
        </div>
      </form>
    </div>
  );
}
