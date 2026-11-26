import React from 'react';

export default function ContactSection() {
  const defaultMessage = encodeURIComponent("Hi Anya Furniture, I'd like to inquire about your furniture collections.");
  
  return (
    <section id="contact" className="bg-[#F1E7D7] py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-[2rem] border border-[#493B31]/10 bg-[#E8DCCB] p-8 text-[#493B31] shadow-[0_24px_70px_rgba(28,20,16,.10)] sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <span className="text-xs uppercase tracking-[0.35em] text-[#A2774F]">Visit us</span>
              <h2 className="mt-4 text-4xl font-cormorant text-ink">Ready to bring a collection home?</h2>
              <p className="mt-4 leading-relaxed text-[#6D6259]">Visit our showroom in Addis Ababa or message us directly to reserve a piece, check availability, or request a consultation.</p>
            </div>
            <div className="space-y-4 text-[#6D6259]">
              <p><strong className="text-ink">Address</strong><br/>Figa Around Traffic Light, Addis Ababa</p>
              <p><strong className="text-ink">Phone</strong><br/><a href="tel:+251910071639" className="text-[#805C3D]">+251910071639</a></p>
              <p><strong className="text-ink">WhatsApp</strong><br/><a href={`https://wa.me/251910071639?text=${defaultMessage}`} target="_blank" rel="noopener noreferrer" className="text-[#805C3D]">Chat on WhatsApp</a></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
