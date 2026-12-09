(function () {
  "use strict";

  const pack = {
    // ===== instructor-bank.js =====
    "bank-tf-01": { en: { explanation: "True: this is the black-height property of red-black trees, so every simple path from a node down to a descendant leaf passes through the same number of black nodes." } },
    "bank-tf-02": { en: { explanation: "False: a red node may only have black children, so two adjacent red nodes would violate the red-red rule and must be fixed." } },
    "bank-tf-03": { en: { explanation: "True: the left child is smaller than its parent while the right child is greater than or equal to it, so duplicates are placed on the right side." } },
    "bank-tf-04": { en: { explanation: "True: a functional interface has exactly one abstract method, which a lambda expression can implement directly." } },
    "bank-tf-05": { en: { explanation: "False: on a sorted list binary search runs in O(log n), which beats the O(n) worst case of linear search." } },
    "bank-tf-06": { en: { explanation: "False: linear search may need up to N comparisons even for the last index, whereas binary search needs only O(log n), so binary search is faster." } },
    "bank-tf-07": { en: { explanation: "False: HashMap makes no guarantee about iteration order; its entries are not ordered." } },
    "bank-tf-08": { en: { explanation: "True: LinkedHashMap keeps a linked list of entries and, by default, iterates in insertion order." } },
    "bank-tf-09": { en: { explanation: "False: LinkedHashSet uses a linked list precisely to preserve insertion order." } },
    "bank-tf-10": { en: { explanation: "True: TreeMap orders keys by their natural ordering (or a Comparator) and iterates in ascending order." } },
    "bank-mc-01": { en: { explanation: "Option C is wrong: two consecutive RED nodes is a red-red violation that must be repaired, not evidence that the tree is balanced. Inserting red nodes by default and keeping the root black are both correct." } },
    "bank-mc-02": { en: { explanation: "TreeMap keeps its keys sorted (natural order or a Comparator); LinkedHashMap only preserves insertion order, and HashMap/HashSet are unordered." } },
    "bank-mc-03": { en: { explanation: "16 is the initial capacity and 0.75f is the load factor, the threshold that triggers resizing." } },
    "bank-mc-04": { en: { explanation: "HashMap allows duplicate values for different keys; HashSet, LinkedHashSet and Set reject duplicate elements." } },
    "bank-mc-05": { en: { explanation: "LinkedList is a positional list, not a sorted set; SortedSet and TreeSet both maintain sorted order." } },
    "bank-mc-06": { en: { explanation: "Object[] cannot hold a primitive array such as int[], so the claim that it accepts all types including primitives is wrong; the other three statements are true of Object[]." } },
    "bank-mc-07": { en: { explanation: "A type parameter such as T cannot appear in an instantiation expression `new GenericStack<T>()`; you may supply a concrete type or rely on the diamond operator." } },
    "bank-mc-08": { en: { explanation: "For a min-heap every non-root node satisfies key(v) ≥ key(parent(v)); a max-heap reverses the inequality." } },
    "bank-mc-09": { en: { explanation: "The BST property requires left child < parent ≤ right child when duplicates are allowed, which is option C." } },
    "bank-mc-10": { en: { explanation: "Mid-square, extraction and division are standard hashing techniques; mean square is not one of them." } },
    "bank-mc-11": { en: { explanation: "Pairing the digits gives 16 + 42 + 81 + 15 + 09 = 163, and 163 mod 11 = 9." } },
    "bank-mc-12": { en: { explanation: "Splitting into 123, 456, 789 and reversing alternate groups gives 123 + 654 + 789 = 1566, and 1566 mod 11 = 4." } },
    "bank-mc-13": { en: { explanation: "Shifting right by 4 is integer division by 16, so 67 >> 4 = 4." } },
    "bank-mc-14": { en: { explanation: "Shifting right by 4 is integer division by 16, so 87 >> 4 = 5." } },
    "bank-mc-15": { en: { explanation: "AVL trees balance by comparing subtree heights (the balance factor) and rotating when a node becomes unbalanced." } },
    "bank-mc-16": { en: { explanation: "Red-black trees use node colors plus rotations to keep the tree approximately balanced." } },

    // ===== instructor-bank-extra.js =====
    "bank-mc-pb-05": { en: { explanation: "The unbounded wildcard `<?>` is effectively `<? extends Object>`; among these options only <E extends Object> imposes no extra constraint beyond the default upper bound. Strictly speaking `<?>` is the unbounded wildcard, so the option set is imprecise.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-pb-07": { en: { explanation: "In figure d, node 13 has a right child but no left child, so a level-order index is empty while later indices are occupied, violating the complete-tree shape property. The other three trees are complete and satisfy the max-heap order.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-pb-16": { en: { explanation: "Option B is wrong because every leaf (NIL) node in a red-black tree must be black, never red; A and C are genuine red-black properties, so None cannot be the answer either.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-06": { en: { explanation: "True: keys in a Map are unique, but different keys may map to the same value, so duplicate values are allowed.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-08": { en: { explanation: "True: the no-argument constructor uses the default capacity and load factor and still keeps entries in insertion order.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-09": { en: { explanation: "False: recursion adds method-call and call-stack overhead, so an equivalent iterative solution is usually faster and uses less memory.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-10": { en: { explanation: "False: insertion places the new element at the end and sifts it up; down-heap bubbling happens after deleting from the heap.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-11": { en: { explanation: "True: deleting the root moves the last node to the root and then sifts it down to restore the heap order.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-12": { en: { explanation: "True: every object keeps a reference to the metadata of its runtime class, which getClass() exposes.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-13": { en: { explanation: "True: an interface can extend several interfaces, while a class can extend only one superclass (it may implement many interfaces).（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-14": { en: { explanation: "True: binary search is O(log n) in the worst case versus O(n) for linear search, so it is faster even when the key is at the last index.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-15": { en: { explanation: "True: with accessOrder set to true, the three-argument constructor orders entries by most-recent access (LRU style).（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-16": { en: { explanation: "True: heap deletion substitutes the last node for the removed node and then sifts up or down to restore the heap property.（AI-derived answer, verify against the slides.）" } },
    "bank-tf-mq-20": { en: { explanation: "False: keySet() returns the set of keys; values() is the method that returns the collection of values.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-01": { en: { explanation: "Case 1 with a red uncle recolors parent and uncle black and the grandparent red, i.e. swap the colors of g with both p and u.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-02": { en: { explanation: "By convention the Queue ADT uses enqueue and dequeue; push and pop belong to the Stack ADT.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-03": { en: { explanation: "By convention the Stack ADT uses push and pop; enqueue and dequeue belong to the Queue ADT.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-04": { en: { explanation: "In the RR case with a black uncle, left-rotate the grandparent g and swap the colors of g and p (Case 3b).（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-05": { en: { explanation: "TreeSet is backed by a red-black tree and keeps elements sorted by natural order or a Comparator; HashSet and HashMap are unordered.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-07": { en: { explanation: "Case 2a is the LR case: the uncle is black, the parent is a left child and x is a right child; left-rotate p to turn it into the LL case.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-08": { en: { explanation: "In the RL case the first rotation is a right rotation on the parent p, after which the situation is handled like RR.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-09": { en: { explanation: "AVL trees use each node's balance factor (right height minus left height) to detect imbalance and decide on rotations; the factor is computed from subtree heights.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-10": { en: { explanation: "In the LL case the grandparent g is right-rotated and the colors of g and p are swapped (Case 3a).（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-11": { en: { explanation: "With 0-based indices the children of i are 2i+1 and 2i+2, so inverting gives parent = floor((i-1)/2).（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-12": { en: { explanation: "When the heap root is deleted, the last node is moved to the root and then sifted down to restore heap order.（AI-derived answer, verify against the slides.）" } },
    "bank-mc-mq-13": { en: { explanation: "With 1-based indices the children of i are 2i and 2i+1, so the parent is floor(i/2).（AI-derived answer, verify against the slides.）" } }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
