import React from 'react';

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F7F2EA] px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
      <div className="group relative mx-auto min-h-[680px] max-w-7xl overflow-hidden rounded-[2rem] bg-[#E9DFD1] shadow-[0_24px_70px_rgba(28,20,16,.14)] sm:min-h-[720px] sm:rounded-[2.5rem] lg:min-h-[min(78vh,860px)]">
        <img
          src="/img/sofa-ivory-curved.jpg"
          alt="Ivory bouclé curved sofa with brass side tables"
          className="hero-image absolute inset-0 h-full w-full object-cover object-[62%_center] transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F2EA]/20 via-transparent to-[#F7F2EA]/10" />
        <div className="absolute inset-x-4 bottom-2 rounded-3xl p-6 sm:inset-x-8 sm:bottom-6 sm:max-w-xl sm:p-9 lg:inset-x-12 lg:bottom-8 lg:p-11">
          <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-[#A2774F]">
            <span className="h-px w-8 bg-[#A2774F]" />
            Addis Ababa showroom
          </span>
          <h1 className="mt-5 text-4xl font-cormorant font-light leading-[0.98] text-ink sm:text-5xl lg:text-6xl">
            Furniture with <em className="italic text-[#A2774F]">character.</em>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#946B45] sm:text-base">
            Hand-finished sofas, dining sets, and statement pieces from China and Turkey, selected for Ethiopian homes.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#catalog" className="inline-flex items-center justify-center rounded-full bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:-translate-y-0.5 hover:bg-goldLight sm:text-sm">
              Explore collection
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:border-gold hover:bg-gold/10 sm:text-sm">
              Visit showroom
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
