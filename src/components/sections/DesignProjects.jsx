import React, { useState, useMemo, useEffect } from 'react';
import { IoClose } from 'react-icons/io5';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Grid } from 'react-window';
import useElementSize from '../../hooks/useElementSize';
import InfiniteCarousel from '../InfiniteCarousel';
import BeforeAfterSlider from '../BeforeAfterSlider';
import TiltedCard from '../TiltedCard';
import { useModal } from '../../context/ModalContext';

// KOMPONEN CELL (CHUNK) - Dibungkus React.memo agar tidak re-render saat scroll
// Catatan: di react-window v2, props tambahan (cellProps) langsung nempel
// di sini, ga dibungkus object "data" kayak versi lama.
const Cell = React.memo(({ columnIndex, rowIndex, style, projects, columns, setActiveDetailProject }) => {
  const itemIndex = rowIndex * columns + columnIndex;
  const project = projects[itemIndex];

  // PROTEKSI UTAMA: Jika index melebihi jumlah data (kosong di baris terakhir),
  // langsung return null agar React tidak crash / whitescreen.
  if (!project) return null;

  // Sesuaikan style absolut bawaan react-window untuk memberi jarak (gap) antar card
  const adjustedStyle = {
    ...style,
    left: `${parseFloat(style.left) + 12}px`,
    top: `${parseFloat(style.top) + 12}px`,
    width: `${parseFloat(style.width) - 24}px`,
    height: `${parseFloat(style.height) - 24}px`,
  };

  return (
    <div 
      style={adjustedStyle}
      onClick={() => setActiveDetailProject(project)}
      className="group bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 flex flex-col justify-between shadow-md hover:border-purple-500/40 transition-all duration-300 cursor-pointer overflow-hidden will-change-transform transform-gpu"
    >
      <div className="w-full h-[140px] rounded-xl overflow-hidden bg-slate-800 relative pointer-events-none select-none">
        <img 
          src={project.isManipulation ? project.afterImg : project.img} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          loading="lazy"
        />
        {project.isManipulation && (
          <span className="absolute top-2 right-2 bg-purple-600/90 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-purple-400/20 shadow">
            Slider
          </span>
        )}
      </div>
      
      <div className="mt-3">
        <h3 className="text-white font-medium text-sm mb-1 group-hover:text-purple-400 transition-colors duration-300 line-clamp-1">
          {project.title}
        </h3>
        <p className="text-slate-400 text-[11px] leading-relaxed line-clamp-2">
          {project.desc}
        </p>
      </div>
    </div>
  );
});

// Set display name untuk kebutuhan debugging React
Cell.displayName = 'ProjectGridCell';

export default function DesignProjects() {
  const [showAllModal, setShowAllModal] = useState(false);
  const [activeDetailProject, setActiveDetailProject] = useState(null);
  const { setIsModalOpen } = useModal();

  useEffect(() => {
    setIsModalOpen(showAllModal || Boolean(activeDetailProject));
    return () => setIsModalOpen(false);
  }, [showAllModal, activeDetailProject, setIsModalOpen]);
  const [sizeRef, { width: modalWidth, height: modalHeight }] = useElementSize();

  // Efek 3D Tilt Modal Detail
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-12, 12]);

  const handleMouseMove = (e) => {
    if (!activeDetailProject) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    y.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Bungkus data dengan useMemo agar tidak di-recreate di setiap render
  const allProjects = useMemo(() => [
    { id: 1, title: "Fake Design Project", desc: "Leading full-stack developers specializing in custom website build, security systems, and global backend architectures.", img: "/images/DESIGN 1.webp", isManipulation: false },
    { id: 2, title: "Photo Manipulation Project", desc: "Advanced asset extraction, expert shadow casting, and premium cinematic color grading integration for commercial design look.", beforeImg: "/images/BEFORE 1.webp", afterImg: "/images/AFTER 1.webp", isManipulation: true },
    { id: 3, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 2.webp", isManipulation: false },
    { id: 4, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 3.webp", isManipulation: false },
    { id: 5, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 4.webp", isManipulation: false },
    { id: 6, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 5.webp", isManipulation: false },
    { id: 7, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 6.webp", isManipulation: false },
    { id: 8, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 7.webp", isManipulation: false },
    { id: 9, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 8.webp", isManipulation: false },
    { id: 10, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 9.webp", isManipulation: false },
    { id: 11, title: "Photo Manipulation Project", desc: "Advanced asset extraction, expert shadow casting, and cinematic grading.", beforeImg: "/images/BEFORE 2.webp", afterImg: "/images/AFTER 2.webp", isManipulation: true },
    { id: 12, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 10.webp", isManipulation: false },
    { id: 13, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 11.webp", isManipulation: false },
    { id: 14, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 12.webp", isManipulation: false },
    { id: 15, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 13.webp", isManipulation: false },
    { id: 16, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 14.webp", isManipulation: false },
    { id: 17, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 15.webp", isManipulation: false },
    { id: 18, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 16.webp", isManipulation: false },
    { id: 19, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 17.webp", isManipulation: false },
    { id: 20, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 18.webp", isManipulation: false },
    { id: 21, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 19.webp", isManipulation: false },
    { id: 22, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 20.webp", isManipulation: false },
    { id: 23, title: "Photo Manipulation Project", desc: "Advanced asset extraction, expert shadow casting, and cinematic grading.", beforeImg: "/images/BEFORE 3.webp", afterImg: "/images/AFTER 3.webp", isManipulation: true },
    { id: 24, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 21.webp", isManipulation: false },
    { id: 25, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 22.webp", isManipulation: false },
    { id: 26, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 23.webp", isManipulation: false },
    { id: 27, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 24.webp", isManipulation: false },
    { id: 28, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 25.webp", isManipulation: false },
    { id: 29, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 26.webp", isManipulation: false },
    { id: 30, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 27.webp", isManipulation: false },
    { id: 31, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 28.webp", isManipulation: false },
    { id: 32, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 29.webp", isManipulation: false },
    { id: 33, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 30.webp", isManipulation: false },
    { id: 34, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 31.webp", isManipulation: false },
    { id: 35, title: "Design Project", desc: "Leading full-stack developers specializing in custom website build.", img: "/images/DESIGN 32.webp", isManipulation: false },
  ], []);

  return (
    <div id="design-projects" className="snap-section min-h-svh flex flex-col justify-center items-center text-white selection:bg-purple-500/30 py-16 relative overflow-hidden">
      
      {/* HEADER */}
      <div className="w-full max-w-6xl px-6 sm:px-8 relative mb-6 flex flex-col items-center gap-4 sm:block">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent drop-shadow-md">
            My Exceptional Work
          </h1>
          <p className="text-slate-300 text-sm mt-2 drop-shadow-md">Explore individual projects below or view my full library.</p>
        </div>
        <button 
          onClick={() => setShowAllModal(true)}
          className="relative sm:absolute sm:bottom-0 sm:right-8 px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium text-xs rounded-xl shadow-md transition-all duration-300 hover:scale-105 cursor-pointer z-20 whitespace-nowrap"
        >
          Show All Designs
        </button>
      </div>

      {/* INFINITE CAROUSEL UTAMA */}
      {!showAllModal && (
        <div className="w-full">
          <InfiniteCarousel onProjectSelect={(proj) => setActiveDetailProject(proj)} />
        </div>
      )}

      {/* MODAL SHOW ALL (DENGAN TEKNIK CHUNK/VIRTUAL RENDERING) */}
      {showAllModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#05050a] p-4 md:p-6 overflow-hidden">
          <div className="relative bg-slate-950 border border-slate-900 w-full max-w-5xl my-auto p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col h-[85svh]">
            
            <button 
              onClick={() => setShowAllModal(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-900 transition-all duration-200 z-50 cursor-pointer"
            >
              <IoClose size={26} />
            </button>

            <div className="mb-6 border-b border-slate-900 pb-4">
              <h2 className="text-2xl font-bold text-white">Full Showcase Library</h2>
              <p className="text-slate-500 text-sm mt-1">A curated list of all my technical and creative designs ({allProjects.length} items).</p>
            </div>

            {/* CONTAINER KHUSUS UNTUK CHUNK VIRTUAL RENDERING */}
            <div ref={sizeRef} className="flex-1 w-full overflow-hidden">
              {modalWidth > 0 && modalHeight > 0 && (() => {
                // Mengatur breakpoint jumlah kolom secara dinamis berdasarkan lebar modal
                let columns = 3;
                if (modalWidth < 640) columns = 1;
                else if (modalWidth < 768) columns = 2;

                const rows = Math.ceil(allProjects.length / columns);
                const columnWidth = Math.floor(modalWidth / columns);
                const rowHeight = 250; // Tinggi card disesuaikan agar pas

                return (
                  <Grid
                    cellComponent={Cell}
                    cellProps={{ projects: allProjects, columns, setActiveDetailProject }}
                    columnCount={columns}
                    columnWidth={columnWidth}
                    rowCount={rows}
                    rowHeight={rowHeight}
                    style={{ height: modalHeight, width: modalWidth }}
                    className="custom-scrollbar"
                  />
                );
              })()}
            </div>

          </div>
        </div>
      )}

      {/* DETAIL MODAL FULLSIZE */}
      {activeDetailProject && (
        <div className="fixed inset-0 z-50 bg-[#05050a] flex flex-col md:flex-row items-center justify-center p-0">
          <button 
            onClick={() => setActiveDetailProject(null)}
            className="absolute top-8 right-8 text-slate-400 hover:text-white p-3 bg-slate-900/80 hover:bg-slate-800 rounded-full border border-slate-800 transition-all duration-200 z-[70] cursor-pointer shadow-xl"
          >
            <IoClose size={28} />
          </button>

          <div className="w-full md:w-3/5 h-1/2 md:h-full bg-slate-950 flex items-center justify-center p-6 md:p-12 border-b md:border-b-0 md:border-r border-slate-900">
            <div className="w-full max-w-2xl h-full max-h-[70vh] flex items-center justify-center relative">
              {activeDetailProject.isManipulation ? (
                <motion.div 
                  className="w-full h-full min-h-[300px] md:h-[55vh] flex items-center justify-center"
                  style={{ perspective: 1000, rotateX, rotateY }}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  <BeforeAfterSlider beforeImg={activeDetailProject.beforeImg} afterImg={activeDetailProject.afterImg} height="100%" />
                </motion.div>
              ) : (
                <TiltedCard
                  imageSrc={activeDetailProject.img}
                  altText={activeDetailProject.title}
                  containerHeight="100%"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={12}
                  scaleOnHover={1.03}
                  showMobileWarning={false}
                  showTooltip={false}
                  displayOverlayContent={false}
                />
              )}
            </div>
          </div>

          <div className="w-full md:w-2/5 h-1/2 md:h-full p-6 sm:p-8 md:p-16 flex flex-col justify-center items-start bg-gradient-to-br from-[#05050a] to-slate-950 overflow-y-auto">
            <span className="text-purple-500 text-xs font-semibold uppercase tracking-widest mb-3">Project Showcase</span>
            <h2 className="text-white text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-none">{activeDetailProject.title}</h2>
            <div className="h-0.5 w-16 bg-purple-600 mb-6"></div>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-md">{activeDetailProject.desc}</p>
          </div>
        </div>
      )}

    </div>
  );
}