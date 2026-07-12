import { useTheme } from '../context/ThemeContext';
import Grainient from './ReactBits/Grainient';

// Satu palet warna buat masing-masing mode. Grainient-nya sendiri yang jadi
// "identitas" dark/light mode -- bukan warna solid terpisah kayak sebelumnya.
//
// - dark  : nuansa ungu tua/moody, condong ke hitam
// - light : nuansa ungu-magenta yang lebih hidup/terang, tapi tetap cukup
//           dalam (ga sampe pastel) biar teks putih di atasnya tetap kebaca
//
// Gampang dioprek: tinggal ganti hex di bawah ini.
const GRAINIENT_COLORS = {
  dark: { color1: '#a78bfa', color2: '#5b21b6', color3: '#0b0714' },
  light: { color1: '#f0abfc', color2: '#9333ea', color3: '#4c1d95' },
};

export default function SiteBackground() {
  const { theme } = useTheme();
  const colors = GRAINIENT_COLORS[theme];

  // Scrim (lapisan gelap tipis) di atas grainient biar teks di seluruh
  // halaman tetap gampang dibaca. Light mode warnanya lebih terang jadi
  // butuh scrim sedikit lebih pekat dibanding dark mode.
  const scrimClass = theme === 'dark' ? 'bg-black/10' : 'bg-black/25';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none [will-change:transform] [transform:translateZ(0)]">
      {/* maxDpr diturunin ke 1 -- ini background yang nyala terus (fixed,
          nutupin layar penuh), jadi resolusi render dikorbanin dikit demi
          scroll tetap smooth. Efek "grain"-nya sendiri emang butek/kasar
          by design, jadi turunnya ketajaman ga terlalu keliatan. */}
      <Grainient {...colors} grainAmount={0.08} maxDpr={1} />
      <div className={`absolute inset-0 ${scrimClass} transition-colors duration-300`} />
    </div>
  );
}
