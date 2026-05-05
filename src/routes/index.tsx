import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Activities } from "@/components/site/Activities";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "MENWA USBYPKP — Disiplin, Loyal, Patriotik" },
      {
        name: "description",
        content:
          "Resimen Mahasiswa Universitas Sangga Buana YPKP. Wadah pengabdian, kepemimpinan, dan bela negara mahasiswa.",
      },
      { property: "og:title", content: "MENWA USBYPKP" },
      {
        property: "og:description",
        content:
          "Disiplin. Loyal. Patriotik. Bergabunglah bersama Resimen Mahasiswa USBYPKP.",
      },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Activities />
      <Gallery />
      <Contact />
    </main>
  );
}
