"use client";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "@/app/component/home/HeroSection";
import ReviewsSection from "@/app/component/home/ReviewsSection";
import NearbySection from "@/app/component/home/NearbySection";
import PackagesSection from "@/app/component/home/PackagesSection";
import CallToAction from "@/app/component/home/CallToAction";

// Dynamically import sections with SSR disabled
const HotelsSection = dynamic(
  () => import("@/app/component/home/HotelsSection"),
  {
    loading: () => (
      <div className="h-screen flex items-center justify-center">
        Loading Hotels...
      </div>
    ),
    ssr: false,
  }
);

const CabsSection = dynamic(() => import("@/app/component/home/CabsSection"), {
  loading: () => (
    <div className="h-screen flex items-center justify-center">
      Loading Cabs...
    </div>
  ),
  ssr: false,
});

const OtherServicesSection = dynamic(
  () => import("@/app/component/home/OtherServicesSection"),
  {
    loading: () => (
      <div className="h-screen flex items-center justify-center">
        Loading Services...
      </div>
    ),
    ssr: false,
  }
);

export default function Home() {
  return (
    <main className="position-relative mt-5">
      {/* Hero Section */}
      <HeroSection />

      {/* Hotels Section */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800 w-full">
        <Suspense
          fallback={
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-300">Loading hotels...</p>
            </div>
          }
        >
          <HotelsSection />
        </Suspense>
      </section>

      {/* Cabs Section */}
      <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-900 w-full">
        <Suspense
          fallback={
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-300">Loading cabs...</p>
            </div>
          }
        >
          <CabsSection />
        </Suspense>
      </section>

      {/* Nearby Places */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800 w-full">
        <Suspense
          fallback={
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-300">Loading nearby places...</p>
            </div>
          }
        >
          <NearbySection />
        </Suspense>
      </section>

      {/* Packages Section */}
      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800 w-full">
        <Suspense
          fallback={
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-300">Loading nearby places...</p>
            </div>
          }
        >
          <PackagesSection />
        </Suspense>
      </section>

      {/* Customer Reviews */}
      <ReviewsSection />

      {/* Other Services */}
      <section className="py-16 bg-white">
        <Suspense
          fallback={
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-500">Loading services...</p>
            </div>
          }
        >
          <OtherServicesSection />
        </Suspense>
        <CallToAction />
      </section>
    </main>
  );
}
