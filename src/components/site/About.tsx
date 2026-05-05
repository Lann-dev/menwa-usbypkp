import { Flag, Target, Eye } from "lucide-react";

const pillars = [
  {
    icon: Flag,
    title: "Sejarah",
    text: "Berdiri sejak 1985, MENWA USBYPKP telah menjadi garda mahasiswa yang menanamkan nilai bela negara, kedisiplinan, dan kepemimpinan lintas generasi.",
  },
  {
    icon: Eye,
    title: "Visi",
    text: "Mewujudkan mahasiswa yang berkarakter, disiplin, dan siap menjadi komponen cadangan pertahanan negara yang profesional dan patriotik.",
  },
  {
    icon: Target,
    title: "Misi",
    text: "Membina mental, fisik, dan intelektual anggota melalui pelatihan kemiliteran, pengabdian masyarakat, serta pengembangan kepemimpinan.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 grid-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-primary" />
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-primary">
                Tentang Kami
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Membentuk <span className="text-gradient-red">Pemimpin</span><br />
              Bermental Baja.
            </h2>
          </div>
          <p className="lg:col-span-5 text-muted-foreground text-base md:text-lg leading-relaxed">
            Resimen Mahasiswa Universitas Sangga Buana YPKP adalah satuan
            mahasiswa terlatih yang menjunjung tinggi nilai disiplin, integritas,
            dan pengabdian pada negara.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group bg-card p-10 transition-all hover:bg-card/60 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-1 w-0 bg-primary transition-all duration-500 group-hover:w-full" />
              <Icon className="h-10 w-10 text-primary mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-2xl mb-3 tracking-wider">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
