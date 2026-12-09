(function () {
  "use strict";

  // English reference answers for the fill-in and short-answer questions.
  const pack = {
    // ===================== short-fill.js =====================
    "fill-01": {
      en: { reference: "An interface only specifies a behavioral contract of what can be done and provides no concrete implementation; the implementing class is responsible for the actual details." }
    },
    "fill-02": {
      en: { reference: "capacity and load factor; the threshold = capacity × load factor, and the array is resized once the element count reaches that threshold." }
    },
    "fill-03": {
      en: { reference: "allocate memory for the object on the heap, invoke the constructor to initialize it, and finally return a reference to that object." }
    },
    "fill-04": {
      en: { reference: "the reference variable is arithmeticProgress, and its declared type is Progression (it stores the address of the object, not the object itself)." }
    },
    "fill-05": {
      en: { reference: "LIFO (Last In, First Out)." }
    },
    "fill-06": {
      en: { reference: "dynamic memory allocation: objects are allocated on the heap on demand at runtime." }
    },
    "fill-07": {
      en: { reference: "For example, `new int[10]` allocates 10 × 4 = 40 bytes of contiguous space at runtime; you request exactly what you need instead of fixing it at compile time." }
    },
    "fill-08": {
      en: { reference: "Upper-bounded wildcard `<? extends T>`: read-only, accepts T and its subtypes; lower-bounded wildcard `<? super T>`: write-oriented, accepts T and its supertypes." }
    },
    "fill-09": {
      en: { reference: "write reusable code with type parameters and have types checked at compile time, thereby avoiding explicit casts and runtime type errors." }
    },
    "fill-11": {
      en: { reference: "composition." }
    },
    "fill-12": {
      en: { reference: "Composition: the lifetimes of the whole and the part are bound together, so the part cannot exist independently of the whole (a strong has-a relationship)." }
    },
    "fill-13": {
      en: { reference: "aggregation." }
    },
    "fill-14": {
      en: { reference: "Aggregation: the whole contains the part, but the part can exist independently of the whole (a weak has-a relationship)." }
    },
    "fill-15": {
      en: { reference: "FIFO (First In, First Out)." }
    },
    "fill-16": {
      en: { reference: "front." }
    },
    "fill-17": {
      en: { reference: "set." }
    },
    "fill-18": {
      en: { reference: "initial capacity." }
    },
    "fill-20": {
      en: { reference: "shift one position toward the head (forward) to fill the gap left by the deleted element." }
    },
    "fill-21": {
      en: { reference: "the heap-order property (the parent–child key relationship) and the complete binary tree / structural property (the complete binary tree shape)." }
    },
    "fill-22": {
      en: { reference: "complete binary tree (the structural property)." }
    },
    "fill-23": {
      en: { reference: "Division, Mid-square, Extraction, and Folding (including shift folding / boundary folding)." }
    },

    // ================== short-fill-extra.js ==================
    "fill-mq-01": {
      en: { reference: "linearithmic time, i.e. O(n log n)." }
    },
    "fill-mq-02": {
      en: { reference: "O(n²) (quadratic time)." }
    },
    "fill-mq-03": {
      en: { reference: "an exponential problem, for example computing Fibonacci with naive recursion." }
    },
    "fill-mq-04": {
      en: { reference: "red." }
    },
    "fill-mq-05": {
      en: { reference: "size = (rear − front + N) % N (where front points to the front element, rear points to the rear element, and N is the array capacity)." }
    },
    "fill-mq-06": {
      en: { reference: "3 elements (4, 11, −1)." }
    },
    "fill-mq-07": {
      en: { reference: "For any node, every key in its left subtree < the node's key ≤ every key in its right subtree (∀ parent: leftChild < parent ≤ rightChild)." }
    },
    "fill-mq-08": {
      en: { reference: "its in-order successor (the smallest node in its right subtree); if it has only one child, that child replaces it." }
    },
    "fill-mq-09": {
      en: { reference: "the last node of the heap." }
    },
    "fill-mq-11": {
      en: { reference: "−1 ≤ BF ≤ +1 (i.e. {−1, 0, +1})." }
    },
    "fill-mq-13": {
      en: { reference: "O(n) (linear time)." }
    },
    "fill-mq-14": {
      en: { reference: "O(n²) (quadratic time)." }
    },
    "fill-mq-17": {
      en: { reference: "the hash code and the compression function." }
    },
    "fill-mq-19": {
      en: { reference: "i) 2 (counting edges, with a leaf having height 0); ii) −1; iii) right heavy." }
    },

    // ===================== short-essay.js =====================
    "essay-04": {
      en: { reference: "Index 1 → (1,4)\nIndex 2 → (42,7) → (2,21)\nIndex 4 → (4,14)\nIndex 19 → (39,3)\nAll other indices are empty.\nNote: colliding entries hang on the same bucket's linked list." }
    },
    "essay-05": {
      en: { reference: "is-a is inheritance (generalization): the subclass is a kind of its superclass, e.g. Dog is-a Animal;\nisPartOf is a whole–part relationship (composition/aggregation): the part is a part of the whole, e.g. Engine isPartOf Car." }
    },
    "essay-06": {
      en: { reference: "The output is 3; subsequent pops then yield 2 and 1 in turn." }
    },
    "essay-07": {
      en: { reference: "GenericStack<T>: compile-time type checking, no cast needed when retrieving elements, and type errors are exposed at compile time;\nGenericStack (raw type): exists for compatibility with legacy code, lacks generic checking, requires an explicit cast on retrieval, and may produce unchecked warnings and a runtime ClassCastException." }
    },
    "essay-09": {
      en: { reference: "An ordinary queue dequeues in FIFO order, first in first out;\na priority queue dequeues by priority, always removing the element with the highest (or lowest) priority, so insertion order does not determine dequeue order." }
    },
    "essay-10": {
      en: { reference: "A heap is a complete binary tree that satisfies the heap-order property: in a min-heap every node is no greater than its children, and in a max-heap every node is no less than its children; it is usually stored in an array in level order." }
    },
    "essay-12": {
      en: { reference: "Iterator<Map.Entry<K, V>> it = map.entrySet().iterator();\nIf you only need keys: Iterator<K> it = map.keySet().iterator();" }
    },
    "essay-13": {
      en: { reference: "hasNext() returns whether there are more unvisited elements (boolean);\nnext() returns the next element and advances the cursor by one." }
    },
    "essay-14": {
      en: { reference: "threshold = 28 × 0.75 = 21; resizing is triggered when the element count reaches 21 (usually the capacity is doubled and the entries are rehashed)." }
    },
    "essay-15": {
      en: { reference: "balance factor = height(left subtree) − height(right subtree);\nthe legal values are −1, 0, and +1.\nNote: some textbooks use the opposite sign, so state the convention you use in your answer." }
    },
    "essay-18": {
      en: { reference: "1) hash code: map the key to an integer;\n2) compression: compress the hash code into the range [0, N−1] of table length N (e.g. by taking the modulus)." }
    },
    "essay-19": {
      en: { reference: "0: 44\n1: 34\n2: 45\n3: —\n4: —\n5: —\n6: 39\n7: 29\n8: 40\n9: 53\n10: 120\n(45 collides with 34 and goes to 2; 40 collides with 29 and goes to 8)" }
    },
    "essay-20": {
      en: { reference: "h1 = 89 mod 11 = 1;\nh2 = 7 − (89 mod 7) = 7 − 5 = 2;\ni = 1 → (1 + 1×2) mod 11 = 3;\ni = 2 → (1 + 2×2) mod 11 = 5.\nSo the probe sequence is 1 → 3 → 5 → …" }
    },
    "essay-21": {
      en: { reference: "mergeSort(a, lo, hi):\n  if lo >= hi return\n  mid = (lo + hi) / 2\n  mergeSort(a, lo, mid)\n  mergeSort(a, mid+1, hi)\n  merge(a, lo, mid, hi)   // merge the two sorted halves\n\nTime: O(n log n); space: O(n)." }
    },
    "essay-22": {
      en: { reference: "quickSort(a, lo, hi):\n  if lo >= hi return\n  p = partition(a, lo, hi)   // choose a pivot, put smaller elements left and larger ones right\n  quickSort(a, lo, p-1)\n  quickSort(a, p+1, hi)\n\nAverage O(n log n), worst case O(n²) (e.g. when the pivot is always an extreme value)." }
    },

    // =================== short-essay-extra.js ===================
    "essay-partd-06": {
      en: { reference: "is-a (inheritance / generalization): a hollow triangular arrowhead on a solid line, with the arrow pointing to the superclass.\nisPartOf (whole–part):\n  · aggregation: a hollow diamond drawn at the \"whole\" end, with the other end connected to the \"part\".\n  · composition: a filled diamond drawn at the \"whole\" end (the part is destroyed together with the whole).\nKey points: is-a uses a triangular arrowhead pointing to the superclass; isPartOf uses a diamond at the whole end — hollow = weak aggregation, filled = strong composition." }
    },
    "essay-partd-12": {
      en: { reference: "A reference variable is a variable that stores the address (reference) of an object in the heap, not the object's data itself. It can be used to access the object's fields and methods; it can be assigned null to indicate that it currently points to no object; and several reference variables can point to the same object." }
    },
    "essay-mq-01": {
      en: { reference: "Insert 1..7 in order (B = black, R = red):\n1) Insert 1: 1 becomes the black root.\n2) Insert 2: 2 is red and becomes the right child of 1 (parent is black, valid).\n3) Insert 3: 3 is red and becomes the right child of 2; parent 2 is red, uncle nil is black, and this is an RR case → left-rotate at 1, and 2 rises to become the root; color 2 black and color 1 and 3 red.\n4) Insert 4: 4 is red and becomes the right child of 3; parent 3 is red and uncle 1 is red → recolor: color 3 and 1 black, color grandparent 2 red, then recolor 2 black again because it is the root.\n5) Insert 5: 5 is red and becomes the right child of 4; parent 4 is red, uncle nil is black, and this is an RR case → left-rotate at 3, and 4 rises; color 4 black and color 3 and 5 red.\n6) Insert 6: 6 is red and becomes the right child of 5; parent 5 is red and uncle 3 is red → recolor: color 5 and 3 black and grandparent 4 red (parent 2 is black, so stop).\n7) Insert 7: 7 is red and becomes the right child of 6; parent 6 is red, uncle nil is black, and this is an RR case → left-rotate at 5, and 6 rises; color 6 black and color 5 and 7 red.\nFinal tree: 2(B) is the root; left child 1(B); right child 4(R), with 4's left child 3(B) and right child 6(B), and 6's left child 5(R) and right child 7(R).\nEvery simple path contains exactly 2 black nodes, satisfying black-height balance." }
    },
    "essay-mq-02": {
      en: { reference: "Balance factor of each node BF = height(left subtree) − height(right subtree) (leaf height 1):\n  48: 0   54: 0   62: 0−1 = −1   50: 1−2 = −1   88: 0   78: 3−1 = +2\nNode 78 has BF=+2 (left heavy) and its left child 50 has BF=−1 (right heavy) → this is an LR case.\nFix: ① Left-rotate at 50 (right child 62 rises): 62 takes the place of 50, 50 becomes 62's left child, and 62's former left child 54 is reattached to the right of 50 → 78's left child becomes 62.\n② Right-rotate at 78 (left child 62 rises): 62 rises to the root, 78 becomes 62's right child, and 62's former right subtree (empty) is reattached to the left of 78.\nAfter rotation: 62 is the root; left child 50 (left 48, right 54); right child 78 (left empty, right 88). All nodes now have BF within −1..+1, so the tree is balanced.\n（AI-derived answer, verify against the slides.）" }
    },
    "essay-mq-03": {
      en: { reference: "① Delete 50: 50 is a red leaf, so delete it directly without affecting the black height. The tree becomes 30(B){20(B), 40(B)}.\n② Delete 40: 40 is a black leaf, so deleting it creates a double black at its position.\n  40's sibling is 20(B), and both of 20's children are black nil → this is the \"sibling black with both children black\" case: color sibling 20 red and move the double black up to parent 30.\n  30 is the root → just color 30 black and the double black is resolved.\nFinal: 30(B) is the root, with left child 20(R) and an empty right child.\n（AI-derived answer, verify against the slides.）" }
    },
    "essay-mq-04": {
      en: { reference: "① Delete 29: 29 is a red leaf, so delete it directly with no effect.\n② Delete 28: 28 is a black leaf, so deleting it creates a double black. 28's sibling is 15(B) (the left child of parent 25), and both of 15's children are black nil →\n  this is the \"sibling black with both children black\" case: color sibling 15 red and move the double black up to parent 25.\n  Parent 25 is red → just color 25 black and the double black is resolved.\nFinal: 30(B) is the root; left child 25(B) (left 15(R), right empty); right child 100(B).\n（AI-derived answer, verify against the slides.）" }
    },
    "essay-mq-05": {
      en: { reference: "A left rotation makes the right child y take x's place, x becomes y's left child, and y's former left subtree β is reattached to the right of x (the order α < x < β < y < γ is preserved).\nLine-by-line:\n1  y.left = x.right        take y's left subtree β.\n2  x.right = y.left        attach β to the right of x.\n3  if y.left ≠ T.nil       if β is not empty.\n4      y.left.p = x        point β's parent pointer to x.\n5  y.p = x.p               let y replace x in its link to the parent.\n6  if x.p == T.nil         if x was the root.\n7      T.root = y          y becomes the new root.\n8  elseif x == x.p.left    if x is a left child.\n9      x.p.left = y        change the parent's left pointer to y.\n10 else x.p.right = y      otherwise change the parent's right pointer to y.\n11 y.left = x              x becomes y's left child.\n12 x.p = y                x's parent pointer points to y." }
    },
    "essay-mq-06": {
      en: { reference: "A right rotation makes the left child x take y's place, y becomes x's right child, and x's former right subtree β is reattached to the left of y (the order α < x < β < y < γ is preserved).\nRIGHT-ROTATE(T, y):\n1  x = y.left              set x to y's left child.\n2  y.left = x.right        take x's right subtree β.\n3  if x.right ≠ T.nil      if β is not empty.\n4      x.right.p = y       point β's parent pointer to y.\n5  x.p = y.p               let x replace y in its link to the parent.\n6  if y.p == T.nil         if y was the root.\n7      T.root = x          x becomes the new root.\n8  elseif y == y.p.right   if y is a right child.\n9      y.p.right = x       change the parent's right pointer to x.\n10 else y.p.left = x       otherwise change the parent's left pointer to x.\n11 x.right = y            y becomes x's right child.\n12 y.p = x                y's parent pointer points to x." }
    },
    "essay-mq-07": {
      en: { reference: "For any node n in the tree: every key in its left subtree is less than key(n), and every key in its right subtree is greater than or equal to key(n); moreover, both the left and right subtrees are themselves BSTs.\nFormally: for every node n, every node l in the left subtree and every node r in the right subtree satisfy key(l) < key(n) ≤ key(r) (use a strict inequality on the right if duplicates are not allowed)." }
    },
    "essay-mq-08": {
      en: { reference: "· If the deleted node has two children: replace it with its in-order successor (the smallest / leftmost node in its right subtree) or its in-order predecessor (the largest / rightmost node in its left subtree), depending on the implementation convention (this course usually uses the in-order successor).\n· If it has only one child: that child directly takes its place.\n· If it is a leaf: delete it directly." }
    },
    "essay-mq-11": {
      en: { reference: "balance factor = height(left subtree) − height(right subtree), and its legal values are −1, 0, and +1. As soon as any node falls outside this range, rotations are needed to rebalance." }
    },
    "essay-mq-12": {
      en: { reference: "O(n). Under big-O notation, the constant coefficient 8 and the lower-order constant term 100 are dropped, keeping only the highest-order term n, so the complexity is linear time O(n)." }
    },
    "essay-mq-17": {
      en: { reference: "The outer loop runs (n−1) times and the inner loop also runs (n−1) times each iteration, so the total number of operations is ≈ (n−1)² = n² − 2n + 1, hence O(n²).\nNote: if the inner bound is a constant c (e.g. j < 5), the total becomes c·(n−1), reducing the complexity to O(n)." }
    },
    "essay-mq-15": {
      en: { reference: "Rule: each time use the first element of the current sublist as the pivot, put elements smaller than it on the left and elements greater than or equal to it on the right, then recurse on the left and right sublists.\na) First level, pivot=0: left [−1], right [3,5,2]; the right sublist has pivot=3 → left [2], right [5]. Result: [−1, 0, 2, 3, 5].\nb) First level, pivot=0: left [−1], right [3,5,2] → recursion as above. Result: [−1, 0, 2, 3, 5].\nc) Result (ascending): [13, 14, 22, 38, 45, 48, 58, 69, 72, 79, 81, 93].\nd) Result (ascending): [1, 2, 3, 3, 4, 4, 5, 5, 7, 8, 9, 9].\n（AI-derived answer, verify against the slides.）" }
    },
    "essay-mq-16": {
      en: { reference: "115 has two children (13 and 200), which is the \"delete a node with two children\" case:\n· Using the in-order successor (the smallest node in the right subtree): the right subtree contains only 200 with no left child, so the successor is 200 → 200 replaces 115.\n· If the in-order predecessor convention is used: the maximum in the left subtree is 32 (13→20→32) → 32 replaces 115.\nConclusion: under the usual in-order successor approach, 200 replaces 115.\n（AI-derived answer, verify against the slides.）" }
    },
    "essay-mq-18": {
      en: { reference: "selectionSort(a[0..n-1]):\n  for i = 0 to n-2:\n      min = i\n      for j = i+1 to n-1:\n          if a[j] < a[min] then min = j\n      swap(a[i], a[min])        // move this round's minimum into position i\n\nComplexity: the number of comparisons is fixed at n(n−1)/2, so time is O(n²); space is O(1) (in-place); generally not stable." }
    },
    "essay-mq-19": {
      en: { reference: "insertionSort(a[0..n-1]):\n  for i = 1 to n-1:\n      key = a[i]\n      j = i - 1\n      while j >= 0 and a[j] > key:\n          a[j+1] = a[j]          // shift the larger element right\n          j = j - 1\n      a[j+1] = key              // insert into the correct position\n\nComplexity: worst / average O(n²), best (already sorted) O(n); space O(1), in-place and stable." }
    }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
