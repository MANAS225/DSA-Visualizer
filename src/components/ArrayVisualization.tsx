import React from 'react';
import { AlgorithmStep } from '../types/algorithm';

interface ArrayVisualizationProps {
  step: AlgorithmStep | null;
  maxValue: number;
}

export function ArrayVisualization({ step, maxValue }: ArrayVisualizationProps) {
  if (!step) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 flex items-center justify-center">
        <p className="text-gray-500">Generate an array to start visualization</p>
      </div>
    );
  }

  const { array, comparing = [], swapping = [], sorted = [], pivot, found } = step;

  const getBarColor = (index: number): string => {
    if (found === index) return 'bg-yellow-400 border-yellow-500';
    if (sorted.includes(index)) return 'bg-green-400 border-green-500';
    if (swapping.includes(index)) return 'bg-red-500 border-red-600';
    if (comparing.includes(index)) return 'bg-orange-400 border-orange-500';
    if (pivot === index) return 'bg-purple-400 border-purple-500';
    return 'bg-blue-400 border-blue-500';
  };

  const getBarHeight = (value: number): string => {
    const height = Math.max((value / maxValue) * 300, 20);
    return `${height}px`;
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <div className="flex items-end justify-center gap-1 overflow-x-auto pb-4" style={{ minHeight: '400px' }}>
        {array.map((value, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-1 transition-all duration-500"
          >
            <div
              className={`border-2 rounded-t transition-all duration-500 ${getBarColor(index)} min-w-[16px] max-w-[20px] flex items-end justify-center text-white text-xs font-medium shadow-lg`}
              style={{ height: getBarHeight(value) }}
            >
              <span className="pb-1 transform rotate-0">{value}</span>
            </div>
            <span className="text-xs text-gray-500 font-mono">{index}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-900 font-medium">{step.message}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-400 border border-blue-500 rounded shadow-sm"></div>
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-orange-400 border border-orange-500 rounded shadow-sm"></div>
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 border border-red-600 rounded shadow-sm"></div>
          <span>Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 border border-green-500 rounded shadow-sm"></div>
          <span>Sorted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-400 border border-purple-500 rounded shadow-sm"></div>
          <span>Pivot</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 border border-yellow-500 rounded shadow-sm"></div>
          <span>Found</span>
        </div>
      </div>
    </div>
  );
}