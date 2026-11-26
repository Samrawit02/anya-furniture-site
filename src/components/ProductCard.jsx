import React from 'react';

export default function ProductCard({ p, onOpen }) {
  const src = p.images?.[0] || 'placeholder.jpg';
  const filename = src.split('/').pop() || 'placeholder.jpg';
  const basename = filename.replace(/\.(jpe?g|png)$/i, '');
  const genPath = `/img/generated/${basename}`;
  const widths = [320, 640, 1024, 1600];

  const makeSrcSet = (ext) => widths.map(w => `${genPath}-${w}.${ext} ${w}w`).join(', ');

  return (
    <article className="group overflow-hidden rounded-2xl border border-line/70 bg-[#F7F2EA] shadow-[0_14px_40px_rgba(28,20,16,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(28,20,16,.18)]">
      <div className="aspect-[4/5] overflow-hidden cursor-pointer bg-[#EEE6DA]" onClick={() => onOpen && onOpen(p)}>
        <picture>
          <source type="image/avif" srcSet={makeSrcSet('avif')} />
          <source type="image/webp" srcSet={makeSrcSet('webp')} />
          <img
            src={`/img/${filename}`}
            srcSet={makeSrcSet('jpeg')}
            alt={p.name.replace(/&amp;/g, '&')}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </picture>
      </div>
      <div className="p-5">
        <h3 className="min-h-[3.25rem] font-cormorant text-xl text-ink">{p.name}</h3>
        <div className="mt-3 flex items-end justify-between gap-3 border-t border-[#3A2E26]/10 pt-4">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.16em] text-[#817567]">Guide price</span>
            <span className="mt-1 block text-lg font-medium text-ink">ETB {p.price}</span>
          </div>
          <button className="rounded-full border border-[#3A2E26]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#3A2E26] transition hover:border-[#B8895E] hover:bg-[#B8895E] hover:text-ink" onClick={() => onOpen && onOpen(p)}>Details</button>
        </div>
      </div>
    </article>
  );
}
