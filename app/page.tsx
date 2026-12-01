import Navbar from "@/components/layouts/navbar";
import Footer from "@/components/layouts/footer";
import Home from "@/app/(internal)/home/page";
import { NAV_LINKS } from "@/lib/constants";

export default function RootPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Home />
      </main>
      <Footer navLinks={NAV_LINKS} />
    </>
  );
}
