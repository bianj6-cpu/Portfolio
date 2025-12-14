
import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data';
import { Project } from '../types';

// --- Components ---

// Card Component
const ProjectCard: React.FC<{ project: Project, isLarge?: boolean }> = ({ project, isLarge = false }) => (
  <Link 
    to={`/project/${project.id}`} 
    className={`group relative overflow-hidden rounded-3xl block w-full bg-gray-100 ${
      !isLarge ? 'aspect-[16/9]' : 'h-full min-h-[300px]'
    }`}
  >
    {/* Image Layer */}
    <img 
      src={project.thumbnail} 
      alt={project.title} 
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      referrerPolicy="no-referrer"
    />

    {/* Hover Overlay Layer */}
    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out" />

    {/* Text Layer (Fade In) */}
    <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out translate-y-4 group-hover:translate-y-0">
      <h3 className="text-xl md:text-2xl font-sans font-bold text-white mb-2 leading-tight">
        {project.title}
      </h3>
      <div className="flex items-center gap-3">
        <span className="text-[10px] md:text-xs font-mono text-gray-300 uppercase tracking-widest border border-white/30 px-2 py-1 rounded-full">
          {project.category}
        </span>
        <span className="text-[10px] md:text-xs font-mono text-gray-400">
          {project.year}
        </span>
      </div>
    </div>
  </Link>
);

const Home: React.FC = () => {
  // Spotlight logic using Ref for performance
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (spotlightRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Update position directly via DOM to avoid React render loop lag
      spotlightRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      spotlightRef.current.style.opacity = '1';
    }
  };

  const handleMouseLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  // Group projects into chunks of 3 for the 1-Large + 2-Small layout
  const bentoGroups = [];
  for (let i = 0; i < projects.length; i += 3) {
    bentoGroups.push(projects.slice(i, i + 3));
  }

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      {/* Hero / Title Section with Spotlight Interaction */}
      <section 
        className="relative w-full h-[60vh] md:h-[70vh] bg-white flex flex-col justify-center items-start px-6 md:px-12 overflow-hidden cursor-none"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative z-10 flex flex-col items-start">
          {/* Main Text - Black on White */}
          <h1 className="text-[15vw] leading-[0.8] font-black tracking-tighter text-black select-none">
            PORTFOLIO
          </h1>
          
          {/* Subtitle - tightly coupled below title */}
          <p className="text-xs font-mono text-gray-400 uppercase tracking-widest mt-4 ml-2">
            WORKING HOURS 2020-2025
          </p>
        </div>

        {/* 
            Spotlight Cursor 
            - mix-blend-mode: difference 
            - bg-white (Difference with White BG = Black)
            - bg-white (Difference with Black Text = White)
        */}
        <div 
          ref={spotlightRef}
          className="absolute w-24 h-24 md:w-32 md:h-32 bg-white rounded-full pointer-events-none mix-blend-difference z-20 transition-opacity duration-200"
          style={{ opacity: 0, top: 0, left: 0 }} // Initial hidden state
        />
      </section>

      {/* Bento Grid Stream */}
      <section className="px-6 md:px-12 pb-32">
        <div className="flex flex-col gap-8 md:gap-12">
          {bentoGroups.map((group, groupIndex) => {
            // Determine layout pattern based on row index
            // Even rows (0, 2...): Large Left, Stack Right
            // Odd rows (1, 3...): Stack Left, Large Right
            const isPatternA = groupIndex % 2 === 0;

            const largeProject = group[0];
            const smallProjects = group.slice(1);

            if (!largeProject) return null;

            return (
              <div key={groupIndex} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
                
                {/* 
                  PATTERN A: Large Left 
                  - Large Card spans 2 columns
                  - Small Stack spans 1 column
                */}
                {isPatternA ? (
                  <>
                    <div className="md:col-span-2 w-full h-full">
                      <ProjectCard project={largeProject} isLarge={true} />
                    </div>
                    <div className="md:col-span-1 flex flex-col gap-4 w-full h-full">
                      {smallProjects.map(p => (
                        <ProjectCard key={p.id} project={p} />
                      ))}
                    </div>
                  </>
                ) : (
                  /* 
                    PATTERN B: Large Right
                    - Small Stack Left (order 1 on desktop)
                    - Large Card Right (order 2 on desktop)
                  */
                  <>
                    {/* Small Stack - Left on Desktop */}
                    <div className="md:col-span-1 flex flex-col gap-4 w-full h-full order-2 md:order-1">
                      {smallProjects.map(p => (
                        <ProjectCard key={p.id} project={p} />
                      ))}
                    </div>
                    {/* Large Card - Right on Desktop */}
                    <div className="md:col-span-2 w-full h-full order-1 md:order-2">
                      <ProjectCard project={largeProject} isLarge={true} />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
