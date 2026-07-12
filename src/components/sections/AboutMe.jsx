import { FaGithub } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import ProfileCard from '../ReactBits/ProfileCard';
import avatar from '../ReactBits/profile-avatar.jpg';
import avatarMini from '../ReactBits/profile-avatar-mini.jpg';

// GANTI dua link ini sesuai akun kamu sendiri:
const GITHUB_URL = 'https://github.com/Fraa244';
const GMAIL_ADDRESS = 'efraimej3@gmail.com';

export default function AboutMe() {
  return (
    <section
      id="about"
      className="snap-section relative w-full min-h-svh flex items-center py-20 sm:py-24 px-6 sm:px-10"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Kiri: teks bio */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg mb-5 sm:mb-6">
            ABOUT ME
          </h2>

          {/* Placeholder -- ganti sama bio asli kamu */}
          <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-md mx-auto md:mx-0 mb-8 sm:mb-9 drop-shadow-md">
            I'm a design &amp; development enthusiast who enjoys turning ideas into
            clean, functional digital experiences — from crafting visuals to
            building the code that brings them to life. Always exploring new
            tools, new aesthetics, and new problems worth solving.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 pl-2 pr-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-colors duration-300"
            >
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black flex-shrink-0">
                <FaGithub size={16} />
              </span>
              <span className="text-white text-xs font-semibold tracking-widest uppercase">
                GitHub
              </span>
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${GMAIL_ADDRESS}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 pl-2 pr-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-colors duration-300"
            >
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black flex-shrink-0">
                <SiGmail size={14} />
              </span>
              <span className="text-white text-xs font-semibold tracking-widest uppercase">
                Gmail
              </span>
            </a>
          </div>
        </div>

        {/* Kanan: ProfileCard (efek hover-tilt + holo dari ReactBits) */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[380px]">
            <ProfileCard
              avatarUrl={avatar}
              miniAvatarUrl={avatarMini}
              iconUrl=""
              name="Efraim"
              title="Digital Product Designer"
              handle="Efraim"
              status="Open to Work"
              contactText="Contact"
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => {
                 document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
