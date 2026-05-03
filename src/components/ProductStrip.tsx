'use client';

import { motion } from 'framer-motion';

const products = [
  { name: 'Capri Triple Latte', price: '$248', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Capri Terra', price: '$268', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Capri Umber', price: '$258', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Capri Mocha', price: '$298', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Capri Sienna', price: '$278', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=1000' },
];

export default function ProductStrip() {
  return (
    <section className="py-32 bg-[#0D0A08] overflow-hidden">
      <div className="px-8 md:px-16 mb-16 flex justify-between items-end">
        <h2 className="text-5xl md:text-7xl font-bebas italic font-black uppercase tracking-tighter text-[#F5ECD7]">
          The Autumn <br /> <span className="text-[#D4873A]">Collection</span>
        </h2>
        <button className="text-[#D4873A] font-bebas text-xl border-b border-[#D4873A] pb-1 hover:text-[#F0C060] hover:border-[#F0C060] transition-colors">
          View All
        </button>
      </div>

      <div className="flex gap-8 overflow-x-auto px-8 md:px-16 no-scrollbar pb-10">
        {products.map((product, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="min-w-[300px] md:min-w-[400px] bg-[#1A1208] border border-[#3D2B1F] p-6 group cursor-pointer"
          >
            <div className="aspect-square mb-6 overflow-hidden bg-[#221A10]">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <h3 className="text-2xl font-bebas text-[#F5ECD7] mb-2">{product.name}</h3>
            <p className="text-[#D4873A] font-bold mb-4">{product.price}</p>
            <button className="text-xs font-bold uppercase tracking-widest text-[#7A6A58] group-hover:text-[#E8C99A] transition-colors">
              Shop Now
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
