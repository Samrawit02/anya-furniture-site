import React from 'react';

export default function WhySection() {
  const benefits = [
    {
      num: '01',
      title: 'Hand-selected quality',
      desc: 'Thoughtfully chosen from trusted makers in China and Turkey for enduring materials and craftsmanship.'
    },
    {
      num: '02',
      title: 'A natural fit for home',
      desc: 'Considered proportions and styling for the way Ethiopian families live, gather, and welcome.'
    },
    {
      num: '03',
      title: 'Here for you, after delivery',
      desc: 'Personal guidance, delivery, and assembly support from our showroom to your home.'
    }
  ];

  return (
    <section id="why" className="bg-[#F7F2EA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[#A2774F]">
            <span className="h-px w-8 bg-[#A2774F]" />
            The Anya difference
            <span className="h-px w-8 bg-[#A2774F]" />
          </span>
          <h2 className="mt-4 font-cormorant text-4xl font-light leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Good design should feel like <em className="text-[#A2774F]">home.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[#6D6259]">
            We bring together considered design, lasting quality, and thoughtful service for homes across Addis Ababa.
          </p>
        </div>

        <div className="mt-12">
          <div className="group relative h-[320px] overflow-hidden rounded-[2rem] bg-[#E9DFD1] shadow-[0_20px_55px_rgba(28,20,16,.12)] sm:h-[420px] lg:h-[500px]">
            <img
              src="/img/dining-set-light-oak.jpg"
              alt="Light oak dining table and chairs arranged in a bright dining room"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              loading="lazy"
            />
          </div>

          <div className="relative z-10 mx-3 -mt-8 grid gap-3 sm:mx-8 sm:-mt-12 sm:grid-cols-3 lg:mx-12">
            {benefits.map(benefit => (
              <article
                key={benefit.num}
                className="rounded-2xl border border-[#493B31]/10 bg-[#F7F2EA] p-5 shadow-[0_14px_40px_rgba(28,20,16,.12)] sm:p-6"
              >
                <span className="font-cormorant text-2xl font-light italic text-[#A2774F]">{benefit.num}</span>
                <h3 className="mt-2 font-cormorant text-xl text-ink sm:text-2xl">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6D6259]">{benefit.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
