import { AlgorithmStep } from '../types/algorithm';

export function* bubbleSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        message: `Comparing elements at positions ${j} and ${j + 1}`,
        currentLine: 2
      };

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swaps++;
        yield {
          array: [...array],
          swapping: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          message: `Swapped elements at positions ${j} and ${j + 1}`,
          currentLine: 3
        };
      }
    }
  }

  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Bubble Sort completed! ${comparisons} comparisons, ${swaps} swaps`,
    currentLine: -1
  };
}

export function* selectionSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    yield {
      array: [...array],
      comparing: [i],
      sorted: Array.from({ length: i }, (_, k) => k),
      message: `Finding minimum element from position ${i}`,
      currentLine: 1
    };

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [minIdx, j],
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Comparing positions ${minIdx} and ${j}`,
        currentLine: 3
      };

      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      swaps++;
      yield {
        array: [...array],
        swapping: [i, minIdx],
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Swapped minimum element to position ${i}`,
        currentLine: 5
      };
    }
  }

  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Selection Sort completed! ${comparisons} comparisons, ${swaps} swaps`,
    currentLine: -1
  };
}

export function* insertionSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;

    yield {
      array: [...array],
      comparing: [i],
      sorted: Array.from({ length: i }, (_, k) => k),
      message: `Inserting element at position ${i} into sorted portion`,
      currentLine: 1
    };

    while (j >= 0 && array[j] > key) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => k),
        message: `Comparing and shifting elements`,
        currentLine: 3
      };

      array[j + 1] = array[j];
      swaps++;
      j--;
    }
    
    array[j + 1] = key;
    
    yield {
      array: [...array],
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      message: `Element inserted at position ${j + 1}`,
      currentLine: 6
    };
  }

  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Insertion Sort completed! ${comparisons} comparisons, ${swaps} swaps`,
    currentLine: -1
  };
}

export function* mergeSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  let comparisons = 0;
  let swaps = 0;

  function* mergeSortHelper(start: number, end: number): Generator<AlgorithmStep> {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);

    yield {
      array: [...array],
      comparing: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      message: `Dividing array from ${start} to ${end}`
    };

    yield* mergeSortHelper(start, mid);
    yield* mergeSortHelper(mid + 1, end);
    yield* merge(start, mid, end);
  }

  function* merge(start: number, mid: number, end: number): Generator<AlgorithmStep> {
    const left = array.slice(start, mid + 1);
    const right = array.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [start + i, mid + 1 + j],
        message: `Merging: comparing ${left[i]} and ${right[j]}`
      };

      if (left[i] <= right[j]) {
        array[k] = left[i];
        i++;
      } else {
        array[k] = right[j];
        j++;
      }
      swaps++;
      k++;

      yield {
        array: [...array],
        comparing: [k - 1],
        message: `Placed element at position ${k - 1}`
      };
    }

    while (i < left.length) {
      array[k] = left[i];
      swaps++;
      i++;
      k++;
    }

    while (j < right.length) {
      array[k] = right[j];
      swaps++;
      j++;
      k++;
    }

    yield {
      array: [...array],
      sorted: Array.from({ length: end - start + 1 }, (_, i) => start + i),
      message: `Merged section from ${start} to ${end}`
    };
  }

  yield* mergeSortHelper(0, array.length - 1);

  yield {
    array: [...array],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    message: `Merge Sort completed! ${comparisons} comparisons, ${swaps} operations`
  };
}

export function* quickSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  let comparisons = 0;
  let swaps = 0;

  function* quickSortHelper(low: number, high: number): Generator<AlgorithmStep> {
    if (low < high) {
      const pi = yield* partition(low, high);
      yield* quickSortHelper(low, pi - 1);
      yield* quickSortHelper(pi + 1, high);
    }
  }

  function* partition(low: number, high: number): Generator<AlgorithmStep> {
    const pivot = array[high];
    let i = low - 1;

    yield {
      array: [...array],
      pivot: high,
      message: `Choosing pivot: ${pivot} at position ${high}`
    };

    for (let j = low; j < high; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j],
        pivot: high,
        message: `Comparing ${array[j]} with pivot ${pivot}`
      };

      if (array[j] < pivot) {
        i++;
        if (i !== j) {
          [array[i], array[j]] = [array[j], array[i]];
          swaps++;
          yield {
            array: [...array],
            swapping: [i, j],
            pivot: high,
            message: `Swapped ${array[j]} to correct partition`
          };
        }
      }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    swaps++;
    yield {
      array: [...array],
      swapping: [i + 1, high],
      message: `Placed pivot in correct position: ${i + 1}`
    };

    return i + 1;
  }

  yield* quickSortHelper(0, array.length - 1);

  yield {
    array: [...array],
    sorted: Array.from({ length: array.length }, (_, i) => i),
    message: `Quick Sort completed! ${comparisons} comparisons, ${swaps} swaps`
  };
}

export function* heapSort(arr: number[]): Generator<AlgorithmStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;

  function* heapify(n: number, i: number): Generator<AlgorithmStep> {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [left, largest],
        message: `Comparing left child ${array[left]} with parent ${array[largest]}`
      };
      
      if (array[left] > array[largest]) {
        largest = left;
      }
    }

    if (right < n) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [right, largest],
        message: `Comparing right child ${array[right]} with current largest ${array[largest]}`
      };
      
      if (array[right] > array[largest]) {
        largest = right;
      }
    }

    if (largest !== i) {
      [array[i], array[largest]] = [array[largest], array[i]];
      swaps++;
      yield {
        array: [...array],
        swapping: [i, largest],
        message: `Swapped parent with largest child`
      };
      
      yield* heapify(n, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]];
    swaps++;
    yield {
      array: [...array],
      swapping: [0, i],
      sorted: Array.from({ length: n - i }, (_, k) => i + k),
      message: `Moved largest element to position ${i}`
    };
    
    yield* heapify(i, 0);
  }

  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Heap Sort completed! ${comparisons} comparisons, ${swaps} swaps`
  };
}