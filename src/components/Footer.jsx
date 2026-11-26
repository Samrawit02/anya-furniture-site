import React from 'react';

export default function Footer({ onFilterChange }) {
  const categories = [
    { label: 'Sofas & Chairs', value: 'sofas' },
    { label: 'Dining', value: 'dining' },
    { label: 'Tables', value: 'tables' },
    { label: 'Storage', value: 'storage' },
    { label: 'Bedroom', value: 'bedroom' }
  ];

  const defaultMessage = encodeURIComponent("Hi Anya Furniture, I'd like to inquire about your furniture collections.");

  return (
    <footer className="bg-[#E8DCCB] py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 gap-8 border-b border-[#493B31]/15 pb-8 md:grid-cols-4">
          <div>
            <a href="#top" aria-label="Anya Furniture — Home" style={{ display:'inline-block', marginBottom:18 }}>
              <img src="/img/logo-gold.png" alt="Anya Furniture" style={{ height:72, width:'auto' }} />
            </a>
            <p style={{ fontSize:'0.88rem', color:'#6D6259', lineHeight:1.8 }}>
              Imported luxury furniture from China and Turkey,<br />curated for homes in Addis Ababa.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm uppercase text-[#805C3D]">Explore</h4>
            <a href="#collections" className="block text-[#493B31]">Collections</a>
            <a href="#catalog" className="block text-[#493B31]">Catalog</a>
            <a href="#why" className="block text-[#493B31]">Why Anya</a>
          </div>
          <div>
            <h4 className="mb-3 text-sm uppercase text-[#805C3D]">Categories</h4>
            {categories.map(cat => (
              <button
                key={cat.value}
                onClick={() => {
                  onFilterChange(cat.value);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block text-left text-[#493B31] transition hover:text-[#805C3D]"
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div>
            <h4 className="mb-3 text-sm uppercase text-[#805C3D]">Visit</h4>
            <p className="text-[#493B31]">Figa Around Traffic Light, Addis Ababa<br/>Open daily, 9:00–19:00</p>
            <a href="tel:+251910071639" className="mt-2 block text-[#493B31]">+251910071639</a>
            <a href={`https://wa.me/251910071639?text=${defaultMessage}`} target="_blank" rel="noopener noreferrer" className="block text-[#493B31] transition hover:text-[#805C3D]">WhatsApp Us</a>
          </div>
        </div>
        <div className="flex items-center justify-between pt-6 text-sm text-[#6D6259]">
          <span>© 2026 Anya Furniture. All rights reserved.</span>
          <span>Designed for Anya Furniture, Addis Ababa</span>
        </div>
      </div>
    </footer>
  );
}
