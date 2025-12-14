
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../data';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import SwipeStack from '../components/SwipeStack';
import SolarTermGrid from '../components/SolarTermGrid';
import InfiniteZoomGallery from '../components/InfiniteZoomGallery';
import HorizontalStripGallery from '../components/HorizontalStripGallery';
import NeuralHelixGallery from '../components/NeuralHelixGallery';
import AIInsight from '../components/AIInsight';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Project Not Found</h2>
          <Link to="/" className="text-sm border-b border-black pb-1 hover:text-gray-600">Return Home</Link>
        </div>
      </div>
    );
  }

  // Helper to determine image layout class
  const getImageLayoutClass = (img: { aspect: string; align?: string; layout?: string }) => {
    // Special case for Full Bleed Grid or Infinite Zoom or Horizontal Strip
    if (img.layout === 'grid' || img.layout === 'infinite-zoom' || img.layout === 'vertical-deck' || img.layout === 'horizontal-strip' || img.layout === 'neural-helix') {
      // Negative margins to counteract the section padding (px-6 md:px-12)
      // Width calculation adds the padding back to 100%
      return 'w-[calc(100%+3rem)] md:w-[calc(100%+6rem)] -ml-6 md:-ml-12';
    }

    // Base width
    let widthClass = 'w-full';
    if (img.aspect === 'square') widthClass = 'w-full md:w-2/3';
    if (img.aspect === 'portrait') widthClass = 'w-full md:w-1/2';

    // Alignment
    let marginClass = '';
    if (img.align === 'left') {
      marginClass = 'mr-auto';
    } else if (img.align === 'right') {
      marginClass = 'ml-auto';
    } else if (img.align === 'center') {
      marginClass = 'mx-auto';
    } else {
      // Default behavior if align not specified
      if (img.aspect === 'square') marginClass = 'ml-auto'; // Default square to right
      if (img.aspect === 'portrait') marginClass = 'mr-auto'; // Default portrait to left
    }

    return `${widthClass} ${marginClass}`;
  };

  return (
    <div className="w-full min-h-screen bg-white relative">
      {/* AI Insight Overlay */}
      <AIInsight projectTitle={project.title} projectDescription={project.description} />

      {/* Back Control - Sticky */}
      <div className="sticky top-24 z-40 px-6 md:px-12 pt-8 pointer-events-none">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest hover:opacity-60 transition-opacity bg-white/80 backdrop-blur-sm px-2 py-1 rounded pointer-events-auto">
          <ArrowLeft size={14} /> Back to Index
        </Link>
      </div>

      {/* Grid Header Info */}
      <section className="px-6 md:px-12 pt-12 pb-24 md:pt-20 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Col 1: Title (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <h1 className="text-6xl md:text-7xl xl:text-8xl font-sans font-bold tracking-tighter leading-[0.9] mb-4">
              {project.title}
            </h1>
            <ArrowRight className="w-12 h-12 md:w-16 md:h-16 stroke-[1.5px] mt-2" />
          </div>

          {/* Col 2: Metadata (Span 3) */}
          <div className="lg:col-span-3 pt-2 lg:pt-4 border-t lg:border-t-0 border-black lg:border-l lg:pl-8">
            <h3 className="text-[10px] font-sans font-bold uppercase tracking-widest mb-8">Project Background</h3>
            <ul className="flex flex-col space-y-6">
              <li>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Client</span>
                <span className="block text-sm font-medium text-black">{project.client}</span>
              </li>
              <li>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Year</span>
                <span className="block text-sm font-medium text-black">
                  {project.year}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Description (Span 4) */}
          <div className="lg:col-span-4 pt-2 lg:pt-4 border-t lg:border-t-0 border-black lg:border-l lg:pl-8">
            <h3 className="text-xs font-sans font-bold uppercase tracking-widest mb-6">Design Description</h3>
            <p className="text-sm md:text-base font-sans font-light leading-7 tracking-wide text-gray-800 whitespace-pre-line">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="px-6 md:px-12 pb-32">
        <div className="flex flex-col gap-12 md:gap-20">
          {project.images.map((img, index) => (
            <div 
              key={index} 
              className={`relative ${getImageLayoutClass(img)}`}
            >
              {/* Image Number Decoration - Hide for special full bleed layouts */}
              {img.layout !== 'grid' && img.layout !== 'infinite-zoom' && img.layout !== 'vertical-deck' && img.layout !== 'horizontal-strip' && img.layout !== 'neural-helix' && (
                <div className="absolute -top-8 left-0 md:-left-12 text-lg font-mono text-gray-400">
                  ({String(index + 1).padStart(2, '0')})
                </div>
              )}
              
              {/* SPECIAL LAYOUT: STACK */}
              {img.layout === 'stack' && img.urls && (
                <SwipeStack urls={img.urls} />
              )}
              
              {/* SPECIAL LAYOUT: SOLAR GRID MORPH */}
              {img.layout === 'grid' && img.urls && (
                <SolarTermGrid urls={img.urls} />
              )}

              {/* SPECIAL LAYOUT: INFINITE ZOOM */}
              {img.layout === 'infinite-zoom' && img.urls && (
                <InfiniteZoomGallery urls={img.urls} />
              )}
              
              {/* SPECIAL LAYOUT: HORIZONTAL STRIP */}
              {img.layout === 'horizontal-strip' && img.urls && (
                <HorizontalStripGallery urls={img.urls} />
              )}

              {/* SPECIAL LAYOUT: NEURAL HELIX */}
              {img.layout === 'neural-helix' && img.urls && (
                <div className="h-[100vh] w-full relative">
                   <NeuralHelixGallery urls={img.urls} />
                </div>
              )}
              
              {/* STANDARD LAYOUT: Single Main Image */}
              {img.layout !== 'stack' && img.layout !== 'grid' && img.layout !== 'infinite-zoom' && img.layout !== 'vertical-deck' && img.layout !== 'horizontal-strip' && img.layout !== 'neural-helix' && img.url && (
                <img 
                  src={img.url} 
                  alt={`Project detail ${index + 1}`} 
                  className={`w-full h-auto contrast-[1.05] ${img.urls ? 'mb-4 md:mb-6' : ''}`}
                  referrerPolicy="no-referrer"
                />
              )}

              {/* STANDARD LAYOUT: Multi-image Group (Grid/Flex) */}
              {img.layout !== 'stack' && img.layout !== 'grid' && img.layout !== 'infinite-zoom' && img.layout !== 'vertical-deck' && img.layout !== 'horizontal-strip' && img.layout !== 'neural-helix' && img.urls && (
                <div className={`w-full ${
                  img.layout === 'col' 
                    ? 'flex flex-col gap-3 md:gap-4'
                    : (img.urls.length >= 5 ? 'grid grid-cols-5 gap-4 md:gap-6' : 'flex gap-4 md:gap-6')
                }`}>
                  {img.urls.map((u, i) => (
                    <img 
                      key={i} 
                      src={u} 
                      className={`${
                        img.layout === 'col' 
                          ? 'w-full' 
                          : (img.urls!.length >= 5 ? 'w-full' : 'flex-1')
                      } min-w-0 object-contain`}
                      alt={`Project detail ${index + 1} part ${i + 1}`}
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
              )}

              {img.caption && (
                <p className="mt-4 text-xs text-gray-500 uppercase tracking-widest">{img.caption}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Next Project Link (Mock) */}
      <section className="px-6 md:px-12 py-24 border-t border-gray-100 bg-gray-50">
        <div className="text-center">
          <p className="text-xs font-sans uppercase tracking-widest text-gray-400 mb-4">Next Project</p>
          <Link to="/" className="text-4xl md:text-6xl font-sans font-bold hover:italic transition-all">
            View Index
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
