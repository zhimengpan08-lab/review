(function () {
  "use strict";

  const pack = {
    "recursion-01": {
      en: {
        stem: "What are the two most essential conditions for a valid recursive method?",
        options: {
          a: "At least two base cases, plus a loop",
          b: "A base case, and each call must shrink the problem and move toward the base case",
          c: "It must return int and create a new array",
          d: "It must be static and must call another object"
        },
        explanation: "Recursion needs a base case that can terminate directly, and each recursive call must make the problem smaller. Missing either one can lead to infinite recursion."
      }
    },
    "recursion-02": {
      en: {
        stem: "In recursive binary search, which of the following is a base case?",
        options: {
          a: "key < middle, so search the first half",
          b: "key > middle, so search the second half",
          c: "key == middle, so the search succeeds and ends",
          d: "Compute the index of the middle element"
        },
        explanation: "A successful match ends the search immediately; the other base case is when the search range is exhausted. Being smaller or larger than the middle still requires a recursive call to narrow the range."
      }
    },
    "object-references-01": {
      en: {
        stem: "Which statement about Java constructors is correct?",
        options: {
          a: "It must declare a void return type",
          b: "Its name matches the class name and it has no return type",
          c: "It must have at least one parameter",
          d: "It is inherited just like an ordinary method"
        },
        explanation: "A constructor has the same name as its class and declares no return type at all; a no-argument constructor is also legal and common."
      }
    },
    "object-references-02": {
      en: {
        stem: "After executing String s = \"Java\"; s = \"HTML\";, what happens?",
        options: {
          a: "The characters of the original Java object are modified",
          b: "s now refers to a new HTML object, and the original object may no longer be referenced",
          c: "A compile error occurs because a String variable cannot be reassigned",
          d: "s holds the full contents of both objects at the same time"
        },
        explanation: "String is immutable. The second assignment changes where the reference points rather than modifying the contents of the old string object."
      }
    },
    "generics-01": {
      en: {
        stem: "Which declaration follows the generic rules from this lecture's slides?",
        options: {
          a: "ArrayList<int> list = new ArrayList<>();",
          b: "ArrayList<Integer> list = new ArrayList<>();",
          c: "ArrayList<double> list = new ArrayList<>();",
          d: "GenericStack<?> gs = new GenericStack<?>();"
        },
        explanation: "Type arguments must be reference types, so Integer is used; the primitive types int and double are invalid, and a wildcard cannot be used in this kind of instantiation."
      }
    },
    "generics-02": {
      en: {
        stem: "If BullDog extends Dog extends Mammal extends Animal, which type cannot be passed to a List<? super Dog> parameter?",
        options: {
          a: "List<Animal>",
          b: "List<Mammal>",
          c: "List<Dog>",
          d: "List<BullDog>"
        },
        explanation: "? super Dog accepts Dog itself and its supertypes. BullDog is a subtype of Dog, which is the opposite direction from what a lower-bounded wildcard allows."
      }
    },
    "adt-01": {
      en: {
        stem: "Which statement about ADTs is the most accurate?",
        options: {
          a: "The internal array or linked list must be made public",
          b: "It is completely synonymous with data structure",
          c: "It is an abstraction of objects/values and operations, and implementation details can be hidden",
          d: "It can only describe Stack and Queue"
        },
        explanation: "An ADT specifies the data and the behavior, while a concrete data structure provides the implementation. An interface can separate how something is used from how it works internally."
      }
    },
    "adt-02": {
      en: {
        stem: "When Comparable.compareTo or Comparator.compare returns a negative number, what does it usually mean?",
        options: {
          a: "The former (first argument) is less than the latter (second argument)",
          b: "The two objects are definitely equals",
          c: "The comparison failed and an exception is thrown",
          d: "The first object has a smaller hash value"
        },
        explanation: "A negative number, zero, or a positive number means less than, equal to, or greater than respectively; it expresses ordering and says nothing directly about equals or hashCode."
      }
    },
    "stack-queue-01": {
      en: {
        stem: "Starting from an empty stack, perform push(4), push(9), pop(), push(6), top(), pop() in order. What does top() return, and what is the final stack content?",
        options: {
          a: "9, (4,6)",
          b: "6, (4)",
          c: "4, ()",
          d: "6, (4,6)"
        },
        explanation: "The first pop removes 9; after push(6), top returns 6 without removing it; the final pop removes 6, leaving only 4."
      }
    },
    "stack-queue-02": {
      en: {
        stem: "An array-based stack starts with t = −1. After four consecutive pushes, what are size() and t?",
        options: {
          a: "3 and 4",
          b: "4 and 4",
          c: "5 and 3",
          d: "4 and 3"
        },
        explanation: "After four pushes, t goes from −1 up to 3; size() returns t+1, which is 4."
      }
    },
    "set-map-01": {
      en: {
        stem: "According to the slides, what are HashSet's default initial capacity, load factor, and first resize threshold?",
        options: {
          a: "16, 0.75, 12",
          b: "16, 0.75, 16",
          c: "12, 0.75, 16",
          d: "16, 1.0, 12"
        },
        explanation: "Threshold = capacity × load factor = 16 × 0.75 = 12."
      }
    },
    "set-map-02": {
      en: {
        stem: "Which statement about the relationship between equals and hashCode is correct?",
        options: {
          a: "If the hashCode values are equal, the objects must be equals",
          b: "If equals is true, the hashCode values must be equal",
          c: "If equals is false, the hashCode values must be different",
          d: "There is no contract between the two"
        },
        explanation: "Equal objects must have the same hash code; unequal objects can still collide, so the converse does not hold."
      }
    },
    "list-implementations-01": {
      en: {
        stem: "What is the worst-case time complexity of inserting an element at index 0 in MyArrayList?",
        options: {
          a: "O(1)",
          b: "O(log n)",
          c: "O(n)",
          d: "O(n log n)"
        },
        explanation: "Inserting at the front requires shifting all existing elements back, and the number of moves grows linearly with n."
      }
    },
    "list-implementations-02": {
      en: {
        stem: "Which statement about the claimed O(1) insertion/deletion in a linked list is the most rigorous?",
        options: {
          a: "Any insertion by index is always O(1)",
          b: "Once you have located the node to modify, changing the links can be O(1)",
          c: "Finding the node at a given index is also O(1)",
          d: "A linked list needs neither a head nor a tail"
        },
        explanation: "Changing links costs constant time, but walking from the head to the target node may still take O(n)."
      }
    },
    "heap-priority-queues-01": {
      en: {
        stem: "In a 0-based array heap, what are the indices of the left child, right child, and parent of index 5?",
        options: {
          a: "10, 11, 2",
          b: "10, 11, 3",
          c: "11, 12, 3",
          d: "11, 12, 2"
        },
        explanation: "left = 2i+1 = 11, right = 2i+2 = 12, parent = (i−1)/2 = 2 (integer division)."
      }
    },
    "heap-priority-queues-02": {
      en: {
        stem: "When removing the minimum root from a min-heap, what is the correct overall procedure?",
        options: {
          a: "Move the left child into the root, then up-heap",
          b: "Move the last element into the root, remove the last slot, then down-heap",
          c: "Set the root to null and do nothing else",
          d: "Re-run a full insertion sort"
        },
        explanation: "Putting the last element at the root preserves the complete-binary-tree shape; then swap downward with the appropriate child to restore heap order."
      }
    },
    "hashing-01": {
      en: {
        stem: "With table length N = 13 and h(k) = k%13 using linear probing, after inserting 15, 28, 41, 54 in order, at which index does 54 end up?",
        options: {
          a: "2",
          b: "4",
          c: "5",
          d: "6"
        },
        explanation: "15→2; 28 collides→3; 41 collides→4; 54 probes 3, 4, 5 starting from 2, so it lands at 5."
      }
    },
    "hashing-02": {
      en: {
        stem: "When deleting from a linear-probing table, why is marked/deleted normally used instead of resetting the slot to empty?",
        options: {
          a: "To make hashCode positive",
          b: "To preserve the probe path for later lookups",
          c: "To make the table sort itself automatically",
          d: "To make the load factor 0"
        },
        explanation: "Setting the slot straight to empty can make a later lookup stop early and fail to find an element further along the same probe chain."
      }
    },
    "algorithm-analysis-01": {
      en: {
        stem: "An algorithm executes f(n) = 5n² + 100n + 7 statements. What is its Big-O complexity?",
        options: {
          a: "O(n)",
          b: "O(n²)",
          c: "O(n³)",
          d: "O(n log n)"
        },
        explanation: "Ignoring constant factors and lower-order terms, the highest-order term 5n² drives the growth rate, so it is O(n²)."
      }
    },
    "algorithm-analysis-02": {
      en: {
        stem: "The outer loop i runs from 1 to n, the inner loop j runs from 1 to i, and the loop body is O(1). What is the total complexity?",
        options: {
          a: "O(n)",
          b: "O(n log n)",
          c: "O(n²)",
          d: "O(n³)"
        },
        explanation: "The total number of iterations is 1+2+…+n = n(n+1)/2, which becomes O(n²) after dropping constants and lower-order terms."
      }
    },
    "sorting-01": {
      en: {
        stem: "After one ascending pass of bubble sort on {5,1,4,2,8}, what is the array?",
        options: {
          a: "{1,2,4,5,8}",
          b: "{1,4,2,5,8}",
          c: "{1,4,5,2,8}",
          d: "{1,5,4,2,8}"
        },
        explanation: "Swap 5/1, then 5/4, then 5/2; finally 5/8 is not swapped, giving {1,4,2,5,8}."
      }
    },
    "sorting-02": {
      en: {
        stem: "What is the worst-case time complexity of quick sort as given in the slides?",
        options: {
          a: "O(n)",
          b: "O(n log n)",
          c: "O(n²)",
          d: "O(2ⁿ)"
        },
        explanation: "When pivot partitioning stays extremely unbalanced, the number of comparisons forms an arithmetic sum, giving O(n²) in the worst case; O(n log n) is only the average case."
      }
    },
    "bst-avl-01": {
      en: {
        stem: "Insert 50, 30, 70, 20, 40, 60, 80 in order into an empty BST. What is the inorder traversal result?",
        options: {
          a: "50 30 20 40 70 60 80",
          b: "20 30 40 50 60 70 80",
          c: "20 40 30 60 80 70 50",
          d: "50 30 70 20 40 60 80"
        },
        explanation: "Inorder visits left–root–right, so traversing a valid BST yields an increasing sequence."
      }
    },
    "bst-avl-02": {
      en: {
        stem: "Using bf = height(right) − height(left) as defined on slide p.46, if the left subtree has height 3 and the right subtree has height 1, what is the result?",
        options: {
          a: "+2, right-heavy",
          b: "−2, left-heavy",
          c: "+2, left-heavy",
          d: "−2, right-heavy"
        },
        explanation: "bf = 1−3 = −2; under the convention on that slide, a negative value means left-heavy. Other slides define it the opposite way, so always confirm which convention is in use."
      }
    },
    "red-black-trees-01": {
      en: {
        stem: "Which of the following violates a red-black tree property?",
        options: {
          a: "The root is black",
          b: "Both children of a red node are black",
          c: "NULL leaf nodes are considered black",
          d: "Different root-to-leaf paths may have different numbers of black nodes"
        },
        explanation: "Every path from a given node down to its descendant leaves must contain the same number of black nodes; this is the black-height constraint."
      }
    },
    "red-black-trees-02": {
      en: {
        stem: "After inserting a red node x, two red nodes appear in a row and the uncle u is red. According to Case 1 in the slides, what should be done?",
        options: {
          a: "Color p and u black, and g red",
          b: "Color only x black",
          c: "Delete x directly",
          d: "Rotate only the root without changing any colors"
        },
        explanation: "When the uncle is red, perform recoloring: the parent and uncle become black and the grandparent becomes red; if necessary, continue fixing upward."
      }
    },
    "mock-stack-lifo": {
      en: {
        stem: "Which of the following is the operating principle of a Stack?",
        options: {
          a: "FIFO: first in, first out",
          b: "LIFO: last in, first out",
          c: "Output sorted by key",
          d: "Remove elements at random"
        },
        explanation: "A stack operates only at the top, so the most recently pushed element is popped first."
      }
    },
    "mock-queue-front": {
      en: {
        stem: "At which end can a deletion happen in an ordinary queue?",
        options: {
          a: "rear",
          b: "front",
          c: "Anywhere in the middle",
          d: "Both ends at the same time"
        },
        explanation: "A queue enqueues at the rear and dequeues at the front, which keeps FIFO order."
      }
    },
    "mock-hashset-capacity": {
      en: {
        stem: "What is the default initial capacity of new HashSet<>() in Java?",
        options: {
          a: "8",
          b: "10",
          c: "16",
          d: "32"
        },
        explanation: "HashSet has a default initial capacity of 16 and a default load factor of 0.75."
      }
    },
    "mock-map-get": {
      en: {
        stem: "Which method should you use to retrieve the value associated with a key from a Map?",
        options: {
          a: "get(key)",
          b: "add(key)",
          c: "push(key)",
          d: "indexOf(key)"
        },
        explanation: "A Map reads values with get(key) and writes them with put(key, value)."
      }
    },
    "mock-heap-properties": {
      en: {
        stem: "Which two properties must a binary heap satisfy at the same time?",
        options: {
          a: "BST ordering + full binary tree",
          b: "heap-order + complete binary tree",
          c: "Red-black balance + linked-list structure",
          d: "Uniform hashing + open addressing"
        },
        explanation: "A heap must satisfy both the parent-child key relationship (heap order) and the shape of a complete binary tree."
      }
    },
    "mock-hash-parts": {
      en: {
        stem: "A hash function usually consists of which two parts?",
        options: {
          a: "Sorting and searching",
          b: "Hash code and compression",
          c: "Resizing and rehashing",
          d: "Probing and chaining"
        },
        explanation: "A hash code is first generated from the key, then compressed into the range of table indices."
      }
    },
    "mock-avl-bf-range": {
      en: {
        stem: "What is the valid range of the balance factor for any node in an AVL tree?",
        options: {
          a: "−2 to +2",
          b: "−1 to +1",
          c: "0 to +1",
          d: "Any integer"
        },
        explanation: "AVL requires the height difference between the left and right subtrees to be only −1, 0, or +1."
      }
    },
    "mock-complexity-linear": {
      en: {
        stem: "What is the time complexity of f(n) = 8n + 100?",
        options: {
          a: "O(1)",
          b: "O(log n)",
          c: "O(n)",
          d: "O(n²)"
        },
        explanation: "Dropping the constant coefficient and lower-order terms leaves the highest-order term n."
      }
    },
    "mock-complexity-nested": {
      en: {
        stem: "In a nested structure where both loops run from 1 to list.length, what is the time complexity?",
        options: {
          a: "O(n)",
          b: "O(n log n)",
          c: "O(n²)",
          d: "O(2n)"
        },
        explanation: "The outer loop runs n times and the inner loop runs n times, so the total number of operations is n × n."
      }
    },
    "mock-heap-child-index": {
      en: {
        stem: "In a 0-based array binary heap, what are the indices of the left child, right child, and parent of the node at index 14?",
        options: {
          a: "15, 16, 7",
          b: "29, 30, 6",
          c: "28, 29, 7",
          d: "30, 31, 6"
        },
        explanation: "0-based: left child = 2i+1 = 29, right child = 2i+2 = 30, parent = (i−1)/2 = 6."
      }
    }
  };

  const data = StudyHub.courseData.cps2232;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
