import React from 'react';
import { Play, Pause, Square, RotateCcw, Shuffle } from 'lucide-react';
import { Algorithm } from '../types/algorithm';

interface ControlsProps {
  isRunning: boolean;
  isPaused: boolean;
  algorithm: Algorithm;
  speed: number;
  arraySize: number;
  searchTarget: number;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onGenerateArray: () => void;
  onAlgorithmChange: (algorithm: Algorithm) => void;
  onSpeedChange: (speed: number) => void;
  onArraySizeChange: (size: number) => void;
  onSearchTargetChange: (target: number) => void;
}

export function Controls({
  isRunning,
  isPaused,
  algorithm,
  speed,
  arraySize,
  searchTarget,
  onStart,
  onPause,
  onReset,
  onGenerateArray,
  onAlgorithmChange,
  onSpeedChange,
  onArraySizeChange,
  onSearchTargetChange
}: ControlsProps) {
  const sortingAlgorithms = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'];
  const searchingAlgorithms = ['linear', 'binary'];
  const isSearchAlgorithm = searchingAlgorithms.includes(algorithm);

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Algorithm
        </label>
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as Algorithm)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          disabled={isRunning && !isPaused}
        >
          <optgroup label="Sorting Algorithms">
            {sortingAlgorithms.map((alg) => (
              <option key={alg} value={alg}>
                {alg.charAt(0).toUpperCase() + alg.slice(1)} Sort
              </option>
            ))}
          </optgroup>
          <optgroup label="Searching Algorithms">
            {searchingAlgorithms.map((alg) => (
              <option key={alg} value={alg}>
                {alg.charAt(0).toUpperCase() + alg.slice(1)} Search
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Array Size: {arraySize} elements
        </label>
        <input
          type="range"
          min="10"
          max="50"
          value={arraySize}
          onChange={(e) => onArraySizeChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          disabled={isRunning && !isPaused}
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>10</span>
          <span>50</span>
        </div>
      </div>

      {isSearchAlgorithm && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Target
          </label>
          <input
            type="number"
            value={searchTarget}
            onChange={(e) => onSearchTargetChange(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isRunning && !isPaused}
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Animation Speed: {speed}ms delay
        </label>
        <input
          type="range"
          min="50"
          max="1000"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Fast (50ms)</span>
          <span>Slow (1000ms)</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onGenerateArray}
          disabled={isRunning && !isPaused}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-sm"
        >
          <Shuffle size={16} />
          Generate New Array
        </button>
      </div>

      <div className="flex gap-2">
        {!isRunning || isPaused ? (
          <button
            onClick={onStart}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 font-medium shadow-sm"
          >
            <Play size={16} />
            {isPaused ? 'Resume' : 'Start Visualization'}
          </button>
        ) : (
          <button
            onClick={onPause}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-all duration-200 font-medium shadow-sm"
          >
            <Pause size={16} />
            Pause
          </button>
        )}
        
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 font-medium shadow-sm"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
}