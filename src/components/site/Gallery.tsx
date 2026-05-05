import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const photos = [
  { src: g1, label: "Latihan Fisik", span: "md:col-span-2 md:row-span-2" },
  { src: g2, label: "Penerimaan Mahasiswa Baru", span: "" },
  { src: g3, label: "Buka Bersama", span: "" },
  { src: g4, label: "Photo Studio", span: "md:col-span-2" },
  { src: g5, label: "Baris Berbaris", span: "" },
  { src: g6, label: "Bakti Sosial", span: "" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-primary" />
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-primary">
                Dokumentasi
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-tight">
              Galeri <span className="text-gradient-red">Operasi</span>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Momen-momen pilihan dari latihan, pengabdian, dan kebersamaan
            anggota MENWA USBYPKP.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px] gap-3">
          {photos.map((p) => (
            <figure
              key={p.label}
              className={`group relative overflow-hidden bg-card border border-border ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.label}
                loading="lazy"
                width={1024}
                height={1024}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-primary" />
                  <figcaption className="text-xs font-bold tracking-[0.3em] uppercase text-foreground">
                    {p.label}
                  </figcaption>
                </div>
              </div>
              <div className="absolute top-3 right-3 h-8 w-8 border border-foreground/20 group-hover:border-primary group-hover:bg-primary/20 transition-all" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
