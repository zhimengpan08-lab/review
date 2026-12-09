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
    // ===== Part B Multiple Choice 补录（Q5 / Q7 / Q16）=====
    {
      id: "bank-mc-pb-05", unitId: "generics", category: "instructor",
      stem: "Which of the following is termed as an unbounded generic wildcard?",
      options: [A("< ? super E >"), B("< ? extends E >"), C("< E extends Object >"), D("< Object extends E >")], answer: "c",
      explanation: "无界通配符 `<?>` 等价于 `<? extends Object>`；四个选项中只有 <E extends Object> 表示未加实际约束（默认上界为 Object）。严格来说 <?> 才是无界通配符，本题选项设置并不严谨。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.10 Part B Q5"
    },
    {
      id: "bank-mc-pb-07", unitId: "heap-priority-queues", category: "instructor",
      image: "assets/questions/bank-mc-pb-07.png",
      stem: "Which of the following is not a binary heap?",
      options: [A("图 a"), B("图 b"), C("图 c"), D("图 d")], answer: "d",
      explanation: "图 d 中节点 13 只有右孩子 9、缺少左孩子，按层序索引 3 空缺却出现索引 4/5 的节点，不满足完全二叉树（堆的形状性质）；其余三棵既是完全二叉树又满足最大堆堆序。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.10 Part B Q7（配图题）"
    },
    {
      id: "bank-mc-pb-16", unitId: "red-black-trees", category: "instructor",
      stem: "Which of the following is not correct about the properties of a red black tree?",
      options: [A("Every node is either red or black."), B("Every leaf node is red."), C("If a node is red, then both of its children are black."), D("None")], answer: "b",
      explanation: "红黑树的叶子（NIL）必须是黑色，不可能为红；其余两项都是红黑树性质，因此 D 也不成立。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.2 Part B Q1（补录为 Part B 第 16 题）"
    },

    // ===== More Quizzes · True/False（Q3–Q20）=====
    {
      id: "bank-tf-mq-06", unitId: "set-map", category: "instructor",
      stem: "The Map<K, V> data structure allows duplicate values.",
      options: [T, F], answer: "a",
      explanation: "key 唯一但 value 可以重复，不同 key 可映射到相同 value。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.1 Q14"
    },
    {
      id: "bank-tf-mq-08", unitId: "set-map", category: "instructor",
      stem: "The LinkedHashMap( ) constructor statement is for creating a Map with output in order of insertion.",
      options: [T, F], answer: "a",
      explanation: "无参构造器使用默认容量与负载因子，并按插入顺序维护条目。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.1 More quiz Q16"
    },
    {
      id: "bank-tf-mq-09", unitId: "adt", category: "instructor",
      stem: "Recursive methods are computationally more efficient than iterative techniques.",
      options: [T, F], answer: "b",
      explanation: "递归有方法调用与调用栈开销，通常比等价的迭代实现更慢、更耗内存；迭代一般效率更高。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.1 More quiz Q17"
    },
    {
      id: "bank-tf-mq-10", unitId: "heap-priority-queues", category: "instructor",
      stem: "In the heap data structures, down heap bubbling occurs when insert an element.",
      options: [T, F], answer: "b",
      explanation: "插入新元素放在末尾后需要上浮（up-heap / sift-up）；下沉（down-heap）发生在删除堆顶之后。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.2 More quiz Q18"
    },
    {
      id: "bank-tf-mq-11", unitId: "heap-priority-queues", category: "instructor",
      stem: "In the heap data structures, down heap bubbling occurs when delete an element.",
      options: [T, F], answer: "a",
      explanation: "删除堆顶后把最后一个节点移到根部，再向下与较大（或较小）孩子交换，即 down-heap。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.2 More quiz Q19"
    },
    {
      id: "bank-tf-mq-12", unitId: "object-references", category: "instructor",
      stem: "An object always references its class.",
      options: [T, F], answer: "a",
      explanation: "每个对象都保存指向其运行时类元数据的引用，可通过 getClass() 取得。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.9 Q2"
    },
    {
      id: "bank-tf-mq-13", unitId: "adt", category: "instructor",
      stem: "Interfaces can have multiple inheritance but (abstract) classes can only have single class inheritance.",
      options: [T, F], answer: "a",
      explanation: "正确：一个接口可以 extends 多个接口，而一个类只能 extends 一个父类。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.9 Q5"
    },
    {
      id: "bank-tf-mq-14", unitId: "algorithm-analysis", category: "instructor",
      stem: "A search key that is located in index N-1 in a list is faster to retrieve using the binary search than the linear search algorithm.",
      options: [T, F], answer: "a",
      explanation: "二分查找最坏 O(log n)，线性查找最坏 O(n)；即使目标在尾部，二分仍更快。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.19 Q4"
    },
    {
      id: "bank-tf-mq-15", unitId: "set-map", category: "instructor",
      stem: "The LinkedHashMap(16, 0.75f, true) constructor statement is for creating a Map with output in last access order.",
      options: [T, F], answer: "a",
      explanation: "三参构造器第三个参数 accessOrder = true 时，按最近访问顺序（LRU 风格）维护条目。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.19 Q5"
    },
    {
      id: "bank-tf-mq-16", unitId: "heap-priority-queues", category: "instructor",
      stem: "In heaps, any deleted node is replaced by the last node.",
      options: [T, F], answer: "a",
      explanation: "堆删除时把最后一个节点移到被删位置，再做上浮/下沉恢复堆序。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.19 Q6"
    },
    {
      id: "bank-tf-mq-20", unitId: "set-map", category: "instructor",
      stem: "The map.keySet() returns the set of values in a map.",
      options: [T, F], answer: "b",
      explanation: "keySet() 返回所有 key 组成的 Set；要取 values 应调用 values()。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.19 Q9"
    },

    // ===== More Quizzes · Multiple Choice（Q1–Q13）=====
    {
      id: "bank-mc-mq-01", unitId: "red-black-trees", category: "instructor",
      stem: "In a RB tree, if the uncle u of an inserted node x is red, then do _______________",
      options: [A("rotate the tree and swap colors"), B("swap the colors of g and both p and u"), C("swap the colors of g and p"), D("swap the colors of u and x")], answer: "b",
      explanation: "Lecture 14 课件 Case 1：uncle 为红时把 p 与 u 染黑、g 染红，即交换 g 与 p、u 的颜色。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 Quizz Q12"
    },
    {
      id: "bank-mc-mq-02", unitId: "stack-queue", category: "instructor",
      stem: "By convention, which of the following is the method of the Queue ADT.",
      options: [A("pop( )"), B("push( )"), C("enque( )"), D("add( )")], answer: "c",
      explanation: "课程约定队列用 enqueue 入队、dequeue 出队；push/pop 属于栈 ADT。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.2 More quiz Q4"
    },
    {
      id: "bank-mc-mq-03", unitId: "stack-queue", category: "instructor",
      stem: "By convention, which of the following is the method of the stack ADT.",
      options: [A("pop( )"), B("deque( )"), C("enque( )"), D("add( )")], answer: "a",
      explanation: "栈的约定操作是 push 入栈、pop 出栈；dequeue/enqueue 属于队列。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 More quiz Q5"
    },
    {
      id: "bank-mc-mq-04", unitId: "red-black-trees", category: "instructor",
      stem: "In a RB tree, if the uncle u of an inserted node x is black in a RR case, then do _________",
      options: [A("right rotate g and swap colors of g and p"), B("right rotate g and swap colors of g and u"), C("left rotate g and swap colors of g and p"), D("left rotate g and swap colors of g and x")], answer: "c",
      explanation: "Lecture 14 课件 Case 3(b)：RR 时左旋祖父 g，并交换 g 与 p 的颜色。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 Quizz Q13"
    },
    {
      id: "bank-mc-mq-05", unitId: "adt", category: "instructor",
      stem: "One of the following is a sorted data structure.",
      options: [A("HashSet"), B("LinkedList"), C("TreeSet"), D("HashMap")], answer: "c",
      explanation: "TreeSet 基于红黑树，按自然顺序或 Comparator 有序；HashSet/HashMap 无序。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 More quiz Q7"
    },
    {
      id: "bank-mc-mq-07", unitId: "red-black-trees", category: "instructor",
      stem: "In a RB tree, case 2a is the __________________",
      options: [A("RR"), B("LL"), C("RL"), D("LR")], answer: "d",
      explanation: "Lecture 14 课件 Case 2(a)：uncle 为黑且父节点 p 为左孩子、x 为右孩子，即 LR，先左旋 p 转为 LL。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 Quizz Q3"
    },
    {
      id: "bank-mc-mq-08", unitId: "red-black-trees", category: "instructor",
      stem: "In a RB tree, if we insert node x, and we have a RL case; we then rotate ____________",
      options: [A("g(x)"), B("p(x)"), C("u(x)"), D("x")], answer: "b",
      explanation: "Lecture 14 课件 Case 2(b)：RL 时先右旋父节点 p，再按 RR 处理。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.3 Quizz Q4"
    },
    {
      id: "bank-mc-mq-09", unitId: "bst-avl", category: "instructor",
      stem: "In AVL trees, _____________ is used to balance a tree.",
      options: [A("node color"), B("node balance factor"), C("node height"), D("node depth")], answer: "b",
      explanation: "AVL 通过每个节点的平衡因子（右子树高 − 左子树高）判断是否失衡并旋转；平衡因子由高度计算而来。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.4 Quizz Q7"
    },
    {
      id: "bank-mc-mq-10", unitId: "red-black-trees", category: "instructor",
      stem: "In the RB tree LL case, we rotate node _____________",
      options: [A("g"), B("p"), C("u"), D("x")], answer: "a",
      explanation: "Lecture 14 课件 Case 3(a)：LL 时右旋祖父节点 g，并交换 g 与 p 的颜色。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.4 Quizz Q8"
    },
    {
      id: "bank-mc-mq-11", unitId: "heap-priority-queues", category: "instructor",
      stem: "If the leftChild and rightChild of a node is calculated by 2i + 1 and 2i + 2, the formula for finding the parent of node i is ______________",
      options: [A("(i+2)/2"), B("i/2"), C("(i+1)/2"), D("(i-1)/2")], answer: "d",
      explanation: "0 基下标时孩子为 2i+1、2i+2，反解得到 parent = (i-1)/2（整数除法）。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.4 Quizz Q9"
    },
    {
      id: "bank-mc-mq-12", unitId: "heap-priority-queues", category: "instructor",
      stem: "In a heap, if a node is deleted, the __________ replaces the deleted node",
      options: [A("root node"), B("leftChild"), C("last node"), D("rightChild")], answer: "c",
      explanation: "删除堆顶时先把最后一个节点移到根位置，再下沉调整以恢复堆序。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.4 Quizz Q10"
    },
    {
      id: "bank-mc-mq-13", unitId: "heap-priority-queues", category: "instructor",
      stem: "If the leftChild and rightChild of a node is calculated by 2i and 2i + 1, the formula for finding the parent of node i is _______________",
      options: [A("(i+2)/2"), B("i/2"), C("(i+1)/2"), D("(i-1)/2")], answer: "b",
      explanation: "1 基下标（根为 1）时孩子为 2i、2i+1，反解得到 parent = i/2（整数除法）。（AI 推导答案，建议核对课件）",
      source: "Stud_Bank.pdf · p.4 Quizz Q11"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
