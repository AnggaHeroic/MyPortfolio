import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

// Halaman utama hanya menyusun komponen. Isinya ada di folder data/.
export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Work />
      <About />
      <Experience />
      <Contact />
    </main>
  );
}
