import React, { useEffect, useState } from 'react';
import { DrawingStep } from '../types';
import { Play, RotateCcw, Check, Pause } from 'lucide-react';

interface DrawingCanvasProps {
  steps: DrawingStep[];
}

export const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ steps }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play effect
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isPlaying && currentStepIndex < steps.length - 1) {
      timeout = setTimeout(() => {
        setCurrentStepIndex((prev) => prev + 1);
      }, 2500); // Slower for better observation
    } else if (currentStepIndex === steps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, currentStepIndex, steps.length]);

  const reset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      {/* Canvas Area */}
      <div className="flex-grow bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] bg-slate-50 relative flex items-center justify-center p-4 min-h-[300px]">
        <svg viewBox="0 0 400 400" className="w-full h-full max-w-[500px] max-h-[500px]">
           {/* Render all steps up to current index */}
           {steps.map((step, index) => (
             <g key={step.id} style={{ opacity: index <= currentStepIndex ? 1 : 0, transition: 'opacity 0.5s ease-in-out' }}>
               {step.svgElement}
             </g>
           ))}
        </svg>
        
        {/* Step Indicator */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm text-xs font-semibold text-slate-600 border border-slate-200">
           步骤 {currentStepIndex + 1} / {steps.length}
        </div>
      </div>

      {/* Controls & Description */}
      <div className="p-6 bg-white border-t border-slate-100">
        <div className="flex items-start gap-4 justify-between">
            <div className="flex-1">
                <h3 className="font-bold text-slate-800 text-lg mb-1">
                    图解说明
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed min-h-[3rem]">
                    {steps[currentStepIndex].description}
                </p>
            </div>
            <div className="flex gap-2 shrink-0">
                <button 
                    onClick={reset}
                    className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
                    title="重置 (Reset)"
                >
                    <RotateCcw className="w-5 h-5" />
                </button>
                <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                        currentStepIndex === steps.length - 1
                        ? 'bg-green-100 text-green-700 cursor-default'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                    disabled={currentStepIndex === steps.length - 1}
                >
                    {currentStepIndex === steps.length - 1 ? (
                        <>
                           <Check className="w-4 h-4" />
                           演示结束
                        </>
                    ) : isPlaying ? (
                        <>
                            <Pause className="w-4 h-4" />
                            暂停
                        </>
                    ) : (
                        <>
                           <Play className="w-4 h-4" />
                           自动播放
                        </>
                    )}
                </button>
            </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentStepIndex + 1) / steps.length) * 100}%` }}
            />
        </div>
      </div>
    </div>
  );
};