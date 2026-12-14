"use client";
import Panels from "@/components/ui/panels";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import LoadingScreen from "@/components/ui/loading-screen";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { SECTION_IDS } from "@/config/sections";

export default function HomePage() {
  const activeId = useScrollSpy([...SECTION_IDS]);

  return (
    <main className="w-full">
      <LoadingScreen />
      <Header activeId={activeId} />
      <Panels activeId={activeId} />
      <Footer />
    </main>
  );
}
