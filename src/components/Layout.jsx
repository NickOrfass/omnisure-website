import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import CookieBanner from "@/components/CookieBanner";
import CursorGlow from "@/components/CursorGlow";
import Seo from "@/components/Seo";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Seo />
      <CursorGlow />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <CookieBanner />
    </div>
  );
}