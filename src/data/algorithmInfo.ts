import { AlgorithmInfo, Algorithm } from '../types/algorithm';

export const algorithmData: Record<Algorithm, AlgorithmInfo> = {
  bubble: {
    name: 'Bubble Sort',
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'for i = 0 to n-2:',
      '  for j = 0 to n-2-i:',
      '    if array[j] > array[j+1]:',
      '      swap(array[j], array[j+1])'
    ],
    steps: [
      'Compare adjacent elements',
      'Swap if left > right',
      'Continue until no swaps needed',
      'Largest elements "bubble" to the end'
    ]
  },
  selection: {
    name: 'Selection Sort',
    description: 'Finds the minimum element and places it at the beginning, then repeats for the remaining elements.',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'for i = 0 to n-1:',
      '  minIndex = i',
      '  for j = i+1 to n-1:',
      '    if array[j] < array[minIndex]:',
      '      minIndex = j',
      '  swap(array[i], array[minIndex])'
    ],
    steps: [
      'Find minimum element in unsorted portion',
      'Swap with first unsorted element',
      'Repeat for remaining elements',
      'Build sorted array from left to right'
    ]
  },
  insertion: {
    name: 'Insertion Sort',
    description: 'Builds the final sorted array one item at a time by inserting each element into its correct position.',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'for i = 1 to n-1:',
      '  key = array[i]',
      '  j = i - 1',
      '  while j >= 0 and array[j] > key:',
      '    array[j+1] = array[j]',
      '    j = j - 1',
      '  array[j+1] = key'
    ],
    steps: [
      'Take next element from unsorted portion',
      'Compare with sorted elements from right to left',
      'Shift larger elements one position right',
      'Insert element in correct position'
    ]
  },
  merge: {
    name: 'Merge Sort',
    description: 'Divides the array into halves, recursively sorts them, and then merges the sorted halves.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(n)',
    pseudocode: [
      'function mergeSort(array):',
      '  if length <= 1: return array',
      '  mid = length / 2',
      '  left = mergeSort(array[0...mid])',
      '  right = mergeSort(array[mid+1...end])',
      '  return merge(left, right)'
    ],
    steps: [
      'Divide array into two halves',
      'Recursively sort both halves',
      'Merge sorted halves back together',
      'Maintain sorted order during merge'
    ]
  },
  quick: {
    name: 'Quick Sort',
    description: 'Selects a pivot element and partitions the array around it, then recursively sorts the partitions.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)'
    },
    spaceComplexity: 'O(log n)',
    pseudocode: [
      'function quickSort(array, low, high):',
      '  if low < high:',
      '    pi = partition(array, low, high)',
      '    quickSort(array, low, pi-1)',
      '    quickSort(array, pi+1, high)'
    ],
    steps: [
      'Choose pivot element',
      'Partition array around pivot',
      'Recursively sort left partition',
      'Recursively sort right partition'
    ]
  },
  heap: {
    name: 'Heap Sort',
    description: 'Builds a max heap from the array, then repeatedly extracts the maximum element.',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'buildMaxHeap(array)',
      'for i = n-1 to 1:',
      '  swap(array[0], array[i])',
      '  heapify(array, 0, i)'
    ],
    steps: [
      'Build max heap from array',
      'Extract maximum (root) element',
      'Place at end of array',
      'Restore heap property for remaining elements'
    ]
  },
  linear: {
    name: 'Linear Search',
    description: 'Sequentially checks each element until the target is found or the list ends.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'for i = 0 to n-1:',
      '  if array[i] == target:',
      '    return i',
      'return -1'
    ],
    steps: [
      'Start from first element',
      'Compare each element with target',
      'Return index if found',
      'Continue until end of array'
    ]
  },
  binary: {
    name: 'Binary Search',
    description: 'Efficiently searches a sorted array by repeatedly dividing the search interval in half.',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)'
    },
    spaceComplexity: 'O(1)',
    pseudocode: [
      'left = 0, right = n-1',
      'while left <= right:',
      '  mid = (left + right) / 2',
      '  if array[mid] == target: return mid',
      '  if array[mid] < target: left = mid + 1',
      '  else: right = mid - 1',
      'return -1'
    ],
    steps: [
      'Array must be sorted first',
      'Find middle element',
      'Compare with target',
      'Eliminate half of remaining elements'
    ]
  }
};