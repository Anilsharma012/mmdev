import React from "react";
import OLXStyleHeader from "../components/OLXStyleHeader";
import OLXStyleCategories from "../components/OLXStyleCategories";
import OLXStyleListings from "../components/OLXStyleListings";
import PackagesShowcase from "../components/PackagesShowcase";
import PWAInstallPrompt from "../components/PWAInstallPrompt";
import PWAInstallButton from "../components/PWAInstallButton";
import BottomNavigation from "../components/BottomNavigation";
import HomepageBanner from "../components/HomepageBanner";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-gray-50">
      <OLXStyleHeader />

      <main className="pb-16">
        <OLXStyleCategories />

        {/* Mid-size banner below "Find Property in Rohtak" section */}
        <div className="px-4 mb-6">
          <HomepageBanner position="homepage_middle" />
        </div>

        <OLXStyleListings />
        <PackagesShowcase />
      </main>

      <BottomNavigation />
      <PWAInstallPrompt />
      <PWAInstallButton />
      <Footer />
    </div>
  );
}
