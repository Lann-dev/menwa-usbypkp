import heroImg from "@/assets/hero-formation.jpg";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Formasi Menwa USBYPKP"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
      />
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 stripe-bg" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-40 pb-24 min-h-screen flex flex-col justify-center">
        <div className="max-w-4xl animate-fade-up">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-primary">
              Resimen Mahasiswa
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-foreground">
            Bukan<br />
            Mahasiswa<br />
            <span className="text-gradient-red">Biasa</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            MENWA USBYPKP — wadah pengabdian mahasiswa untuk membentuk karakter
            tangguh, berjiwa kepemimpinan, dan siap mengabdi pada bangsa &
            negara.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-xs font-bold tracking-[0.25em] uppercase clip-slant transition-all hover:glow-red"
            >
              Pelajari Kami
            </a>
            <a
              href="#activities"
              className="inline-flex items-center gap-2 border-2 border-foreground/30 hover:border-primary text-foreground hover:text-primary px-8 py-4 text-xs font-bold tracking-[0.25em] uppercase transition-all"
            >
              Lihat Kegiatan
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative z-10 border-t border-border bg-background/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {[
            { n: "1985", l: "Berdiri" },
            { n: "500+", l: "Anggota" },
            { n: "120+", l: "Operasi" },
            { n: "40", l: "Prestasi" },
          ].map((s) => (
            <div key={s.l} className="px-6 py-6 text-center">
              <div className="font-display text-3xl md:text-4xl text-primary">{s.n}</div>
              <div className="mt-1 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
