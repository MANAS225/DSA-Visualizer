import React from 'react';
import { algorithmData } from '../data/algorithmInfo';
import { Algorithm, Statistics, AlgorithmStep } from '../types/algorithm';

interface AlgorithmInfoProps {
  algorithm: Algorithm;
  statistics: Statistics;
  currentStep: AlgorithmStep | null;
}

export function AlgorithmInfo({ algorithm, statistics, currentStep }: AlgorithmInfoProps) {
  const info = algorithmData[algorithm];

  const formatTime = (ms: number): string => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.name}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{info.description}</p>
      </div>

      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">Time Complexity</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Best Case:</span>
            <code className="bg-green-100 text-green-800 px-2 py-1 rounded font-mono text-xs">
              {info.timeComplexity.best}
            </code>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Average Case:</span>
            <code className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-mono text-xs">
              {info.timeComplexity.average}
            </code>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Worst Case:</span>
            <code className="bg-red-100 text-red-800 px-2 py-1 rounded font-mono text-xs">
              {info.timeComplexity.worst}
            </code>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Space Complexity:</span>
            <code className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-mono text-xs">
              {info.spaceComplexity}
            </code>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">Pseudocode</h4>
        <div className="bg-gray-50 rounded-lg p-3 font-mono text-xs space-y-1">
          {info.pseudocode.map((line, index) => (
            <div 
              key={index} 
              className={`transition-colors duration-200 ${
                currentStep?.currentLine === index 
                  ? 'bg-blue-200 text-blue-900 px-2 py-1 rounded' 
                  : 'text-gray-700'
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">How it Works</h4>
        <div className="space-y-2 text-sm text-gray-600">
          {info.steps.map((step, index) => (
            <div key={index} className="flex items-start gap-2">
              <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium mt-0.5 flex-shrink-0">
                {index + 1}
              </span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">Statistics</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-blue-600 font-medium">Comparisons</div>
            <div className="text-2xl font-bold text-blue-900">{statistics.comparisons}</div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-green-600 font-medium">Swaps</div>
            <div className="text-2xl font-bold text-green-900">{statistics.swaps}</div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg col-span-2">
            <div className="text-purple-600 font-medium">Time Elapsed</div>
            <div className="text-2xl font-bold text-purple-900">{formatTime(statistics.timeElapsed)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}