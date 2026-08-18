export type AlgoCategory = "Sorting" | "Searching" | "Trees" | "Graphs";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface AlgorithmMeta {
  slug: string;
  name: string;
  category: AlgoCategory;
  difficulty: Difficulty;
  summary: string;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  /** Whether an interactive visualizer is implemented in this phase. */
  available: boolean;
  tips?: string[];
  analogy?: string;
  mistakes?: string[];
}

export const algorithms: AlgorithmMeta[] = [
  {
    slug: "bubble-sort",
    name: "Bubble Sort",
    category: "Sorting",
    difficulty: "Beginner",
    summary: "Repeatedly steps through the list, comparing adjacent pairs and swapping them if out of order.",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    available: true,
    analogy: "Like bubbles rising in soda — the largest values 'bubble up' to the top on each pass.",
    tips: [
      "Best case O(n) only with an early-exit optimization when no swaps occur.",
      "Stable and in-place, but rarely used in production due to O(n²) behavior.",
    ],
    mistakes: ["Forgetting the early-exit flag.", "Off-by-one on the inner loop bound (n-1-i)."],
  },
  {
    slug: "selection-sort",
    name: "Selection Sort",
    category: "Sorting",
    difficulty: "Beginner",
    summary: "Selects the smallest remaining element and moves it to the front on each pass.",
    timeComplexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    available: true,
    analogy: "Like picking the shortest person from a line repeatedly to form a sorted row.",
    tips: ["Always O(n²) comparisons regardless of input.", "Minimizes the number of swaps (at most n-1)."],
    mistakes: ["Swapping every comparison instead of once per pass."],
  },
  {
    slug: "insertion-sort",
    name: "Insertion Sort",
    category: "Sorting",
    difficulty: "Beginner",
    summary: "Builds the sorted array one item at a time by inserting each element into its correct position.",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    available: true,
    analogy: "Like sorting a hand of playing cards — insert each new card into the right spot.",
    tips: ["Excellent for nearly-sorted or small arrays.", "Stable and adaptive."],
    mistakes: ["Overwriting the key before shifting.", "Not stopping the shift loop at index 0."],
  },
  {
    slug: "merge-sort",
    name: "Merge Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    summary: "Divide-and-conquer: recursively split the array then merge sorted halves.",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(n)",
    available: true,
    analogy: "Like merging two already-sorted stacks of paper into one sorted stack.",
    tips: ["Guaranteed O(n log n) — great for linked lists and external sorting.", "Stable but needs O(n) extra space."],
    mistakes: ["Incorrect mid calculation.", "Not copying leftover elements after the merge loop."],
  },
  {
    slug: "quick-sort",
    name: "Quick Sort",
    category: "Sorting",
    difficulty: "Intermediate",
    summary: "Partitions around a pivot so smaller elements go left, larger go right, then recurses.",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    spaceComplexity: "O(log n)",
    available: true,
    analogy: "Like organizing a party by a height threshold — shorter to one side, taller to the other.",
    tips: ["Worst case O(n²) on sorted input with poor pivot; use randomized/median pivots.", "In-place and cache-friendly."],
    mistakes: ["Bad pivot choice causing quadratic behavior.", "Incorrect partition index returned."],
  },
  {
    slug: "heap-sort",
    name: "Heap Sort",
    category: "Sorting",
    difficulty: "Advanced",
    summary: "Builds a max-heap, then repeatedly extracts the maximum to the end of the array.",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(1)",
    available: true,
    analogy: "Like a tournament bracket — the champion (max) surfaces to the top each round.",
    tips: ["In-place with guaranteed O(n log n).", "Not stable; poorer cache locality than quicksort."],
    mistakes: ["Wrong child index math (2i+1, 2i+2).", "Heapifying the full array after extraction instead of the shrunken heap."],
  },
  // Searching (coming next phase)
  { slug: "linear-search", name: "Linear Search", category: "Searching", difficulty: "Beginner", summary: "Scans each element sequentially until the target is found.", timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" }, spaceComplexity: "O(1)", available: false },
  { slug: "binary-search", name: "Binary Search", category: "Searching", difficulty: "Beginner", summary: "Repeatedly halves a sorted range to locate the target.", timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" }, spaceComplexity: "O(1)", available: false },
  // Graphs
  { slug: "bfs", name: "Breadth-First Search", category: "Graphs", difficulty: "Intermediate", summary: "Explores a graph level by level using a queue.", timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" }, spaceComplexity: "O(V)", available: false },
  { slug: "dfs", name: "Depth-First Search", category: "Graphs", difficulty: "Intermediate", summary: "Explores as far as possible along each branch using a stack/recursion.", timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" }, spaceComplexity: "O(V)", available: false },
  { slug: "dijkstra", name: "Dijkstra's Algorithm", category: "Graphs", difficulty: "Advanced", summary: "Finds shortest paths from a source using a priority queue.", timeComplexity: { best: "O(E log V)", average: "O(E log V)", worst: "O(E log V)" }, spaceComplexity: "O(V)", available: false },
  { slug: "a-star", name: "A* Search", category: "Graphs", difficulty: "Advanced", summary: "Heuristic-guided shortest path search.", timeComplexity: { best: "O(E)", average: "O(E)", worst: "O(b^d)" }, spaceComplexity: "O(V)", available: false },
  // Trees & structures
  { slug: "binary-search-tree", name: "Binary Search Tree", category: "Trees", difficulty: "Intermediate", summary: "Ordered tree supporting fast insert, search and delete.", timeComplexity: { best: "O(log n)", average: "O(log n)", worst: "O(n)" }, spaceComplexity: "O(n)", available: false },
  { slug: "avl-tree", name: "AVL Tree", category: "Trees", difficulty: "Advanced", summary: "Self-balancing BST guaranteeing O(log n) operations.", timeComplexity: { best: "O(log n)", average: "O(log n)", worst: "O(log n)" }, spaceComplexity: "O(n)", available: false },
  { slug: "linked-list", name: "Linked List", category: "Trees", difficulty: "Beginner", summary: "Linear structure of nodes linked by pointers.", timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" }, spaceComplexity: "O(n)", available: false },
  { slug: "stack", name: "Stack", category: "Trees", difficulty: "Beginner", summary: "LIFO structure with push and pop.", timeComplexity: { best: "O(1)", average: "O(1)", worst: "O(1)" }, spaceComplexity: "O(n)", available: false },
  { slug: "queue", name: "Queue", category: "Trees", difficulty: "Beginner", summary: "FIFO structure with enqueue and dequeue.", timeComplexity: { best: "O(1)", average: "O(1)", worst: "O(1)" }, spaceComplexity: "O(n)", available: false },
  { slug: "graph", name: "Graph Traversal", category: "Graphs", difficulty: "Intermediate", summary: "Visualize nodes and edges with traversal orders.", timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" }, spaceComplexity: "O(V)", available: false },
];

export const categories: AlgoCategory[] = ["Sorting", "Searching", "Trees", "Graphs"];
export const difficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export function getAlgorithm(slug: string): AlgorithmMeta | undefined {
  return algorithms.find((a) => a.slug === slug);
}
