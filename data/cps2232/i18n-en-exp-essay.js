(function () {
  "use strict";

  // English explanations for the essay questions whose stems are already English.
  const pack = {
    "essay-01": { en: { explanation: "`NumberMultiply` has exactly one abstract method, so a lambda can implement it directly with inferred parameter types: `(a, b) -> a * b`, giving `mult(2, 3) = 6.0`." } },
    "essay-02": { en: { explanation: "The division (modulo) method maps any key into [0, size−1] by returning `key % size`, so with size = 20 the hash code function is `key % 20`." } },
    "essay-03": { en: { explanation: "Apply `key % 20` directly to each key: 42 % 20 = 2 and 39 % 20 = 19, while 1, 4 and 2 stay at their own indices." } },
    "essay-04": { en: { explanation: "Separate chaining stores colliding entries in a linked list attached to the same bucket, so (42,7) and (2,21) share index 2 while the other indices hold one entry or stay empty." } },
    "essay-05": { en: { explanation: "is-a is inheritance (generalization), where a subclass is a kind of its superclass (Dog is-a Animal); isPartOf is a whole–part relationship (composition or aggregation), where one object contains another (Engine isPartOf Car)." } },
    "essay-06": { en: { explanation: "A stack is LIFO, so the last value pushed, 3, is the first one popped; later pops would return 2 then 1." } },
    "essay-07": { en: { explanation: "The parameterized `GenericStack<T>` gives compile-time type checking and needs no casts, while the raw `GenericStack` skips generic checking, may emit unchecked warnings, and can cause a runtime ClassCastException." } },
    "essay-08": { en: { explanation: "Encode h=104, e=101, l=108, l=108, o=111 and weight the leftmost character by the highest power of 31: 104·31⁴ + 101·31³ + 108·31² + 108·31 + 111 = 99,162,322." } },
    "essay-09": { en: { explanation: "A queue dequeues in FIFO order, but a priority queue dequeues by priority (highest or lowest first), so insertion order does not determine the output order; it is usually implemented with a heap in O(log n) per operation." } },
    "essay-10": { en: { explanation: "A heap is a complete binary tree satisfying the heap-order property (every parent is ≤ its children in a min-heap or ≥ them in a max-heap), which also lets it be stored level by level in an array." } },
    "essay-11": { en: { explanation: "`keySet()` returns a Set view of all keys, so the result is [1, 2, 3, 4] regardless of the associated values." } },
    "essay-12": { en: { explanation: "A Map is not a Collection, so get a view and iterate it: `map.entrySet().iterator()` for key–value pairs, or `map.keySet().iterator()` when only keys are needed." } },
    "essay-13": { en: { explanation: "`hasNext()` reports whether an unvisited element remains, and `next()` returns that element while advancing the cursor one position." } },
    "essay-14": { en: { explanation: "The resize threshold equals capacity × load factor, i.e. 28 × 0.75 = 21, so the table resizes when the element count reaches 21." } },
    "essay-15": { en: { explanation: "AVL balance factor = height(left subtree) − height(right subtree), which must stay in {−1, 0, +1}; state your sign convention because some texts use the opposite one." } },
    "essay-16": { en: { explanation: "Since 2⁴ = 16, 2⁵ = 32 and 2⁸ = 256, log₂N gives T(16) = 4, T(32) = 5 and T(256) = 8." } },
    "essay-17": { en: { explanation: "With root = 1 the children of i are 2i and 2i+1 and the parent is ⌊i/2⌋, giving left = 28, right = 29, parent = 7; with root = 0 they are 2i+1, 2i+2 and ⌊(i−1)/2⌋, giving 29, 30, 6." } },
    "essay-18": { en: { explanation: "A hash function first computes a hash code (an integer derived from the key), then a compression function maps that code into the range [0, N−1], e.g. by taking it modulo N." } },
    "essay-19": { en: { explanation: "Linear probing places each key at `key mod 11` and, on a collision, scans forward with (h+1) mod 11; that is why 45 lands at index 2 after colliding with 34 and 40 lands at index 8 after colliding with 29." } },
    "essay-20": { en: { explanation: "Compute h1 = 89 mod 11 = 1 and the step h2 = 7 − (89 mod 7) = 2, then probe (1 + i·2) mod 11 to obtain the sequence 1 → 3 → 5 → …" } },
    "essay-21": { en: { explanation: "Merge sort splits the array in half recursively and merges the two sorted halves on the way back up, giving O(n log n) time and O(n) extra space." } },
    "essay-22": { en: { explanation: "Quick sort partitions around a pivot so smaller elements go left and larger go right, then recurses; it averages O(n log n) but degrades to O(n²) when the pivot is always an extreme value." } },
    "essay-partd-06": { en: { explanation: "In UML, is-a (generalization) is a solid line with a hollow triangle pointing to the superclass, while isPartOf uses a diamond on the whole side — hollow for aggregation and filled for composition." } },
    "essay-partd-12": { en: { explanation: "A reference variable stores the address (reference) of an object on the heap rather than the object's data itself; it can be set to null and multiple references may point to the same object." } },
    "essay-mq-01": { en: { explanation: "Insert 1..7 in order as red nodes; when a red–red violation appears, recolor if the uncle is red, otherwise rotate (e.g. a left rotation on RR cases), keeping every simple path at the same black height." } },
    "essay-mq-02": { en: { explanation: "Node 78 has BF = +2 (left heavy) and its left child 50 has BF = −1 (right heavy), so this is an LR case: left-rotate 50 then right-rotate 78, making 62 the new root. （AI-derived answer, verify against the slides.）" } },
    "essay-mq-03": { en: { explanation: "Deleting the red leaf 50 changes nothing, but deleting the black leaf 40 creates a double black; with a black sibling 20 whose children are both black, recolor 20 red and push the double black up to the root 30, which is recolored black. （AI-derived answer, verify against the slides.）" } },
    "essay-mq-04": { en: { explanation: "Deleting the red leaf 29 is harmless; deleting the black leaf 28 creates a double black, so recolor the black sibling 15 red and move the double black up to the red parent 25, which is then recolored black to fix it. （AI-derived answer, verify against the slides.）" } },
    "essay-mq-05": { en: { explanation: "LEFT-ROTATE(T, x) promotes the right child y into x's place, makes x y's left child, and reattaches y's former left subtree β to x's right, preserving the inorder order α < x < β < y < γ." } },
    "essay-mq-06": { en: { explanation: "RIGHT-ROTATE(T, y) is the mirror image of the left rotation: the left child x moves up into y's place, y becomes x's right child, and x's former right subtree β is reattached to y's left." } },
    "essay-mq-07": { en: { explanation: "For every node n, all keys in its left subtree are less than key(n) and all keys in its right subtree are greater than or equal to key(n), and both subtrees are BSTs, so an inorder traversal yields sorted order." } },
    "essay-mq-08": { en: { explanation: "A deleted node is replaced by its in-order successor (the smallest node in its right subtree) or its in-order predecessor, or directly by its only child when it has one, which preserves the BST ordering." } },
    "essay-mq-11": { en: { explanation: "An AVL balance factor = height(left) − height(right) must lie in {−1, 0, +1}; any node outside that range requires a rotation to rebalance." } },
    "essay-mq-12": { en: { explanation: "Big-O drops constant factors and lower-order terms, so 8n + 100 reduces to O(n)." } },
    "essay-mq-17": { en: { explanation: "Both loops run about n−1 times, so the total work is roughly (n−1)², i.e. O(n²)." } },
    "essay-mq-15": { en: { explanation: "Partition each sublist around its first element as pivot (smaller left, larger right) and recurse; the final sorted results are a/b) [−1, 0, 2, 3, 5], c) [13, 14, 22, 38, 45, 48, 58, 69, 72, 79, 81, 93], d) [1, 2, 3, 3, 4, 4, 5, 5, 7, 8, 9, 9]. （AI-derived answer, verify against the slides.）" } },
    "essay-mq-16": { en: { explanation: "Node 115 has two children, so replace it with its in-order successor — the minimum of its right subtree, which is 200 since 200 has no left child — whereas the in-order-predecessor convention would use 32. （AI-derived answer, verify against the slides.）" } },
    "essay-mq-18": { en: { explanation: "Selection sort finds the minimum in the unsorted suffix and swaps it into position i each pass, using n(n−1)/2 comparisons for O(n²) time and O(1) space; it is generally unstable." } },
    "essay-mq-19": { en: { explanation: "Insertion sort takes each element as `key`, shifts larger sorted elements right, and inserts the key into its correct position, giving O(n²) worst/average time, O(n) best (already sorted) time, and O(1) space as a stable in-place sort." } }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
