import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Catalog from './components/Catalog';
import WhySection from './components/WhySection';
import ContactSection from './components/ContactSection';
import DetailModal from './components/DetailModal';
import Footer from './components/Footer';

export default function App() {
  const [detail, setDetail] = useState(null);
  const [filter, setFilter] = useState('all');

  return (
    <div>
      <Header />
      <main id="top">
        <Hero />
        <Collections setFilter={setFilter} />
        <Catalog onOpenDetail={setDetail} filter={filter} setFilter={setFilter} />
        <WhySection />
        <ContactSection />
      </main>

      {detail && <DetailModal product={detail} onClose={() => setDetail(null)} />}

      <Footer onFilterChange={setFilter} />
      <a
        href="https://wa.me/251910071639?text=Hi%20Anya%20Furniture%2C%20I%27d%20like%20to%20inquire%20about%20a%20piece."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#B8895E] px-5 py-3 text-sm font-semibold text-[#1C1410] shadow-[0_12px_35px_rgba(28,20,16,.35)] transition hover:-translate-y-1 md:bottom-6 md:right-6"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.5 11.6a8.4 8.4 0 0 1-12.5 7.3L3 20.2l1.4-4.8a8.4 8.4 0 1 1 16.1-3.8Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 8.2c.3-.6.5-.6.8-.6h.5c.2 0 .3.1.4.4l.6 1.5c.1.3 0 .5-.1.7l-.5.6c-.2.2-.1.4 0 .6.6 1.1 1.5 2 2.6 2.6.2.1.4.2.6 0l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.2.6-2 .4-1.1-.2-2.5-.8-3.8-2.1-1.1-1.1-1.9-2.4-2.1-3.4-.2-.8 0-1.8.6-2.6Z" fill="currentColor" />
        </svg>
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </div>
  );
}
