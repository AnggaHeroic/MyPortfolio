import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";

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
