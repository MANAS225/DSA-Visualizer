import { useState, useRef, useCallback } from 'react';
import React from 'react';
import { Algorithm, AlgorithmStep, Statistics } from '../types/algorithm';
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort } from '../algorithms/sorting';
import { linearSearch, binarySearch } from '../algorithms/searching';

export function useAlgorithmVisualizer() {
  const [array, setArray] = useState<number[]>([]);
  const [currentStep, setCurrentStep] = useState<AlgorithmStep | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [algorithm, setAlgorithm] = useState<Algorithm>('bubble');
  const [speed, setSpeed] = useState(100);
  const [arraySize, setArraySize] = useState(25);
  const [searchTarget, setSearchTarget] = useState(25);
  const [statistics, setStatistics] = useState<Statistics>({
    comparisons: 0,
    swaps: 0,
    timeElapsed: 0
  });

  const generatorRef = useRef<Generator<AlgorithmStep> | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const generateArray = useCallback(() => {
    const newArray = Array.from({ length: arraySize }, () => 
      Math.floor(Math.random() * 90) + 10
    );
    setArray(newArray);
    setCurrentStep({ array: newArray, message: 'Array generated. Ready to start algorithm.' });
    setStatistics({ comparisons: 0, swaps: 0, timeElapsed: 0 });
  }, [arraySize]);

  const getAlgorithmGenerator = useCallback((alg: Algorithm, arr: number[]): Generator<AlgorithmStep> => {
    switch (alg) {
      case 'bubble':
        return bubbleSort(arr);
      case 'selection':
        return selectionSort(arr);
      case 'insertion':
        return insertionSort(arr);
      case 'merge':
        return mergeSort(arr);
      case 'quick':
        return quickSort(arr);
      case 'heap':
        return heapSort(arr);
      case 'linear':
        return linearSearch(arr, searchTarget);
      case 'binary':
        return binarySearch(arr, searchTarget);
      default:
        throw new Error(`Unknown algorithm: ${alg}`);
    }
  }, [searchTarget]);

  const runNextStep = useCallback(() => {
    if (!generatorRef.current) return;

    const result = generatorRef.current.next();
    
    if (!result.done) {
      setCurrentStep(result.value);
      
      // Update statistics
      setStatistics(prev => ({
        ...prev,
        timeElapsed: Date.now() - startTimeRef.current
      }));

      // Extract statistics from message if available
      const message = result.value.message || '';
      const compMatch = message.match(/(\d+) comparisons/);
      const swapMatch = message.match(/(\d+) swaps/);
      
      if (compMatch) {
        setStatistics(prev => ({ ...prev, comparisons: parseInt(compMatch[1]) }));
      }
      if (swapMatch) {
        setStatistics(prev => ({ ...prev, swaps: parseInt(swapMatch[1]) }));
      }

      if (!isPaused) {
        timeoutRef.current = setTimeout(runNextStep, speed);
      }
    } else {
      setIsRunning(false);
      setIsPaused(false);
    }
  }, [speed, isPaused]);

  const start = useCallback(() => {
    if (array.length === 0) {
      generateArray();
      return;
    }

    if (!generatorRef.current || (!isRunning && !isPaused)) {
      generatorRef.current = getAlgorithmGenerator(algorithm, array);
      startTimeRef.current = Date.now();
      setStatistics({ comparisons: 0, swaps: 0, timeElapsed: 0 });
    }

    setIsRunning(true);
    setIsPaused(false);
    runNextStep();
  }, [array, algorithm, generateArray, getAlgorithmGenerator, isRunning, isPaused, runNextStep]);

  const pause = useCallback(() => {
    setIsPaused(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    generatorRef.current = null;
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (array.length > 0) {
      setCurrentStep({ 
        array: [...array], 
        message: 'Algorithm reset. Ready to start again.' 
      });
    }
    
    setStatistics({ comparisons: 0, swaps: 0, timeElapsed: 0 });
  }, [array]);

  // Generate initial array on mount
  React.useEffect(() => {
    generateArray();
  }, []);

  // Reset when algorithm changes
  React.useEffect(() => {
    reset();
  }, [algorithm]);

  // Update search target when array changes
  React.useEffect(() => {
    if (array.length > 0) {
      const randomIndex = Math.floor(Math.random() * array.length);
      setSearchTarget(array[randomIndex]);
    }
  }, [array]);

  return {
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
  };
}