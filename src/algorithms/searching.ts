import { AlgorithmStep } from '../types/algorithm';

export function* linearSearch(arr: number[], target: number): Generator<AlgorithmStep> {
  const array = [...arr];
  let comparisons = 0;

  for (let i = 0; i < array.length; i++) {
    comparisons++;
    yield {
      array: [...array],
      comparing: [i],
      message: `Checking position ${i}: ${array[i]} === ${target}?`
    };

    if (array[i] === target) {
      yield {
        array: [...array],
        found: i,
        message: `Found target ${target} at position ${i}! Total comparisons: ${comparisons}`
      };
      return;
    }
  }

  yield {
    array: [...array],
    message: `Target ${target} not found in array. Total comparisons: ${comparisons}`
  };
}

export function* binarySearch(arr: number[], target: number): Generator<AlgorithmStep> {
  const array = [...arr];
  let left = 0;
  let right = array.length - 1;
  let comparisons = 0;

  // First, sort the array for binary search
  const sorted = [...array].sort((a, b) => a - b);
  
  yield {
    array: sorted,
    message: `Array sorted for binary search. Searching for ${target}`
  };

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    comparisons++;

    yield {
      array: sorted,
      comparing: [mid],
      message: `Checking middle position ${mid}: ${sorted[mid]} vs ${target}`
    };

    if (sorted[mid] === target) {
      yield {
        array: sorted,
        found: mid,
        message: `Found target ${target} at position ${mid}! Total comparisons: ${comparisons}`
      };
      return;
    }

    if (sorted[mid] < target) {
      left = mid + 1;
      yield {
        array: sorted,
        comparing: Array.from({ length: right - left + 1 }, (_, i) => left + i),
        message: `Target is greater. Searching right half from ${left} to ${right}`
      };
    } else {
      right = mid - 1;
      yield {
        array: sorted,
        comparing: Array.from({ length: right - left + 1 }, (_, i) => left + i),
        message: `Target is smaller. Searching left half from ${left} to ${right}`
      };
    }
  }

  yield {
    array: sorted,
    message: `Target ${target} not found in array. Total comparisons: ${comparisons}`
  };
}