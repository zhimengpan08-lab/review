(function () {
  "use strict";

  const option = (id, text) => ({ id, text });
  const T = option("a", "True");
  const F = option("b", "False");
  const A = (text) => option("a", text);
  const B = (text) => option("b", text);
  const C = (text) => option("c", text);
  const D = (text) => option("d", text);

  const extra = [
    {
      id: "bank-tf-01", unitId: "red-black-trees", category: "instructor",
      stem: "In a red black tree, every simple path from a node to a descendant leaf node contains the same number of black nodes.",
      options: [T, F], answer: "a",
      explanation: "这是红黑树的 black-height 性质。",
      source: "Stud_Bank.pdf · p.1 Q1"
    },
    {
      id: "bank-tf-02", unitId: "red-black-trees", category: "instructor",
      stem: "In a red black tree, two adjacent nodes can be red.",
      options: [T, F], answer: "b",
      explanation: "红节点的孩子必须是黑色，不能出现连续两个红节点。",
      source: "Stud_Bank.pdf · p.1 Q2"
    },
    {
      id: "bank-tf-03", unitId: "bst-avl", category: "instructor",
      stem: "The formula ∀parentNode(n) → leftChild(l) < parentNode(n) ≤ rightChild(r) states the order relation of nodes in a binary search tree with duplicate elements.",
      options: [T, F], answer: "a",
      explanation: "左子树更小，右子树大于或等于父节点，因此重复元素放在右侧。",
      source: "Stud_Bank.pdf · p.1 Q3"
    },
    {
      id: "bank-tf-04", unitId: "generics", category: "instructor",
      stem: "Lambda expression can be used to implement a functional interface.",
      options: [T, F], answer: "a",
      explanation: "函数式接口只有一个抽象方法，可以直接用 lambda 实现。",
      source: "Stud_Bank.pdf · p.1 Q4"
    },
    {
      id: "bank-tf-05", unitId: "algorithm-analysis", category: "instructor",
      stem: "If a list is sorted, the best strategy to find a search key is through a linear search.",
      options: [T, F], answer: "b",
      explanation: "有序表应使用二分查找，O(log n) 优于线性查找的 O(n)。",
      source: "Stud_Bank.pdf · p.1 Q5"
    },
    {
      id: "bank-tf-06", unitId: "algorithm-analysis", category: "instructor",
      stem: "A search key that is located in index N-1 in a list is faster to retrieve using a linear search algorithm than binary search.",
      options: [T, F], answer: "b",
      explanation: "线性查找最坏要比较 N 次，二分查找只需 O(log n) 次，因此二分更快。",
      source: "Stud_Bank.pdf · p.1 Q6"
    },
    {
      id: "bank-tf-07", unitId: "set-map", category: "instructor",
      stem: "HashMap is an ordered data structure.",
      options: [T, F], answer: "b",
      explanation: "HashMap 不保证任何遍历顺序。",
      source: "Stud_Bank.pdf · p.1 Q7"
    },
    {
      id: "bank-tf-08", unitId: "set-map", category: "instructor",
      stem: "LinkedHashMap is a data structure whose output follows the order of insertion.",
      options: [T, F], answer: "a",
      explanation: "默认情况下 LinkedHashMap 维护插入顺序。",
      source: "Stud_Bank.pdf · p.1 Q8"
    },
    {
      id: "bank-tf-09", unitId: "set-map", category: "instructor",
      stem: "The output from the LinkedHashSet does not follow the order of insertion.",
      options: [T, F], answer: "b",
      explanation: "LinkedHashSet 正是通过链表维护插入顺序。",
      source: "Stud_Bank.pdf · p.1 Q9"
    },
    {
      id: "bank-tf-10", unitId: "set-map", category: "instructor",
      stem: "TreeMap is an ordered data structure that outputs elements in ascending order.",
      options: [T, F], answer: "a",
      explanation: "TreeMap 按键的自然顺序升序输出。",
      source: "Stud_Bank.pdf · p.1 Q10"
    },
    {
      id: "bank-mc-01", unitId: "red-black-trees", category: "instructor",
      stem: "Which of the following is not correct about red black trees?",
      options: [A("Every inserted node is a red node."), B("The root node is always a black node."), C("If any two consecutive nodes are RED, then there is a violation and the tree is balanced."), D("None")], answer: "c",
      explanation: "连续红节点是违反性质，需要修复；“and the tree is balanced”这一说法错误。",
      source: "Stud_Bank.pdf · p.2"
    },
    {
      id: "bank-mc-02", unitId: "set-map", category: "instructor",
      stem: "One of the following is used to create an ordered data structure.",
      options: [A("HashMap"), B("HashSet"), C("LinkedHashMap"), D("TreeMap")], answer: "d",
      explanation: "TreeMap 按键排序；LinkedHashMap 只保证插入顺序。",
      source: "Stud_Bank.pdf · p.2 More quiz Q1"
    },
    {
      id: "bank-mc-03", unitId: "set-map", category: "instructor",
      stem: "In the constructor statement LinkedHashMap(16, 0.75f), 16 and 0.75f are known as ________ and ________.",
      options: [A("Key and value pair"), B("InitialCapacity and loadfactor"), C("Data and operation"), D("Object and address")], answer: "b",
      explanation: "16 为初始容量，0.75f 为负载因子。",
      source: "Stud_Bank.pdf · p.2 More quiz Q2"
    },
    {
      id: "bank-mc-04", unitId: "set-map", category: "instructor",
      stem: "One of the following data structures accepts duplicate elements.",
      options: [A("HashSet"), B("HashMap"), C("LinkedHashSet"), D("Set")], answer: "b",
      explanation: "Set 家族不允许重复元素；HashMap 的 value 可以重复。",
      source: "Stud_Bank.pdf · p.6 Part B Q1"
    },
    {
      id: "bank-mc-05", unitId: "adt", category: "instructor",
      stem: "One of the following is not a sorted set.",
      options: [A("SortedSet"), B("LinkedList"), C("TreeSet"), D("None")], answer: "b",
      explanation: "LinkedList 不是排序集合，只是有序列表（按位置）。",
      source: "Stud_Bank.pdf · p.6 Part B Q2"
    },
    {
      id: "bank-mc-06", unitId: "generics", category: "instructor",
      stem: "Given `public static void print(Object[] list)`, which statement is odd among the options?",
      options: [A("No target object is specified."), B("Prone to error when lists are not consistent."), C("Accept all types including primitives."), D("Accept only object types.")], answer: "c",
      explanation: "Object[] 无法接收 int[] 等基本类型数组，因此“包含基本类型”不正确。",
      source: "Stud_Bank.pdf · p.7 Q3"
    },
    {
      id: "bank-mc-07", unitId: "generics", category: "instructor",
      stem: "Which of the following program statements about generic constructors is incorrect?",
      options: [A("new GenericStack<T>( )"), B("new GenericStack( )"), C("new GenericStack<String>( )"), D("new GenericStack<Number>( )")], answer: "a",
      explanation: "不能在实例化表达式中使用类型参数 T。",
      source: "Stud_Bank.pdf · p.7 Q4"
    },
    {
      id: "bank-mc-08", unitId: "heap-priority-queues", category: "instructor",
      stem: "Which statement about the relational property of a binary heap is correct?",
      options: [A("∀v ≠ root → key(v) ≅ key(parent(v))"), B("∀v ≠ root → key(v) ≥ key(parent(v))"), C("∀v ≠ root → key(v) < key(parent(v))"), D("∀v ≠ root → key(v) > key(parent(v))")], answer: "b",
      explanation: "最小堆要求每个节点不小于其父节点；最大堆方向相反。",
      source: "Stud_Bank.pdf · p.7 Q6"
    },
    {
      id: "bank-mc-09", unitId: "bst-avl", category: "instructor",
      stem: "Which of the following satisfies the BST property?",
      options: [A("∀parent → lChild > Parent ≤ rChild"), B("∀parent → lChild ≥ Parent ≥ rChild"), C("∀parent → lChild < Parent ≤ rChild"), D("∀parent → lChild ≥ Parent ≤ rChild")], answer: "c",
      explanation: "BST 要求左子树小于父节点，右子树大于或等于父节点（允许重复时）。",
      source: "Stud_Bank.pdf · p.8 Q8"
    },
    {
      id: "bank-mc-10", unitId: "hashing", category: "instructor",
      stem: "One of the following is not a hashing technique.",
      options: [A("Mid square"), B("Mean square"), C("Extraction"), D("Division")], answer: "b",
      explanation: "常见方法为 mid-square、extraction、division；没有 mean square。",
      source: "Stud_Bank.pdf · p.8 Q9"
    },
    {
      id: "bank-mc-11", unitId: "hashing", category: "instructor",
      stem: "For an array size N = 11, the index of key 1642811509 using Shift Folding is ________.",
      options: [A("10"), B("11"), C("3"), D("9")], answer: "d",
      explanation: "两位一组求和：16+42+81+15+09 = 163，163 mod 11 = 9。",
      source: "Stud_Bank.pdf · p.8 Q10"
    },
    {
      id: "bank-mc-12", unitId: "hashing", category: "instructor",
      stem: "For an array size N = 11, the index of key 123456789 using Boundary Folding is ________.",
      options: [A("7"), B("3"), C("6"), D("4")], answer: "d",
      explanation: "三位一组并反转交替组：123 + 654 + 789 = 1566，1566 mod 11 = 4。",
      source: "Stud_Bank.pdf · p.8 Q11"
    },
    {
      id: "bank-mc-13", unitId: "hashing", category: "instructor",
      stem: "The shift expression 67 >> 4 produces ________.",
      options: [A("1"), B("2"), C("4"), D("8")], answer: "c",
      explanation: "右移 4 位相当于整除 16，67 / 16 = 4。",
      source: "Stud_Bank.pdf · p.8 Q12"
    },
    {
      id: "bank-mc-14", unitId: "hashing", category: "instructor",
      stem: "The shift expression 87 >> 4 produces ________.",
      options: [A("5"), B("3"), C("4"), D("8")], answer: "a",
      explanation: "87 / 16 = 5（整数除法）。",
      source: "Stud_Bank.pdf · p.8 Q13"
    },
    {
      id: "bank-mc-15", unitId: "bst-avl", category: "instructor",
      stem: "One of the following uses height for balancing trees.",
      options: [A("Red-black trees"), B("Binary search trees"), C("AVL trees"), D("Priority heap")], answer: "c",
      explanation: "AVL 通过节点高度差（平衡因子）判断并旋转。",
      source: "Stud_Bank.pdf · p.8 Q14"
    },
    {
      id: "bank-mc-16", unitId: "red-black-trees", category: "instructor",
      stem: "One of the following uses colors for balancing trees.",
      options: [A("Binary search tree"), B("AVL"), C("Heaps"), D("Red-black trees")], answer: "d",
      explanation: "红黑树用节点颜色约束近似平衡。",
      source: "Stud_Bank.pdf · p.9 Q15"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
