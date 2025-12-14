
import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

interface AIInsightProps {
  projectTitle: string;
  projectDescription: string;
}

const AIInsight: React.FC<AIInsightProps> = ({ projectTitle, projectDescription }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);

  const fetchInsight = async () => {
    setLoading(true);
    try {
      // Call the serverless function backend
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Act as a senior art director. Provide a concise, professional critique and design analysis (under 100 words) for a project titled "${projectTitle}". The project description is: "${projectDescription}". Focus on the design aesthetic and strategic value.`
        })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setInsight(data.text);
    } catch (e) {
      setInsight("Unable to generate insight at this time.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => { setIsOpen(true); if (!insight) fetchInsight(); }}
        className="fixed bottom-8 right-8 z-50 flex items-center gap-2 bg-black text-white px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-transform"
      >
        <Sparkles size={16} />
        <span className="text-xs font-bold uppercase tracking-widest">AI Insight</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 w-80 md:w-96 bg-white border border-gray-200 shadow-2xl rounded-2xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Sparkles size={14} className="text-blue-600" />
          Design Analysis
        </h4>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black">
          <X size={16} />
        </button>
      </div>
      
      <div className="min-h-[100px] text-sm leading-relaxed text-gray-700 font-serif">
        {loading ? (
          <div className="flex items-center gap-2 text-gray-400 animate-pulse">
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75" />
            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150" />
          </div>
        ) : (
          insight
        )}
      </div>
    </div>
  );
};

export default AIInsight;
