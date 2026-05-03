'use client';

import { motion } from 'framer-motion';

const categories = [
  { name: 'Men', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Women', image: 'https://images.unsplash.com/photo-1512374382149-4332c6c02151?auto=format&fit=crop&q=80&w=1000' },
  { name: 'Kids', image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&q=80&w=1000' },
];

export default function BrandGrid() {
  return (
    <section className="py-32 px-8 md:px-16 bg-[#0D0A08]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[600px]">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 0.98 }}
            className="relative overflow-hidden group cursor-pointer border border-[#3D2B1F]"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A08] to-transparent opacity-60" />
            <div className="absolute bottom-10 left-10">
              <h3 className="text-5xl font-bebas text-[#F5ECD7] italic mb-4">{cat.name}</h3>
              <button className="bg-white text-black px-6 py-2 font-bebas text-lg hover:bg-[#D4873A] transition-colors">
                Shop {cat.name}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
