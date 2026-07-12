import { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { FaGithub } from 'react-icons/fa';
import { SiFigma } from 'react-icons/si';
import { FiExternalLink, FiCode, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import project1Img1 from '../../assets/Project1-1.webp';
import project1Img2 from '../../assets/Project1-2.webp';
import project1Img3 from '../../assets/Project1-3.webp';
import project2Img1 from '../../assets/Project2-1.webp';
import project2Img2 from '../../assets/Project2-2.webp';
import project2Img3 from '../../assets/Project2-3.webp';
import project2Img4 from '../../assets/Project2-4.webp';
import project2Img5 from '../../assets/Project2-5.webp';
import project2Img6 from '../../assets/Project2-6.webp';
import Figma1Img1 from '../../assets/Figma1-1.webp';
import Figma1Img2 from '../../assets/Figma1-2.webp';
import project3Img1 from '../../assets/Project3-1.webp';
import project3Img2 from '../../assets/Project3-2.webp';
import project4Img1 from '../../assets/Project4-1.webp';
import project4Img2 from '../../assets/Project4-2.webp';

const GITHUB_BASE = 'https://github.com/Fraa244';

const FEATURED_PROJECTS = [
  {
    type: 'website',
    title: 'PixelWorld Fishing Calculator',
    description: 'Website yang membantu pemain menghitung estimasi hasil fishing, profit yang diperoleh, serta mencatat riwayat profit.',
    liveDemo: 'https://pwfishing.page.gd/',
    sourceCode: `${GITHUB_BASE}/pixelworld-fishing-calcu.git`,
    images: [project1Img1,project1Img2,project1Img3],
  },
  {
    type: 'website',
    title: 'Lost & Found CommuterLine',
    description: 'Web Application untuk pelaporan barang hilang dan ditemukan pada layanan Commuterline.',
    liveDemo: 'https://lostfoundCM.page.gd/',
    sourceCode: `${GITHUB_BASE}/commuterline-lost-found.git`,
    images: [project2Img1,project2Img2,project2Img3,project2Img4,project2Img5,project2Img6],
  },
  {
    type: 'website',
    title: 'Buku Kas | Finance Tracker',
    description: 'Dashboard pelacak keuangan pribadi bertema buku kas | catat pemasukan & pengeluaran, visualisasi lewat grafik interaktif.',
    liveDemo: 'https://frafinancetracker.page.gd/',
    sourceCode: `${GITHUB_BASE}/finance-tracker-dashboard.git`,
    images: [project3Img1,project3Img2],
  },
  {
    type: 'website',
    title: 'Kanbanku | Task Management',
    description: 'Website manajemen tugas Kanban sederhana yang dibuat untuk mengatur dan melacak tugas harian dengan efisien.',
    liveDemo: 'https://kanbanfraa.page.gd/',
    sourceCode: `${GITHUB_BASE}/kanbanku.git`,
    images: [project4Img1,project4Img2],
  },
  {
    type: 'figma',
    title: 'DailyGlow | UI Design Project',
    description: 'Mendesain interface aplikasi mobile bertema kesehatan mental',
    figmaPreview: 'https://www.figma.com/proto/6i06DrulQMnJqHBSGgR6GC/DailyGlow?node-id=0-1&p=f&viewport=1839%2C1322%2C0.23&t=WhNoTzAwfwAWtzav-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=447%3A636',
    figmaFile: 'https://www.figma.com/design/6i06DrulQMnJqHBSGgR6GC/DailyGlow?node-id=0-1&t=WhNoTzAwfwAWtzav-1',
    images: [Figma1Img1,Figma1Img2],
  },
];

function ThumbPlaceholder({ isFigma, size = 42 }) {
  return isFigma ? (
    <SiFigma size={size} className="text-white/30" />
  ) : (
    <FiCode size={size} className="text-white/30" />
  );
}

function ProjectCard({ project, onOpen }) {
  const isFigma = project.type === 'figma';

  return (
    <div
      onClick={() => onOpen(project)}
      className="group bg-white/5 border border-white/10 hover:border-purple-400/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer"
    >
      {/* Thumbnail -- placeholder gradient, ganti sama screenshot project asli */}
      <div
        className={`relative h-48 sm:h-52 flex items-center justify-center overflow-hidden bg-gradient-to-br ${
          isFigma ? 'from-fuchsia-600/40 to-purple-900/60' : 'from-violet-600/40 to-indigo-900/60'
        }`}
      >
        {project.images?.length > 0 ? (
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="group-hover:scale-110 transition-transform duration-500">
            <ThumbPlaceholder isFigma={isFigma} />
          </div>
        )}
        <span className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/80 border border-white/10">
          {isFigma ? 'UI Design' : 'Website'}
        </span>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        {/* stopPropagation biar klik tombol gak ikut buka modal juga */}
        <div className="flex flex-wrap gap-3" onClick={(e) => e.stopPropagation()}>
          {isFigma ? (
            <>
              <a
                href={project.figmaPreview}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors duration-300"
              >
                <FiExternalLink size={14} /> Figma Preview
              </a>
              <a
                href={project.figmaFile}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors duration-300"
              >
                <SiFigma size={13} /> Figma File
              </a>
            </>
          ) : (
            <>
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-colors duration-300"
              >
                <FiExternalLink size={14} /> Live Demo
              </a>
              <a
                href={project.sourceCode}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors duration-300"
              >
                <FaGithub size={14} /> Source Code
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const isFigma = project.type === 'figma';
  const images = project.images || [];
  const hasImages = images.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0d0a14] border border-white/10 w-full max-w-3xl max-h-[90svh] rounded-3xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-white/80 hover:text-white p-2 rounded-full bg-black/40 hover:bg-black/60 transition-colors duration-200 cursor-pointer"
          aria-label="Tutup"
        >
          <IoClose size={22} />
        </button>

        {/* Galeri foto */}
        <div
          className={`relative h-64 sm:h-80 flex items-center justify-center overflow-hidden shrink-0 bg-gradient-to-br ${
            isFigma ? 'from-fuchsia-600/40 to-purple-900/60' : 'from-violet-600/40 to-indigo-900/60'
          }`}
        >
          {hasImages ? (
            <>
              <img
                src={images[activeImage]}
                alt={`${project.title} - foto ${activeImage + 1}`}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors duration-200 cursor-pointer"
                    aria-label="Foto sebelumnya"
                  >
                    <FiChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImage((i) => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors duration-200 cursor-pointer"
                    aria-label="Foto berikutnya"
                  >
                    <FiChevronRight size={18} />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        aria-label={`Ke foto ${i + 1}`}
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 cursor-pointer ${
                          i === activeImage ? 'bg-white' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <ThumbPlaceholder isFigma={isFigma} size={56} />
          )}
        </div>

        {/* Judul & deskripsi */}
        <div className="p-6 sm:p-8 overflow-y-auto">
          <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-purple-600/30 text-purple-300 border border-purple-400/20">
            {isFigma ? 'UI Design' : 'Website'}
          </span>
          <h3 className="text-white text-2xl sm:text-3xl font-bold mt-4 mb-3">{project.title}</h3>
          <p className="text-white/70 leading-relaxed">{project.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="featured-projects"
      className="snap-section relative w-full min-h-svh flex items-center py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white text-center tracking-tight drop-shadow-lg mb-4">
          FEATURED PROJECTS
        </h2>
        <p className="text-white/70 text-center max-w-lg mx-auto mb-12 sm:mb-16 drop-shadow-md">
          A selection of website builds and UI design work.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map(project => (
            <ProjectCard key={project.title} project={project} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
