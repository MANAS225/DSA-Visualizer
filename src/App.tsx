import React from 'react';
import { ArrayVisualization } from './components/ArrayVisualization';
import { Controls } from './components/Controls';
import { AlgorithmInfo } from './components/AlgorithmInfo';
import { useAlgorithmVisualizer } from './hooks/useAlgorithmVisualizer';
import { Code2 } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const {
    array,
    currentStep,
    isRunning,
    isPaused,
    algorithm,
    speed,
    arraySize,
    searchTarget,
    statistics,
    start,
    pause,
    reset,
    generateArray,
    setAlgorithm,
    setSpeed,
    setArraySize,
    setSearchTarget
  } = useAlgorithmVisualizer();

  const maxValue = Math.max(...array, 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Code2 className="w-8 h-8 text-blue-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Algorithm Visualizer
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Educational tool for step-by-step visualization of sorting and searching algorithms
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <ArrayVisualization 
              step={currentStep} 
              maxValue={maxValue}
            />
          </div>

          <div className="space-y-6">
            <Controls
              isRunning={isRunning}
              isPaused={isPaused}
              algorithm={algorithm}
              speed={speed}
              arraySize={arraySize}
              searchTarget={searchTarget}
              onStart={start}
              onPause={pause}
              onReset={reset}
              onGenerateArray={generateArray}
              onAlgorithmChange={setAlgorithm}
              onSpeedChange={setSpeed}
              onArraySizeChange={setArraySize}
              onSearchTargetChange={setSearchTarget}
            />

            <AlgorithmInfo 
              algorithm={algorithm}
              statistics={statistics}
              currentStep={currentStep}
              // currentStep={currentStep}
            />
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS [By MANAS] </p>
        </footer>
      </div>
      <Analytics />
    </div>
  );
}

export default App;