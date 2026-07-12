import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

// Master data samakan dengan App.jsx (atau sesuaikan dengan kebutuhanmu)
const carouselProjects = [
  { id: 1, title: "Fake Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 1.webp", isManipulation: false },
    { id: 2, title: "Photo Manipulation Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", beforeImg: "/images/BEFORE 1.webp", afterImg: "/images/AFTER 1.webp", isManipulation: true },
    { id: 3, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 2.webp", isManipulation: false },
    { id: 4, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 3.webp", isManipulation: false },
    { id: 5, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 4.webp", isManipulation: false },
    { id: 6, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 5.webp", isManipulation: false },
    { id: 7, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 6.webp", isManipulation: false },
    { id: 8, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 7.webp", isManipulation: false },
    { id: 9, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 8.webp", isManipulation: false },
    { id: 10, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 9.webp", isManipulation: false },
    { id: 11, title: "Photo Manipulation Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", beforeImg: "/images/BEFORE 2.webp", afterImg: "/images/AFTER 2.webp", isManipulation: true },
    { id: 12, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 10.webp", isManipulation: false },
    { id: 13, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 11.webp", isManipulation: false },
    { id: 14, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 12.webp", isManipulation: false },
    { id: 15, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 13.webp", isManipulation: false },
    { id: 16, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 14.webp", isManipulation: false },
    { id: 17, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 15.webp", isManipulation: false },
    { id: 18, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 16.webp", isManipulation: false },
    { id: 19, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 17.webp", isManipulation: false },
    { id: 20, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 18.webp", isManipulation: false },
    { id: 21, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 19.webp", isManipulation: false },
    { id: 22, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 20.webp", isManipulation: false },
    { id: 23, title: "Photo Manipulation Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", beforeImg: "/images/BEFORE 3.webp", afterImg: "/images/AFTER 3.webp", isManipulation: true },
    { id: 24, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 21.webp", isManipulation: false },
    { id: 25, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 22.webp", isManipulation: false },
    { id: 26, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 23.webp", isManipulation: false },
    { id: 27, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 24.webp", isManipulation: false },
    { id: 28, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 25.webp", isManipulation: false },
    { id: 29, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 26.webp", isManipulation: false },
    { id: 30, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 27.webp", isManipulation: false },
    { id: 31, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 28.webp", isManipulation: false },
    { id: 32, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 29.webp", isManipulation: false },
    { id: 33, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 30.webp", isManipulation: false },
    { id: 34, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 31.webp", isManipulation: false },
    { id: 35, title: "Design Project", desc: "A collection of creative works, digital designs, and development projects showcasing design thinking, technical skills, and attention to detail.", img: "/images/DESIGN 32.webp", isManipulation: false },
];

export default function InfiniteCarousel({ onProjectSelect }) {
  // Kita duplikasi datanya agar efek infinite scroll-nya tidak patah/putus saat di-drag jauh
  const duplicatedProjects = [...carouselProjects, ...carouselProjects, ...carouselProjects];
  
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });
  const [isDragging, setIsDragging] = useState(false);
  
  // Menggunakan useMotionValue untuk mengontrol posisi X secara presisi baik saat auto-play maupun drag
  const x = useMotionValue(0);

  // Kecepatan jalan otomatis (makin besar angkanya, makin kencang jalannya)
  const speed = 0.8; 

  // Menghitung batasan drag berdasarkan lebar track kontainer
  useEffect(() => {
    if (trackRef.current && containerRef.current) {
      const trackWidth = trackRef.current.scrollWidth;
      const containerWidth = containerRef.current.offsetWidth;
      
      // Mengatur batas maksimum user boleh narik ke kiri dan ke kanan
      setDragConstraints({
        left: -(trackWidth - containerWidth),
        right: 0
      });
    }
  }, [duplicatedProjects.length]);

  // Loop Animasi Otomatis (Akan BERHENTI saat user sedang melakukan DRAG)
  useAnimationFrame(() => {
    if (isDragging) return; // Jika sedang ditarik user, matikan auto-play jalannya

    let currentX = x.get();
    currentX -= speed; // Mengurangi nilai X agar track bergerak ke kiri otomatis

    // SYSTEM RESET LOOP INFINITE:
    // Jika track sudah bergeser sejauh 1/3 dari total panjang track (karena kita duplikasi 3x lipat),
    // kembalikan posisinya ke titik 0 secara instan tanpa ketahuan oleh mata user.
    if (trackRef.current) {
      const oneThirdWidth = trackRef.current.scrollWidth / 3;
      if (currentX <= -oneThirdWidth) {
        currentX = 0;
      }
    }

    x.set(currentX);
  });

  // Fungsi penyeimbang posisi saat user melepaskan tarikan (Drag End)
  const handleDragEnd = () => {
    setIsDragging(false);
    
    if (trackRef.current) {
      const oneThirdWidth = trackRef.current.scrollWidth / 3;
      const currentX = x.get();
      
      // KALIBRASI MATEMATIKA UTAMA:
      // Menggunakan operasi Modulo (%) agar posisi X setelah di-drag berapapun jauhnya,
      // otomatis dipaksa kembali masuk ke rentang zona 0 sampai -oneThirdWidth secara instan.
      let calibratedX = currentX % oneThirdWidth;
      
      // Jika hasilnya positif (user narik ke kanan), ubah jadi koordinat minus pasangannya
      // agar track tidak melompat ke posisi awal secara kasar.
      if (calibratedX > 0) {
        calibratedX -= oneThirdWidth;
      }
      
      // Suntikkan posisi baru hasil kalibrasi ke Framer Motion
      x.set(calibratedX);
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="w-full overflow-hidden py-12 relative cursor-grab active:cursor-grabbing select-none"
    >
      {/* TRACK CAROUSEL INTERAKTIF */}
      <motion.div
        ref={trackRef}
        style={{ x }}
        drag="x" // Mengizinkan drag hanya pada sumbu horizontal (kiri-kanan)
        dragConstraints={dragConstraints} // Mengunci agar tarikan tidak bablas keluar batas
        dragElastic={0.1} // Memberikan efek membal elastis di ujung tarikan
        onDragStart={() => setIsDragging(true)} // Deteksi saat mulai ditarik
        onDragEnd={handleDragEnd} // Deteksi saat tarikan dilepas
        className="flex gap-6 w-max px-4"
      >
        {duplicatedProjects.map((project, idx) => (
          <div
            key={`carousel-${project.id}-${idx}`}
            onClick={() => {
              // Hanya picu modal detail jika user murni melakukan KLIK, bukan setelah men-DRAG/GESER
              if (!isDragging) {
                onProjectSelect(project);
              }
            }}
            className="w-[280px] sm:w-[320px] bg-slate-900/40 border border-slate-800/60 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-purple-500/30 transition-colors duration-300 pointer-events-auto"
          >
            <div className="w-full h-[160px] rounded-xl overflow-hidden bg-slate-800 relative pointer-events-none">
              <img 
                src={project.isManipulation ? project.afterImg : project.img} 
                alt={project.title} 
                className="w-full h-full object-cover"
                draggable="false" // Mencegah konflik drag gambar bawaan HTML browser
                loading="lazy"
              />
              {project.isManipulation && (
                <span className="absolute top-2 right-2 bg-purple-600/90 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-purple-400/20 shadow">
                  Slider
                </span>
              )}
            </div>

            <div className="mt-4 pointer-events-none">
              <h3 className="text-white font-medium text-base mb-1 line-clamp-1">{project.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{project.desc}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}