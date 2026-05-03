import React from 'react';

const footerLinks = [
  {
    title: 'Resources',
    links: ['Gift Cards', 'Find a Store', 'Membership', 'Site Feedback'],
  },
  {
    title: 'Help',
    links: ['Get Help', 'Order Status', 'Shipping & Delivery', 'Returns', 'Payment Options'],
  },
  {
    title: 'Company',
    links: ['About Nike', 'News', 'Careers', 'Investors', 'Sustainability'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white px-8 md:px-16 py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">{section.title}</h4>
              <ul className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-xs font-medium uppercase tracking-tight">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div>
            <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">Follow Us</h4>
            <div className="flex gap-4">
              {/* Simple circle placeholders for social icons */}
              {[1, 2, 3, 4].map((i) => (
                <a key={i} href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <span className="text-[10px]">●</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="text-white flex items-center gap-2">
              <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              Pakistan
            </span>
            <span>© {new Date().getFullYear()} Nike, Inc. All Rights Reserved</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-white">Guides</a>
            <a href="#" className="hover:text-white">Terms of Sale</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

