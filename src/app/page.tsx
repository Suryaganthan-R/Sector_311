"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navigation } from "@/components/navigation/Navigation";
import { Hero } from "@/components/hero/Hero";
import { SystemInit } from "@/components/hero/SystemInit";
import { About } from "@/components/hero/About";
import { Specifications } from "@/components/specifications/Specifications";
import { UserspaceComponents } from "@/components/specifications/UserspaceComponents";
import { Architecture } from "@/components/architecture/Architecture";
import { Filesystem } from "@/components/filesystem/Filesystem";
import { Terminal } from "@/components/terminal/Terminal";
import { SystemShowcase } from "@/components/terminal/SystemShowcase";
import { Roadmap } from "@/components/roadmap/Roadmap";
import { Download } from "@/components/download/Download";
import { SafetyNotice } from "@/components/download/SafetyNotice";
import { InstallationGuide } from "@/components/download/InstallationGuide";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  const [showInit, setShowInit] = useState(true);
  const [initCompleted, setInitCompleted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInit(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleInitComplete = () => {
    setInitCompleted(true);
    setTimeout(() => setShowInit(false), 500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence mode="wait">
        {showInit && (
          <motion.div
            key="system-init"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SystemInit onComplete={handleInitComplete} />
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation />

      <main className="flex-1">
        <Hero />
        <About />
        <Specifications />
        <UserspaceComponents />
        <Architecture />
        <Filesystem />
        <Terminal />
        <SystemShowcase />
        <Roadmap />
        <Download />
        <SafetyNotice />
        <InstallationGuide />
      </main>

      <Footer />
    </div>
  );
}