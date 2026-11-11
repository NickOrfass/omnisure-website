import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import CursorGlow from "@/components/CursorGlow";
import Seo from "@/components/Seo";
import ScrollProgress from "@/components/ScrollProgress";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Seo />
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[70vh]" aria-hidden="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}