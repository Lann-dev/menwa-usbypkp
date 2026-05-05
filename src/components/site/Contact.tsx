import { Instagram, MessageCircle, Mail, MapPin, Shield } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-secondary/30 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-primary" />
              <span className="text-xs font-bold tracking-[0.4em] uppercase text-primary">
                Hubungi Kami
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
              Siap Bergabung<br />
              <span className="text-gradient-red">Bersama Kami?</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl">
              Tempa dirimu menjadi pemimpin masa depan. Hubungi kami melalui
              kanal resmi di bawah ini.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 border border-border bg-card">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Markas</div>
                  <div className="text-foreground">Universitas Sangga Buana YPKP, Bandung</div>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 border border-border bg-card">
                <Mail className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Email</div>
                  <div className="text-foreground">menwa@usbypkp.ac.id</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://instagram.com/menwa_usbypkp"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-card border border-border p-8 hover:border-primary transition-all overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/30 transition-all" />
              <Instagram className="h-10 w-10 text-primary mb-6" strokeWidth={1.5} />
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-1">Instagram</div>
              <div className="font-display text-xl tracking-wider">@menwa_usbypkp</div>
              <div className="mt-6 text-xs uppercase tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Ikuti →
              </div>
            </a>

            <a
              href="https://wa.me/6285783336509"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-card border border-border p-8 hover:border-primary transition-all overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/30 transition-all" />
              <MessageCircle className="h-10 w-10 text-primary mb-6" strokeWidth={1.5} />
              <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-1">WhatsApp</div>
              <div className="font-display text-xl tracking-wider">+62 857-8333-6509</div>
              <div className="mt-6 text-xs uppercase tracking-[0.2em] text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Chat →
              </div>
            </a>

            <div className="sm:col-span-2 relative gradient-red p-8 clip-slant overflow-hidden">
              <Shield className="absolute -right-6 -bottom-6 h-40 w-40 text-foreground/10" strokeWidth={1} />
              <div className="relative">
                <div className="text-xs uppercase tracking-[0.3em] text-primary-foreground/80 mb-2">
                  Pendaftaran Anggota
                </div>
                <h3 className="font-display text-3xl text-primary-foreground mb-2">
                  Buka Setiap Tahun Ajaran Baru
                </h3>
                <p className="text-primary-foreground/80 text-sm max-w-md">
                  Pantau akun resmi kami untuk informasi rekrutmen calon anggota MENWA USBYPKP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 grid place-items-center bg-primary text-primary-foreground clip-slant">
              <Shield className="h-4 w-4" strokeWidth={2.5} />
            </div>
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Menwa USBYPKP © {new Date().getFullYear()}
            </span>
          </div>
          <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
            Widya Castrena Dharma Siddha
          </div>
        </div>
      </footer>
    </section>
  );
}