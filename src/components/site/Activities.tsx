import { Crosshair, HeartHandshake, Mountain, GraduationCap, Users, Award } from "lucide-react";

const items = [
  { icon: Crosshair, title: "Latihan Dasar", desc: "Pelatihan kemiliteran dasar: baris-berbaris, navigasi, dan ketahanan fisik." },
  { icon: Mountain, title: "Operasi Lapangan", desc: "Survival, mountaineering, dan simulasi taktis di medan terbuka." },
  { icon: HeartHandshake, title: "Bakti Sosial", desc: "Pengabdian masyarakat di desa binaan dan tanggap darurat bencana." },
  { icon: GraduationCap, title: "Diklat Kader", desc: "Pendidikan kepemimpinan, manajemen organisasi, dan pembinaan mental." },
  { icon: Users, title: "Upacara & Protokoler", desc: "Pengamanan & pengawalan kegiatan resmi kampus dan negara." },
  { icon: Award, title: "Kompetisi & Prestasi", desc: "Lomba antar Menwa nasional dan kejuaraan ketangkasan militer." },
];

export function Activities() {
  return (
    <section id="activities" className="relative py-24 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-primary" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-primary">
              Program & Kegiatan
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Tempa Diri.<br />
            <span className="text-gradient-red">Tempa Negeri.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="group relative bg-card border border-border p-8 hover:border-primary transition-all duration-300 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 h-32 w-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all" />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 grid place-items-center bg-primary/10 text-primary clip-slant group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <span className="font-display text-3xl text-muted-foreground/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl mb-3 tracking-wider">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
