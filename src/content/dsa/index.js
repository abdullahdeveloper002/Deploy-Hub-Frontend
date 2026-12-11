import bigOLesson from "@/content/dsa/big-o";
import spaceComplexityLesson from "@/content/dsa/space-complexity";
import twoPointersLesson from "@/content/dsa/two-pointers";
import slidingWindowLesson from "@/content/dsa/sliding-window";
import prefixSumsLesson from "@/content/dsa/prefix-sums";
import stacksLesson from "@/content/dsa/stacks";
import queuesLesson from "@/content/dsa/queues";
import linkedListsLesson from "@/content/dsa/linked-lists";
import hashMapsLesson from "@/content/dsa/hash-maps";
import heapsLesson from "@/content/dsa/heaps";
import graphsLesson from "@/content/dsa/graphs";
import binarySearchLesson from "@/content/dsa/binary-search";
import sortingLesson from "@/content/dsa/sorting";
import mergeSortLesson from "@/content/dsa/merge-sort";
import quickSortLesson from "@/content/dsa/quick-sort";
import treesLesson from "@/content/dsa/trees";
import treeTraversalLesson from "@/content/dsa/tree-traversal";
import bfsLesson from "@/content/dsa/bfs";
import dfsLesson from "@/content/dsa/dfs";
import recursionLesson from "@/content/dsa/recursion";
import backtrackingLesson from "@/content/dsa/backtracking";
import dynamicProgrammingLesson from "@/content/dsa/dynamic-programming";
import greedyLesson from "@/content/dsa/greedy";
import linearSearchLesson from "@/content/dsa/linear-search";
import selectionSortLesson from "@/content/dsa/selection-sort";
import insertionSortLesson from "@/content/dsa/insertion-sort";
import countingSortLesson from "@/content/dsa/counting-sort";
import avlTreesLesson from "@/content/dsa/avl-trees";
import dijkstraLesson from "@/content/dsa/dijkstra";

// The DSA course: its topics, in order, under their headings. To add a topic,
// add a file in this folder and list it here.
const course = {
  id: "dsa",
  name: "DSA",
  tagline: "Data structures and algorithms",
  description: "Learn how to store data well and solve problems quickly, with JavaScript.",
  sections: [
    {
      title: "Foundations",
      lessons: [bigOLesson, spaceComplexityLesson],
    },
    {
      title: "Arrays and strings",
      lessons: [twoPointersLesson, slidingWindowLesson, prefixSumsLesson],
    },
    {
      title: "Data structures",
      lessons: [stacksLesson, queuesLesson, linkedListsLesson, hashMapsLesson, heapsLesson, graphsLesson],
    },
    {
      title: "Searching and sorting",
      lessons: [
        linearSearchLesson,
        binarySearchLesson,
        sortingLesson,
        selectionSortLesson,
        insertionSortLesson,
        mergeSortLesson,
        quickSortLesson,
        countingSortLesson,
      ],
    },
    {
      title: "Trees and graphs",
      lessons: [treesLesson, treeTraversalLesson, avlTreesLesson, bfsLesson, dfsLesson, dijkstraLesson],
    },
    {
      title: "Techniques",
      lessons: [recursionLesson, backtrackingLesson, dynamicProgrammingLesson, greedyLesson],
    },
  ],
};

export default course;
