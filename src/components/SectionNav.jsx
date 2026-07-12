import { useEffect, useState } from 'react';
import { FiList, FiX } from 'react-icons/fi';
import LineSidebar from './ReactBits/LineSidebar';

// Urutan section di halaman -- kalau nambah/hapus/ubah urutan section di
// App.jsx, samain juga daftar ini.
const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'featured-projects', label: 'Featured Projects' },
  { id: 'design-projects', label: 'Design Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  // Defaultnya OFF -- panel sidebar-nya gak nongol sampe user sendiri yang buka
  const [isOpen, setIsOpen] = useState(false);

  // Scroll-spy: pantengin section mana yang porsinya paling banyak keliatan
  // di layar sekarang, terus nyalain item yang sesuai di sidebar.
  useEffect(() => {
    const sectionEls = SECTIONS.map(s => document.getElementById(s.id));

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveIndex((prev) => {
          let best = prev;
          let bestRatio = 0;
          entries.forEach((entry) => {
            if (entry.intersectionRatio > bestRatio) {
              bestRatio = entry.intersectionRatio;
              best = sectionEls.indexOf(entry.target);
            }
          });
          return bestRatio > 0 ? best : prev;
        });
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sectionEls.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleItemClick = (index) => {
    document.getElementById(SECTIONS[index].id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    // Cuma muncul di layar gede (lg+) -- di HP/tablet ruang terlalu sempit.
    <div className="hidden lg:flex lg:flex-col lg:items-end gap-2 fixed right-6 top-28 z-30">
      {/* Tombol toggle -- selalu keliatan, buat nyala/matiin panel sidebar-nya */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-black/25 backdrop-blur-md border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-colors duration-200 cursor-pointer"
        aria-label={isOpen ? 'Sembunyikan navigasi section' : 'Tampilkan navigasi section'}
        aria-pressed={isOpen}
      >
        {isOpen ? <FiX size={16} /> : <FiList size={16} />}
      </button>

      {isOpen && (
        <div className="bg-black/25 backdrop-blur-md rounded-2xl px-3 py-3 border border-white/10">
          <LineSidebar
            items={SECTIONS.map((s) => s.label)}
            activeIndex={activeIndex}
            onItemClick={handleItemClick}
            accentColor="#c084fc"
            textColor="rgba(255,255,255,0.5)"
            markerColor="rgba(255,255,255,0.3)"
            showIndex
            fontSize={0.9}
            itemGap={18}
          />
        </div>
      )}
    </div>
  );
}