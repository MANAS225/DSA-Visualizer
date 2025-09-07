export interface AlgorithmStep {
  array: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  pivot?: number;
  found?: number;
  message?: string;
  currentLine?: number;
}

export interface AlgorithmInfo {
  name: string;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  pseudocode: string[];
  steps: string[];
}

export interface Statistics {
  comparisons: number;
  swaps: number;
  timeElapsed: number;
}

export type SortingAlgorithm = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick' | 'heap';
export type SearchingAlgorithm = 'linear' | 'binary';
export type Algorithm = SortingAlgorithm | SearchingAlgorithm;