import { AnalyticsPreferences } from './components/AnalyticsPreferences';
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ShortForm } from './components/ShortForm';
import { SelectedWork } from './components/SelectedWork';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS } from './data/projects';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenFeaturedProject = () => {
    setSelectedProject(PROJECTS[0]);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F9F9F7] text-[#1A1A1A] flex flex-col selection:bg-[#1A1A1A] selection:text-[#F9F9F7]">
      {/* 35mm Subtle Ambient Film Grain */}
      <div className="fixed inset-0 pointer-events-none film-grain opacity-25 z-30"></div>

      {/* 1. HEADER */}
      <Header
        onScrollToContact={handleScrollToContact}
      />

      <main className="flex-1 w-full">
        {/* 2. HERO */}
        <Hero
          featuredProject={PROJECTS[0]}
          onOpenFeaturedProject={handleOpenFeaturedProject}
        />

        {/* 3. SELECTED WORK */}
        <SelectedWork
          projects={PROJECTS}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <ShortForm />

      </main>

      {/* 5. FOOTER */}
      <Footer />
      <AnalyticsPreferences />

      {/* LIGHTWEIGHT MODAL VIEWER */}
      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
