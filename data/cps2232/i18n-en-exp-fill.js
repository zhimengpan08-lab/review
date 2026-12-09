(function () {
  "use strict";

  // English explanations for the fill-in questions whose stems are already English.
  const pack = {
    "fill-01": {
      en: {
        explanation: "Interface methods are implicitly public and abstract, so they carry only a signature and no body; each implementing class supplies the actual behavior."
      }
    },
    "fill-02": {
      en: {
        explanation: "The resize threshold is capacity × load factor, so the element count reaching that threshold is what triggers doubling the array."
      }
    },
    "fill-03": {
      en: {
        explanation: "The `new` operator allocates space for the object on the heap, runs the constructor to initialize it, and evaluates to a reference to that new object."
      }
    },
    "fill-04": {
      en: {
        explanation: "`arithmeticProgress` is the reference variable and its declared type is `Progression`; the variable stores the address of the object, not the object itself."
      }
    },
    "fill-05": {
      en: {
        explanation: "A stack inserts and removes only at the top, so the last element pushed is the first one popped (LIFO)."
      }
    },
    "fill-06": {
      en: {
        explanation: "Objects are created at runtime as needed on the heap, so this is dynamic memory allocation managed by the garbage collector."
      }
    },
    "fill-07": {
      en: {
        explanation: "`new int[10]` allocates 10 × 4 = 40 bytes at runtime, showing that heap memory is requested on demand rather than fixed at compile time."
      }
    },
    "fill-08": {
      en: {
        explanation: "`<? extends T>` sets an upper bound (read-only, accepts T and its subtypes) and `<? super T>` sets a lower bound (write-oriented, accepts T and its supertypes), following the PECS rule."
      }
    },
    "fill-09": {
      en: {
        explanation: "Generics let you write reusable code with type parameters and get compile-time type checking, avoiding explicit casts and runtime type errors."
      }
    },
    "fill-10": {
      en: {
        explanation: "`add(2, 10)` inserts 10 at index 2 and shifts 37 and everything after it one position right, giving [23, 12, 10, 37]."
      }
    },
    "fill-11": {
      en: {
        explanation: "A filled (solid) diamond denotes composition, a strong whole–part relationship in which the part's lifetime is bound to the whole."
      }
    },
    "fill-12": {
      en: {
        explanation: "It means composition: the part belongs exclusively to the whole and normally cannot exist independently, so destroying the whole destroys the part."
      }
    },
    "fill-13": {
      en: {
        explanation: "A hollow (empty) diamond denotes aggregation, a weaker whole–part relationship where the parts can exist independently of the whole."
      }
    },
    "fill-14": {
      en: {
        explanation: "It means aggregation: the whole contains the parts, but the parts can outlive it, for example teachers still exist after a department is dissolved."
      }
    },
    "fill-15": {
      en: {
        explanation: "A queue enqueues at the rear and dequeues at the front, so the first element inserted is the first one removed (FIFO)."
      }
    },
    "fill-16": {
      en: {
        explanation: "Deletion happens only at the front while insertion happens at the rear, which preserves FIFO order."
      }
    },
    "fill-17": {
      en: {
        explanation: "In a set no two elements e1 and e2 satisfy e1.equals(e2); uniqueness is enforced through `equals` (together with `hashCode` in hash-based sets)."
      }
    },
    "fill-18": {
      en: {
        explanation: "16 is the initial capacity (the starting size of the bucket array) and 0.75f is the load factor."
      }
    },
    "fill-19": {
      en: {
        explanation: "A map stores entries with put(key, value) and retrieves the associated value with get(key)."
      }
    },
    "fill-20": {
      en: {
        explanation: "After deleting an element, the following elements shift one position toward the head (front) to fill the gap, which costs O(n) in an array-based list."
      }
    },
    "fill-21": {
      en: {
        explanation: "A heap must satisfy both the heap-order property (the parent–child key relation) and the structural property of being a complete binary tree."
      }
    },
    "fill-22": {
      en: {
        explanation: "The complete-binary-tree (structural) property fixes the shape, which lets the heap be stored compactly in an array."
      }
    },
    "fill-23": {
      en: {
        explanation: "The slides list division (k mod N), mid-square, extraction, and folding (including shift and boundary folding) as ways to build a hash function."
      }
    },
    "fill-mq-01": {
      en: {
        explanation: "O(n log n) is called linearithmic time; it typically arises from divide-and-conquer algorithms that do O(n) work per level over log n levels. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-02": {
      en: {
        explanation: "When every pivot is the smallest or largest element, the partition is extremely unbalanced and quicksort degrades to n levels of O(n) work, i.e. O(n²). （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-03": {
      en: {
        explanation: "Each extra input unit doubles the work, so the recursion tree grows exponentially; naive recursive Fibonacci is the classic example. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-04": {
      en: {
        explanation: "New nodes are inserted red, and any red–red violation is then fixed with recoloring and rotations, which keeps the black height balanced. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-05": {
      en: {
        explanation: "A circular array uses modular arithmetic to count elements correctly even when rear has wrapped past front; N is the array capacity. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-06": {
      en: {
        explanation: "Three valid elements (4, 11, −1) are visible in the queue, and (rear − front + N) % N also yields 3. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-07": {
      en: {
        explanation: "For every node, all keys in the left subtree are smaller and all keys in the right subtree are greater than or equal to the node's key, so each comparison can discard half the tree. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-08": {
      en: {
        explanation: "Replacing the deleted node with its in-order successor (the smallest node in its right subtree), or with its only child if it has one, preserves the inorder sequence and the BST property. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-09": {
      en: {
        explanation: "After removing the root, the last node is moved to the root and sifted down, which keeps the complete-binary-tree shape and restores heap order. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-10": {
      en: {
        explanation: "AVL trees measure balance as the height difference BF(node) = height(left) − height(right), and a rotation is triggered once its absolute value exceeds 1. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-11": {
      en: {
        explanation: "Every node must keep a subtree height difference of at most 1, so the balance factor is one of −1, 0, or +1. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-12": {
      en: {
        explanation: "Since 2⁴ = 16, 2⁵ = 32, and 2⁸ = 256, log₂n evaluates to 4, 5, and 8 respectively. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-13": {
      en: {
        explanation: "Big-O drops constant coefficients and lower-order terms, so 8n + 100 is simply O(n). （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-14": {
      en: {
        explanation: "Each of the two loops runs about n−1 times, giving roughly n² operations; the repeated loop variable `i` is a typo in the original question and does not change the complexity. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-15": {
      en: {
        explanation: "With the root at index 1, the children of index i are 2i and 2i+1 and the parent is ⌊i/2⌋, so for i = 14: left = 28, right = 29, parent = 7. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-16": {
      en: {
        explanation: "With the root at index 0, the children of index i are 2i+1 and 2i+2 and the parent is ⌊(i−1)/2⌋, so for i = 14: left = 29, right = 30, parent = 6. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-17": {
      en: {
        explanation: "A hash function first turns the key into an integer hash code, then a compression function maps that code into the bucket range [0, N−1]. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-18": {
      en: {
        explanation: "Using the arithmetic-series formula n(n+1)/2 with n = 9000 gives 9000 × 9001 / 2 = 40,504,500. （AI-derived answer, verify against the slides.）"
      }
    },
    "fill-mq-19": {
      en: {
        explanation: "The longest path from 100 (100→67→87) is 2 edges; node 60 has left height 1 and right height 2, so BF = 1 − 2 = −1, meaning it is right heavy but still within the AVL limit. （AI-derived answer, verify against the slides.）"
      }
    }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
