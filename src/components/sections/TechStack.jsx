import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiMysql,
  SiGit,
  SiFigma,
} from 'react-icons/si';
import BorderGlow from '../ReactBits/BorderGlow';

// Ubah hex jadi format "H S L" (pisah spasi) -- itu format yang dipake
// prop glowColor di BorderGlow.
function hexToHslString(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)} ${Math.round(l * 100)}`;
}

// TAMBAH / HAPUS / GANTI item di sini buat nyesuain tech stack kamu sendiri.
// "color" dipakai buat warna icon-nya SEKALIGUS warna glow pas di-hover.
const TECH_STACK = [
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', Icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952B3' },
  { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'Figma', Icon: SiFigma, color: '#A259FF' },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="snap-section relative w-full min-h-svh flex items-center py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white text-center tracking-tight drop-shadow-lg mb-4">
          TECH STACK
        </h2>
        <p className="text-white/70 text-center max-w-lg mx-auto mb-12 sm:mb-16 drop-shadow-md">
          Tools &amp; technologies I work with regularly.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {TECH_STACK.map(({ name, Icon, color }) => (
            <BorderGlow
              key={name}
              className="w-full h-full"
              glowColor={hexToHslString(color)}
              colors={[color, '#a855f7']}
            >
              <div className="flex flex-col items-center justify-center gap-3 py-8 px-4">
                <Icon size={38} style={{ color }} />
                <span className="text-white/90 text-sm font-medium text-center">{name}</span>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  );
}
