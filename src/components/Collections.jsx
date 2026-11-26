import React from 'react';

export default function Collections({ setFilter }) {
  const collections = [
    { category: 'sofas', label: 'Living Room', title: 'Sofas & Lounge Chairs', image: '/img/sofa-ivory-curved.jpg', alt: 'Living room collection', text: 'Modern sofa silhouettes and tactile lounge pieces for elegant living spaces.' },
    { category: 'dining', label: 'Dining', title: 'Tables & Seating', image: '/img/dining-table-black-oak.jpg', alt: 'Dining collection', text: 'Statement dining sets designed for intimate meals and refined entertaining.' },
    { category: 'bedroom', label: 'Bedroom', title: 'Beds & Seating', image: '/img/wingback-cream-walnut.jpg', alt: 'Bedroom collection', text: 'Soft, sculptural bedroom pieces that feel luxurious and comfortable.' }
  ];
  const openCollection = (category) => {
    setFilter(category);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="collections" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.35em] text-[#A2774F]">Shop by room</span>
          <h2 className="mt-4 text-4xl font-cormorant text-ink sm:text-5xl">Find your piece.</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#6D6259]">Discover considered furniture for living rooms, dining spaces, and bedrooms across Addis Ababa.</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map(collection => (
            <button
              key={collection.category}
              type="button"
              onClick={() => openCollection(collection.category)}
              className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] text-left shadow-[0_18px_50px_rgba(28,20,16,.12)]"
            >
              <img
                src={collection.image}
                alt={collection.alt}
                className="room-image h-full w-full object-cover transition-[transform,filter] duration-700 group-hover:scale-[1.06] group-hover:brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-ivory">
                <span className="text-xs uppercase tracking-[0.28em] text-goldLight">{collection.label}</span>
                <h3 className="mt-2 text-2xl font-cormorant">{collection.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/90">{collection.text}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
