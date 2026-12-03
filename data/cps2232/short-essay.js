(function () {
  "use strict";

  // Stud_Bank.pdf Part D / More Quizzes 简答与手算原题，建议先在纸上作答再自评。
  const extra = [
    {
      id: "essay-01", unitId: "generics", category: "instructor", type: "short", input: false,
      stem: "Given the functional interface `NumberMultiply { double mult(int a, int b); }`, write a lambda expression that multiplies two numbers, then compute `mult(2, 3)`.",
      reference: "NumberMultiply m = (a, b) -> a * b;\ndouble r = m.mult(2, 3);   // r = 6.0",
      explanation: "函数式接口唯一的抽象方法可由 lambda 直接实现，参数类型可省略。",
      source: "Stud_Bank.pdf · p.10 Part D Q1"
    },
    {
      id: "essay-02", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "Given 20 entries, write a hash code function using the modulo (division) technique.",
      reference: "public int hashCode(int key, int size) {\n    return key % size;   // size = 20\n}",
      explanation: "除余法把任意 key 压缩到 [0, size-1]。",
      source: "Stud_Bank.pdf · p.10 Part D Q2"
    },
    {
      id: "essay-03", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "With N = 20, compute the hash index for entries (1,4), (42,7), (39,3), (4,14), (2,21) using `key % 20`.",
      reference: "(1,4) → 1\n(42,7) → 2\n(39,3) → 19\n(4,14) → 4\n(2,21) → 2",
      explanation: "直接对 key 取模；42 % 20 = 2，39 % 20 = 19。",
      source: "Stud_Bank.pdf · p.10 Part D Q3"
    },
    {
      id: "essay-04", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "Draw the bucket array storing (1,4), (42,7), (39,3), (4,14), (2,21) with N = 20 using separate chaining, and describe each bucket.",
      reference: "下标 1 → (1,4)\n下标 2 → (42,7) → (2,21)\n下标 4 → (4,14)\n下标 19 → (39,3)\n其余下标为空。\n说明：冲突的 entry 挂在同一 bucket 的链表上。",
      explanation: "chaining 把相同下标的元素串成链，冲突不影响其他下标。",
      source: "Stud_Bank.pdf · p.10 Part D Q4"
    },
    {
      id: "essay-05", unitId: "adt", category: "instructor", type: "short", input: false,
      stem: "Explain the difference between the is-a and isPartOf relationships.",
      reference: "is-a 是继承（generalization）：子类是父类的一种，例 Dog is-a Animal；\nisPartOf 是整体—部分（组合/聚合）：部分是整体的一部分，例 Engine isPartOf Car。",
      explanation: "继承表达“是一种”，组合/聚合表达“含有一个”。",
      source: "Stud_Bank.pdf · p.10 Part D Q5"
    },
    {
      id: "essay-06", unitId: "stack-queue", category: "instructor", type: "short", input: false,
      stem: "A stack executes push(1), push(2), push(3), then one pop(). What is the pop output?",
      reference: "输出 3；随后再 pop 依次得到 2、1。",
      explanation: "栈遵循 LIFO，最后压入的 3 最先弹出。",
      source: "Stud_Bank.pdf · p.11 Part D Q7"
    },
    {
      id: "essay-07", unitId: "generics", category: "instructor", type: "short", input: false,
      stem: "What is the difference between `GenericStack<T>` and the raw type `GenericStack`?",
      reference: "GenericStack<T>：编译期类型检查，元素取出时无需强制转换，类型错误在编译时暴露；\nGenericStack（raw type）：为兼容旧代码而存在，缺少泛型检查，取出需显式 cast，可能产生 unchecked 警告和运行期 ClassCastException。",
      explanation: "raw type 不是更灵活，而是更不安全。",
      source: "Stud_Bank.pdf · p.11 Part D Q8"
    },
    {
      id: "essay-08", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "Using the polynomial hash code with a = 31, i starting at 1, compute the hash code of \"hello\".",
      reference: "104·31⁴ + 101·31³ + 108·31² + 108·31 + 111\n= 96,046,184 + 3,008,891 + 103,788 + 3,348 + 111\n= 99,162,322",
      explanation: "h -> 104、e -> 101、l -> 108、l -> 108、o -> 111，最高位乘最大的 31 次幂。",
      source: "Stud_Bank.pdf · p.11 Part D Q9"
    },
    {
      id: "essay-09", unitId: "stack-queue", category: "instructor", type: "short", input: false,
      stem: "Explain the difference between a queue and a priority queue.",
      reference: "普通队列按 FIFO 出队，先入先出；\n优先队列按优先级出队，每次取出优先级最高（或最低）的元素，入队顺序不决定出队顺序。",
      explanation: "优先队列通常用堆实现，操作 O(log n)。",
      source: "Stud_Bank.pdf · p.11 Part D Q10"
    },
    {
      id: "essay-10", unitId: "heap-priority-queues", category: "instructor", type: "short", input: false,
      stem: "How would you best describe a heap?",
      reference: "堆是一棵满足 heap-order 的完全二叉树：最小堆中每个节点不大于其子节点，最大堆中每个节点不小于其子节点；通常用数组按层序存储。",
      explanation: "形状（完全二叉树）+ 顺序（父子键值关系）共同定义堆。",
      source: "Stud_Bank.pdf · p.11 Part D Q11"
    },
    {
      id: "essay-11", unitId: "set-map", category: "instructor", type: "short", input: false,
      stem: "Given a map with entries (1,\"a\"), (2,\"b\"), (3,\"c\"), (4,\"d\"), what does keySet() return?",
      reference: "[1, 2, 3, 4]。",
      explanation: "keySet() 返回所有 key 组成的 Set。",
      source: "Stud_Bank.pdf · p.12 Part D Q13"
    },
    {
      id: "essay-12", unitId: "set-map", category: "instructor", type: "short", input: false,
      stem: "How do you obtain an iterator over a map's entries?",
      reference: "Iterator<Map.Entry<K, V>> it = map.entrySet().iterator();\n若只需 key：Iterator<K> it = map.keySet().iterator();",
      explanation: "Map 本身不是 Collection，需通过 entrySet()/keySet()/values() 取得视图再迭代。",
      source: "Stud_Bank.pdf · p.12 Part D Q14"
    },
    {
      id: "essay-13", unitId: "set-map", category: "instructor", type: "short", input: false,
      stem: "What do hasNext() and next() do in an iterator?",
      reference: "hasNext() 返回是否还有未访问元素（boolean）；\nnext() 返回下一个元素并把游标前移一位。",
      explanation: "标准遍历模式：while (it.hasNext()) { E x = it.next(); }",
      source: "Stud_Bank.pdf · p.12 Part D Q15"
    },
    {
      id: "essay-14", unitId: "set-map", category: "instructor", type: "short", input: false,
      stem: "A HashSet has initial capacity 28 and load factor 0.75. At what size does it resize?",
      reference: "threshold = 28 × 0.75 = 21；当元素数量达到 21 时触发扩容（通常容量翻倍并 rehash）。",
      explanation: "阈值 = 容量 × 负载因子，达到阈值即扩容。",
      source: "Stud_Bank.pdf · p.12 Part D Q16"
    },
    {
      id: "essay-15", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      stem: "Give the formula of the balance factor used by AVL trees, and state its allowed range.",
      reference: "balance factor = height(left subtree) − height(right subtree)；\n合法取值为 −1、0、+1。\n注意：部分教材使用相反符号，答题时先声明所用约定。",
      explanation: "AVL 要求每个节点的左右子树高度差不超过 1。",
      source: "Stud_Bank.pdf · p.14 Q9"
    },
    {
      id: "essay-16", unitId: "algorithm-analysis", category: "instructor", type: "short", input: false,
      stem: "For T(N) = log₂N, compute T(16), T(32), and T(256).",
      reference: "T(16) = 4；T(32) = 5；T(256) = 8。",
      explanation: "log₂16 = 4，log₂32 = 5，log₂256 = 8。",
      source: "Stud_Bank.pdf · p.14 Q10"
    },
    {
      id: "essay-17", unitId: "heap-priority-queues", category: "instructor", type: "short", input: false,
      stem: "For a heap stored in an array, give the indices of the left child, right child and parent of index 14, for both root = 1 and root = 0 conventions.",
      reference: "root = 1：left = 28，right = 29，parent = 7；\nroot = 0：left = 29，right = 30，parent = 6。",
      explanation: "root=1 用 2i/2i+1/i÷2；root=0 用 2i+1/2i+2/(i−1)÷2。",
      source: "Stud_Bank.pdf · p.14 Q13"
    },
    {
      id: "essay-18", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "What are the two parts of a hash function?",
      reference: "1) hash code：把 key 映射为一个整数；\n2) compression：把 hash code 压缩到表长 N 的范围 [0, N−1]（如取模）。",
      explanation: "先产生 hash code，再压缩成合法下标。",
      source: "Stud_Bank.pdf · p.14 Q14"
    },
    {
      id: "essay-19", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "Insert keys 34, 29, 53, 44, 120, 39, 45, 40 into a hash table of size 11 using linear probing. Show the final table.",
      reference: "0: 44\n1: 34\n2: 45\n3: —\n4: —\n5: —\n6: 39\n7: 29\n8: 40\n9: 53\n10: 120\n（45 与 34 冲突后放到 2；40 与 29 冲突后放到 8）",
      explanation: "线性探测冲突时依次检查 (h+1) mod N。",
      source: "Stud_Bank.pdf · p.15"
    },
    {
      id: "essay-20", unitId: "hashing", category: "instructor", type: "short", input: false,
      stem: "N = 11, prime = 7, key = 89. Using double hashing, list the probe positions after the primary index is occupied.",
      reference: "h1 = 89 mod 11 = 1；\nh2 = 7 − (89 mod 7) = 7 − 5 = 2；\ni = 1 → (1 + 1×2) mod 11 = 3；\ni = 2 → (1 + 2×2) mod 11 = 5。\n因此探测序列为 1 → 3 → 5 → …",
      explanation: "双散列步长由第二个 hash 函数决定，可减少聚集。",
      source: "Stud_Bank.pdf · p.15"
    },
    {
      id: "essay-21", unitId: "sorting", category: "instructor", type: "short", input: false,
      stem: "Write the merge sort algorithm in pseudo-code and state its time complexity.",
      reference: "mergeSort(a, lo, hi):\n  if lo >= hi return\n  mid = (lo + hi) / 2\n  mergeSort(a, lo, mid)\n  mergeSort(a, mid+1, hi)\n  merge(a, lo, mid, hi)   // 合并两个有序段\n\n时间：O(n log n)；空间：O(n)。",
      explanation: "分治：不断二分，回溯时线性合并两个有序段。",
      source: "Stud_Bank.pdf · p.16"
    },
    {
      id: "essay-22", unitId: "sorting", category: "instructor", type: "short", input: false,
      stem: "Write the quick sort algorithm in pseudo-code and state its average and worst-case complexity.",
      reference: "quickSort(a, lo, hi):\n  if lo >= hi return\n  p = partition(a, lo, hi)   // 选 pivot，小的放左、大的放右\n  quickSort(a, lo, p-1)\n  quickSort(a, p+1, hi)\n\n平均 O(n log n)，最坏 O(n²)（如每次 pivot 都是最值）。",
      explanation: "分治 + 原地划分；pivot 选择影响最坏情况。",
      source: "Stud_Bank.pdf · p.16"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
