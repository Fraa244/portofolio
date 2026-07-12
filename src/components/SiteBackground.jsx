import { useTheme } from '../context/ThemeContext';
import Grainient from './ReactBits/Grainient';

const GRAINIENT_COLORS = {
  dark: { color1: '#a78bfa', color2: '#5b21b6', color3: '#0b0714' },
  light: { color1: '#f0abfc', color2: '#9333ea', color3: '#4c1d95' },
};

export default function SiteBackground() {
  const { theme } = useTheme();
  const colors = GRAINIENT_COLORS[theme];

  const scrimClass = theme === 'dark' ? 'bg-black/10' : 'bg-black/25';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none [will-change:transform] [transform:translateZ(0)]">
      <Grainient {...colors} grainAmount={0.08} maxDpr={1} />
      <div className={`absolute inset-0 ${scrimClass} transition-colors duration-300`} />
    </div>
  );
}
