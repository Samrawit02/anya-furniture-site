import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function Catalog({ onOpenDetail, filter, setFilter }) {
  const [search, setSearch] = useState('');
  const filters = ['all', 'sofas', 'dining', 'tables', 'storage', 'bedroom'];
  const searchLower = search.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = filter === 'all' || p.category === filter;
    const matchesSearch = searchLower === '' ||
      p.name.toLowerCase().includes(searchLower) ||
      p.desc.toLowerCase().includes(searchLower) ||
      p.category.toLowerCase().includes(searchLower);
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-[#EFE6DA] py-20 sm:py-28" id="catalog">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.35em] text-[#A2774F]">The collection</span>
              <h2 className="mt-3 text-4xl font-cormorant text-ink sm:text-5xl">Browse the catalog</h2>
              <p className="mt-3 max-w-md text-[#6D6259]">A selection of pieces available for viewing at our Addis Ababa showroom.</p>
            </div>
            <label className="w-full md:w-80">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search furniture, materials, or categories"
                className="w-full rounded-full border border-[#493B31]/20 bg-white/80 px-4 py-3 text-sm text-ink placeholder:text-[#817567] focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            {filters.map(f => (
              <button
                key={f}
                className={`${filter === f ? 'bg-gold text-ink' : 'border border-[#493B31]/20 text-[#493B31] hover:border-gold'} rounded-full px-4 py-2 text-sm transition`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All Pieces' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#493B31]/15 bg-white/50 p-10 text-center text-[#6D6259]">No pieces match your search. Try another term or category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="prodGrid">
            {filteredProducts.map((p, i) => (
              <ProductCard key={i} p={p} onOpen={onOpenDetail} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
