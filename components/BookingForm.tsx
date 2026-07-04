'use client';

import React, { useState } from 'react';
import { submitBooking } from '../actions/submitBooking';

const MOCK_ARTISTS = [
  { id: '1', name: 'Leo' },
  { id: '2', name: 'Eliza' },
  { id: '3', name: 'Kai' }
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    phone: '',
    artistId: '',
    date: '',
    style: '',
    placement: '',
    details: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const selectedArtist = MOCK_ARTISTS.find(a => a.id === formData.artistId);
      
      const response = await submitBooking({
        ...formData,
        artistName: selectedArtist?.name,
      });

      if (response.success && response.whatsappLink) {
        window.location.href = response.whatsappLink;
      } else {
        setError(response.error || 'Failed to submit booking.');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white border border-gray-100 p-8 shadow-[0_0_15px_rgba(0,0,0,0.03)]">
      <div className="mb-8 text-center">
        <h3 className="text-xl font-bold text-black uppercase tracking-widest">Booking System</h3>
        <div className="w-12 h-[2px] bg-[#D4AF37] mx-auto mt-2"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input
            type="text"
            name="customerName"
            placeholder="Name"
            value={formData.customerName}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
          <input
            type="email"
            name="customerEmail"
            placeholder="Email"
            value={formData.customerEmail}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>

        {/* Row 3 */}
        <div>
          <select
            name="artistId"
            value={formData.artistId}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
          >
            <option value="" disabled>Artist Dropdown</option>
            {MOCK_ARTISTS.map(artist => (
              <option key={artist.id} value={artist.id}>{artist.name}</option>
            ))}
          </select>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <select
            name="style"
            value={formData.style}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
          >
            <option value="" disabled>Style</option>
            <option value="Fine Line">Fine Line</option>
            <option value="Black & Grey Realism">Black & Grey Realism</option>
            <option value="Traditional / Japanese">Traditional / Japanese</option>
            <option value="Color">Color</option>
          </select>

          <select
            name="placement"
            value={formData.placement}
            onChange={handleInputChange}
            required
            className="w-full border border-gray-200 p-3 text-xs text-gray-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
          >
            <option value="" disabled>Placement</option>
            <option value="Arm">Arm</option>
            <option value="Leg">Leg</option>
            <option value="Back">Back</option>
            <option value="Chest">Chest</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Row 5 */}
        <div className="relative border border-gray-200 p-3 text-xs flex justify-between items-center">
          <span className="text-gray-400">Upload Ref</span>
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
          </svg>
        </div>

        {/* Row 6 Details */}
        <div>
          <textarea
            name="details"
            placeholder="Additional Notes..."
            value={formData.details}
            onChange={handleInputChange}
            rows={3}
            required
            className="w-full border border-gray-200 p-3 text-xs focus:outline-none focus:border-[#D4AF37] transition-colors"
          />
        </div>

        {error && <p className="text-red-500 text-xs text-center">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#D4AF37] hover:bg-yellow-600 text-white font-bold py-3 px-4 text-xs uppercase tracking-widest transition-colors mt-2"
        >
          {isSubmitting ? 'Processing...' : 'Submit & Send via WhatsApp'}
        </button>
      </form>
    </div>
  );
}
