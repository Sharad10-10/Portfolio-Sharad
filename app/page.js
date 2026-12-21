import AIAssistant from "@/components/AIAssistant/AIAssistant";
import ContactMe from "@/components/ContactMe/ContactMe";
import Dock from "@/components/Dock/Dock";
import ExperienceSection from "@/components/ExperienceSection/ExperienceSection";
import Header from "@/components/Header/Header";
import Introduction from "@/components/Introduction/Introduction";
import ProjectSection from "@/components/ProjectSection/ProjectSection";
import SkillsSection from "@/components/SkillsSection/SkillsSection";
import React from "react";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient background pattern & glow orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="bg-dot-pattern absolute inset-0" />
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/20" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/15" />
        <div className="absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-600/15" />
      </div>

      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Introduction />
        <ProjectSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactMe />
      </main>
      <Dock />
      <AIAssistant />
    </div>
  );
};

export default Home;