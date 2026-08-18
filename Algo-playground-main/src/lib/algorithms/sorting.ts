// Frame-based animation model shared by every visualizer.
// A "step" is a full snapshot of the array plus role annotations so the UI can
// render forward/backward without re-running the algorithm.

export interface SortStep {
  /** Current array state at this step. */
  array: number[];
  /** Indices currently being compared. */
  compared: number[];
  /** Indices being swapped/moved this step. */
  swapped: number[];
  /** Indices confirmed in final sorted position. */
  sorted: number[];
  /** Optional pivot/key index (quick/insertion). */
  pivot?: number;
  /** Human-readable explanation of what happened. */
  description: string;
}

export type SortGenerator = (input: number[]) => SortStep[];

const clone = (a: number[]) => a.slice();

function frame(
  array: number[],
  opts: Partial<Omit<SortStep, "array">> = {},
): SortStep {
  return {
    array: clone(array),
    compared: opts.compared ?? [],
    swapped: opts.swapped ?? [],
    sorted: opts.sorted ?? [],
    pivot: opts.pivot,
    description: opts.description ?? "",
  };
}

export const bubbleSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  const n = a.length;
  steps.push(frame(a, { description: "Starting Bubble Sort. Compare adjacent pairs and bubble the largest to the end." }));
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      steps.push(frame(a, { compared: [j, j + 1], sorted: [...sorted], description: `Compare ${a[j]} and ${a[j + 1]}.` }));
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push(frame(a, { swapped: [j, j + 1], sorted: [...sorted], description: `${a[j + 1]} > ${a[j]}, so swap them.` }));
      }
    }
    sorted.unshift(n - 1 - i);
    steps.push(frame(a, { sorted: [...sorted], description: `Position ${n - 1 - i} is now locked in place.` }));
  }
  sorted.unshift(0);
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const selectionSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const sorted: number[] = [];
  const n = a.length;
  steps.push(frame(a, { description: "Starting Selection Sort. Repeatedly select the minimum from the unsorted part." }));
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    steps.push(frame(a, { pivot: i, sorted: [...sorted], description: `Assume index ${i} (${a[i]}) is the minimum.` }));
    for (let j = i + 1; j < n; j++) {
      steps.push(frame(a, { compared: [min, j], pivot: i, sorted: [...sorted], description: `Compare current min ${a[min]} with ${a[j]}.` }));
      if (a[j] < a[min]) {
        min = j;
        steps.push(frame(a, { pivot: min, sorted: [...sorted], description: `New minimum found: ${a[min]}.` }));
      }
    }
    if (min !== i) {
      [a[i], a[min]] = [a[min], a[i]];
      steps.push(frame(a, { swapped: [i, min], sorted: [...sorted], description: `Swap minimum into position ${i}.` }));
    }
    sorted.push(i);
  }
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const insertionSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const n = a.length;
  steps.push(frame(a, { sorted: [0], description: "Starting Insertion Sort. Grow a sorted prefix one element at a time." }));
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    steps.push(frame(a, { pivot: i, sorted: Array.from({ length: i }, (_, k) => k), description: `Take key ${key} and insert it into the sorted prefix.` }));
    while (j >= 0 && a[j] > key) {
      steps.push(frame(a, { compared: [j, j + 1], pivot: i, description: `${a[j]} > ${key}, shift ${a[j]} right.` }));
      a[j + 1] = a[j];
      j--;
      steps.push(frame(a, { swapped: [j + 1, j + 2], description: `Shifted.` }));
    }
    a[j + 1] = key;
    steps.push(frame(a, { swapped: [j + 1], sorted: Array.from({ length: i + 1 }, (_, k) => k), description: `Place key ${key} at index ${j + 1}.` }));
  }
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const mergeSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const n = a.length;
  steps.push(frame(a, { description: "Starting Merge Sort. Recursively split, then merge sorted halves." }));

  function merge(lo: number, mid: number, hi: number) {
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      steps.push(frame(a, { compared: [lo + i, mid + 1 + j], description: `Merge: compare ${left[i]} and ${right[j]}.` }));
      if (left[i] <= right[j]) {
        a[k] = left[i++];
      } else {
        a[k] = right[j++];
      }
      steps.push(frame(a, { swapped: [k], description: `Write ${a[k]} into position ${k}.` }));
      k++;
    }
    while (i < left.length) { a[k] = left[i++]; steps.push(frame(a, { swapped: [k], description: `Copy remaining ${a[k]}.` })); k++; }
    while (j < right.length) { a[k] = right[j++]; steps.push(frame(a, { swapped: [k], description: `Copy remaining ${a[k]}.` })); k++; }
  }

  function sort(lo: number, hi: number) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    steps.push(frame(a, { compared: [lo, hi], description: `Split range [${lo}, ${hi}].` }));
    sort(lo, mid);
    sort(mid + 1, hi);
    merge(lo, mid, hi);
  }

  sort(0, n - 1);
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const quickSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const n = a.length;
  const sorted: number[] = [];
  steps.push(frame(a, { description: "Starting Quick Sort. Partition around a pivot, then recurse." }));

  function partition(lo: number, hi: number): number {
    const pivot = a[hi];
    steps.push(frame(a, { pivot: hi, sorted: [...sorted], description: `Choose pivot ${pivot} (index ${hi}).` }));
    let i = lo;
    for (let j = lo; j < hi; j++) {
      steps.push(frame(a, { compared: [j, hi], pivot: hi, sorted: [...sorted], description: `Compare ${a[j]} with pivot ${pivot}.` }));
      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];
        steps.push(frame(a, { swapped: [i, j], pivot: hi, sorted: [...sorted], description: `${a[j]} < pivot, swap into left partition.` }));
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    steps.push(frame(a, { swapped: [i, hi], sorted: [...sorted], description: `Place pivot at its sorted index ${i}.` }));
    sorted.push(i);
    return i;
  }

  function sort(lo: number, hi: number) {
    if (lo > hi) return;
    if (lo === hi) { sorted.push(lo); return; }
    const p = partition(lo, hi);
    sort(lo, p - 1);
    sort(p + 1, hi);
  }

  sort(0, n - 1);
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const heapSort: SortGenerator = (input) => {
  const a = clone(input);
  const steps: SortStep[] = [];
  const n = a.length;
  const sorted: number[] = [];
  steps.push(frame(a, { description: "Starting Heap Sort. Build a max-heap, then repeatedly extract the max." }));

  function heapify(size: number, i: number) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < size) {
      steps.push(frame(a, { compared: [largest, l], sorted: [...sorted], description: `Compare parent ${a[largest]} with left child ${a[l]}.` }));
      if (a[l] > a[largest]) largest = l;
    }
    if (r < size) {
      steps.push(frame(a, { compared: [largest, r], sorted: [...sorted], description: `Compare ${a[largest]} with right child ${a[r]}.` }));
      if (a[r] > a[largest]) largest = r;
    }
    if (largest !== i) {
      [a[i], a[largest]] = [a[largest], a[i]];
      steps.push(frame(a, { swapped: [i, largest], sorted: [...sorted], description: `Swap to maintain the max-heap property.` }));
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  steps.push(frame(a, { description: "Max-heap built. Largest element is at the root." }));
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    sorted.unshift(i);
    steps.push(frame(a, { swapped: [0, i], sorted: [...sorted], description: `Move current max to the end (index ${i}).` }));
    heapify(i, 0);
  }
  steps.push(frame(a, { sorted: Array.from({ length: n }, (_, k) => k), description: "Array fully sorted." }));
  return steps;
};

export const sortGenerators: Record<string, SortGenerator> = {
  "bubble-sort": bubbleSort,
  "selection-sort": selectionSort,
  "insertion-sort": insertionSort,
  "merge-sort": mergeSort,
  "quick-sort": quickSort,
  "heap-sort": heapSort,
};
