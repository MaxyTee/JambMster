import React from "react";
import Header from "../src/components/Header";
import Sidebar from "../src/components/Sidebar";
import Footer from "../src/components/Footer";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#161c22] font-sans">
      {/* ── TOP NAV ── */}
      <Header />

      <div className="flex pt-[72px]">
        {/* ── SIDEBAR ── */}
        <Sidebar />
      </div>

      {children}

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
};

export default DashboardLayout;
