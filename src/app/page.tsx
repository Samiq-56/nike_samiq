'use client';

import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import ProductStrip from '@/components/ProductStrip';
import BrandGrid from '@/components/BrandGrid';
import Footer from '@/components/Footer';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <main
      id="top"
      className="bg-[#0D0A08] min-h-screen w-full font-sans text-[#E8DDD0] selection:bg-[#D4873A] selection:text-white"
    >
      <Navbar />

      {/* Scrollytelling Hero */}
      <div ref={heroRef} className="relative w-full" style={{ height: '800vh' }}>
        <ScrollyCanvas heroRef={heroRef} />
        <Overlay heroRef={heroRef} />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 bg-[#0D0A08]">
        {/* Product Showcase */}
        <ProductStrip />

        {/* Brand Mission Section */}
        <section className="bg-[#1A1208] text-white py-40 px-8 md:px-16 text-center border-y border-[#3D2B1F]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-6xl md:text-9xl font-black uppercase italic tracking-tighter mb-8 text-[#F5ECD7] font-bebas">
              Believe in <br /> Something.
            </h2>
            <p className="text-xl md:text-2xl text-[#C49A6C] font-medium leading-relaxed mb-12 italic font-playfair">
              "If you have a body, you are an athlete." — Bill Bowerman
            </p>
            <button className="bg-[#D4873A] text-[#0D0A08] px-12 py-5 rounded-sm font-bold uppercase tracking-widest hover:bg-[#F0C060] transition-all font-bebas text-xl">
              Our Mission
            </button>
          </div>
        </section>

        {/* Categories Grid */}
        <BrandGrid />

        {/* Final CTA before footer */}
        <section className="py-32 px-8 text-center bg-[#0D0A08]">
            <h2 className="text-8xl md:text-[12vw] font-bebas font-black text-[#221A10] uppercase tracking-tighter leading-none select-none">
                NIKE PERFORMANCE
            </h2>
        </section>

        <Footer />
      </div>
    </main>
  );
}



