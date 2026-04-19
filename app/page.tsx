import Image from "next/image";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Technlogies from '@/components/Technlogies';

export default function Home() {
  return (
    <div className="bg-neutral-100 min-h-screen text-black">
     <main className="">
       <Hero />
       <Technlogies />
       <Footer />
     </main>
    </div>
  );
}
