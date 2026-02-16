import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ScrollSequence = dynamic(() => import("@/components/ScrollSequence"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative bg-forest-primary min-h-screen">
      <Navbar />
      <ScrollSequence />
      <Footer />
    </main>
  );
}
