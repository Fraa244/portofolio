// Background Grainient-nya sekarang global (lihat components/SiteBackground.jsx),
// jadi section ini isinya cuma teks doang, backgroundnya transparan
// (nembus ke grainient yang fixed di belakang).
//
// Pakai h-svh (bukan h-screen/100vh) biar di browser HP gak kepotong sama
// toolbar address bar yang collapse/expand pas discroll.
export default function Hero() {
  return (
    <section
      id="home"
      className="snap-section relative h-svh w-full flex items-center justify-center text-center"
    >
      <div className="px-6">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white drop-shadow-lg">
          PORTOFOLIO
        </h1>
        <p className="mt-3 text-base sm:text-xl md:text-2xl font-semibold tracking-[0.3em] sm:tracking-[0.35em] text-white/90">
          EFRAIM
        </p>
      </div>
    </section>
  );
}
