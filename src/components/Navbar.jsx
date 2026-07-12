import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useModal } from '../context/ModalContext';

export default function Navbar() {
  const { toggleTheme, isDark } = useTheme();
  const { isModalOpen } = useModal();
  const year = new Date().getFullYear();

  if (isModalOpen) return null;

  return (
    <header className="fixed top-0 inset-x-0 z-20 flex items-center justify-between px-6 sm:px-10 py-4 bg-black/15 backdrop-blur-md text-white">
      <span className="font-bold tracking-wide text-sm">{year}</span>
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2.5 cursor-pointer group p-2 -m-2"
        aria-label="Ganti tampilan terang / gelap"
      >
        {isDark ? (
          <Moon size={18} className="transition-transform duration-300 group-hover:scale-110" />
        ) : (
          <Sun size={18} className="transition-transform duration-300 group-hover:scale-110" />
        )}
        <span className="text-xs font-semibold tracking-widest uppercase">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      </button>
    </header>
  );
}