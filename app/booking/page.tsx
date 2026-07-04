import React from 'react';
import BookingForm from '../../components/BookingForm';

export const metadata = {
  title: 'Book a Session | Golden Yellow Tattoo',
  description: 'Book your tattoo session with Golden Yellow Tattoo studio. Choose your artist, style, and preferred date.',
};

export default function BookingPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase tracking-widest mb-4">
            Book Your Session
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fill out the form below to request a booking. Our system will format your details and redirect you to WhatsApp to complete your reservation with our admin team.
          </p>
        </div>

        <BookingForm />
      </div>
    </div>
  );
}
