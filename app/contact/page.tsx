'use client';

import React, { useState, FormEvent } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const waNumber = '6282111445704';
    const text = `
*New Contact Message from Golden Yellow Tattoo*

*Name:* ${form.name}
*Email:* ${form.email}
*Phone:* ${form.phone}
*Subject:* ${form.subject || '-'}
*Message:*
${form.message || '-'}
    `.trim();

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-[#f4efed]">
      {/* Hero Banner */}
      <section className="relative py-24 md:py-28 bg-[#0f0b0a] border-b border-[#C4BCB3]/30 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
          <span className="text-[7rem] md:text-[14rem] font-serif font-bold text-[#F5EFE6] leading-none">
            HELLO
          </span>
        </div>

        <div className="container mx-auto px-4 lg:px-12 text-center relative z-10">
          <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#F5EFE6]/50 mb-6 font-sans">
            Let's Start a Conversation
          </p>
          <h1 className="text-[2.8rem] md:text-[4rem] lg:text-[5rem] font-serif font-bold text-[#F5EFE6] tracking-tight leading-none">
            GET IN <span className="italic font-normal">Touch</span>
          </h1>
          <p className="text-base md:text-lg font-serif font-medium text-[#F5EFE6]/60 mt-6 max-w-xl mx-auto leading-relaxed">
            We'd love to hear from you. Whether you have a question, a project in mind, or simply want to say hello.
          </p>
        </div>
      </section>

      {/* Contact Info Cards + Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left — Contact Info */}
            <div className="w-full lg:w-[40%]">
              <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1a1512]/40 mb-4 font-sans">
                Reach Out
              </p>
              <h2 className="text-[1.5rem] md:text-[1.8rem] font-serif font-bold text-[#1a1512] leading-tight mb-8">
                We're here <span className="italic font-normal">to help.</span>
              </h2>

              {/* Info Items */}
              <div className="space-y-8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#1a1512]/15 text-[#1a1512]/60 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-2 font-sans">
                      Visit the Studio
                    </h4>
                    <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 leading-relaxed">
                      Jl. Sunset Road No. 88<br />
                      Seminyak, Kuta<br />
                      Bali 80361, Indonesia
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#1a1512]/15 text-[#1a1512]/60 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-2 font-sans">
                      Call Us
                    </h4>
                    <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 mb-1">
                      +62 361 1234 5678
                    </p>
                    <p className="text-[10px] font-sans text-[#1a1512]/35">
                      Mon–Sat, 10:00 – 19:00 WITA
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#1a1512]/15 text-[#1a1512]/60 flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-2 font-sans">
                      WhatsApp
                    </h4>
                    <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 mb-1">
                      +62 821-1144-5704
                    </p>
                    <a
                      href="https://wa.me/6282111445704"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] hover:text-[#D4AF37] transition-colors inline-block mt-1 font-sans border-b border-[#ba8426]/30 hover:border-[#ba8426] pb-0.5"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-[#1a1512]/15 text-[#1a1512]/60 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512] mb-2 font-sans">
                      Email
                    </h4>
                    <p className="text-[12px] md:text-[13px] font-sans text-[#1a1512]/55 mb-1">
                      hello@goldenyellowtattoo.com
                    </p>
                    <a
                      href="mailto:hello@goldenyellowtattoo.com"
                      className="text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#ba8426] hover:text-[#D4AF37] transition-colors inline-block mt-1 font-sans border-b border-[#ba8426]/30 hover:border-[#ba8426] pb-0.5"
                    >
                      Send Email
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className="w-full lg:w-[60%]">
              <div className="bg-white border border-[#C4BCB3]/30 p-6 md:p-10 shadow-sm">
                <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#1a1512]/40 mb-4 font-sans">
                  Send a Message
                </p>
                <h3 className="text-[1.3rem] md:text-[1.5rem] font-serif font-bold text-[#1a1512] mb-8 leading-tight">
                  Tell us about <span className="italic font-normal">your vision.</span>
                </h3>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/40 px-4 py-3.5 text-[12px] md:text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/30 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/40 px-4 py-3.5 text-[12px] md:text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/30 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                      Phone (WhatsApp preferred)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+62 812 3456 7890"
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/40 px-4 py-3.5 text-[12px] md:text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/30 focus:outline-none focus:border-[#ba8426]/50 transition-colors"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full bg-[#faf8f6] border border-[#C4BCB3]/40 px-4 py-3.5 text-[12px] md:text-[13px] font-sans text-[#1a1512] focus:outline-none focus:border-[#ba8426]/50 transition-colors appearance-none pr-10"
                      >
                        <option value="" className="text-[#1a1512]/40">Select a topic</option>
                        <option value="consultation" className="text-[#1a1512]">Book a Consultation</option>
                        <option value="custom-design" className="text-[#1a1512]">Custom Tattoo Design</option>
                        <option value="cover-up" className="text-[#1a1512]">Cover-Up Inquiry</option>
                        <option value="collaboration" className="text-[#1a1512]">Artist Collaboration</option>
                        <option value="general" className="text-[#1a1512]">General Inquiry</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-[#1a1512]/30">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[10px] font-extrabold tracking-[0.15em] uppercase text-[#1a1512]/50 mb-2 font-sans">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your idea, preferred placement, size, and any reference images you may have..."
                      className="w-full bg-[#faf8f6] border border-[#C4BCB3]/40 px-4 py-3.5 text-[12px] md:text-[13px] font-sans text-[#1a1512] placeholder:text-[#1a1512]/30 focus:outline-none focus:border-[#ba8426]/50 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map / Hours Section */}
      <section className="py-16 md:py-24 bg-[#0f0b0a] border-y border-[#F5EFE6]/10">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
            {/* Hours */}
            <div className="w-full lg:w-1/2">
              <p className="text-[10px] font-extrabold tracking-[0.3em] uppercase text-[#F5EFE6]/40 mb-4 font-sans">
                Studio Hours
              </p>
              <h3 className="text-[1.3rem] md:text-[1.5rem] font-serif font-bold text-[#F5EFE6] mb-8 leading-tight">
                When to <span className="italic font-normal">visit us.</span>
              </h3>

              <div className="space-y-4">
                {[
                  { day: 'Monday — Friday', hours: '10:00 – 19:00' },
                  { day: 'Saturday', hours: '10:00 – 17:00' },
                  { day: 'Sunday & Public Holidays', hours: 'Closed' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-baseline justify-between border-b border-[#F5EFE6]/10 pb-3"
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#F5EFE6] font-sans">
                      {item.day}
                    </span>
                    <span className="text-[12px] font-medium font-sans text-[#F5EFE6]/60">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-sans text-[#F5EFE6]/40 mt-6 leading-relaxed">
                Walk-ins welcome based on availability. We highly recommend booking a consultation in advance to ensure your preferred time slot.
              </p>
            </div>

            {/* Google Maps */}
            <div className="w-full lg:w-1/2">
              <iframe
                src="https://www.google.com/maps?q=Golden+Yellow+Tattoo+Seminyak+Bali&output=embed"
                width="100%"
                height="100%"
                className="w-full aspect-[4/3] border-0 min-h-[300px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Golden Yellow Tattoo Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Final CTA */}
      <section className="py-16 md:py-24 text-center">
        <div className="container mx-auto px-4 lg:px-12">
          <svg className="w-8 h-8 mx-auto mb-6 text-[#ba8426]/30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p className="text-[1.2rem] md:text-[1.5rem] font-serif italic font-normal text-[#1a1512]/60 max-w-md mx-auto leading-relaxed">
            &ldquo;Every great tattoo begins with a conversation. Let's start yours.&rdquo;
          </p>
          <a
            href="/booking"
            className="inline-block mt-8 bg-[#ba8426] hover:bg-[#D4AF37] text-white text-[11px] md:text-[12px] font-extrabold uppercase tracking-[0.2em] py-4 px-10 transition-colors font-sans"
          >
            Book a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}