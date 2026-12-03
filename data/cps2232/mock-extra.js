(function () {
  "use strict";

  const option = (id, text) => ({ id, text });
  const A = (text) => option("a", text);
  const B = (text) => option("b", text);
  const C = (text) => option("c", text);
  const D = (text) => option("d", text);

  // 依据 Stud_Bank.pdf 的填空/简答考点改写的模拟题，不是原题。
  const extra = [
    {
      id: "mock-stack-lifo", unitId: "stack-queue", category: "courseware",
      stem: "栈（Stack）的操作原则是下列哪一项？",
      options: [A("FIFO：先进先出"), B("LIFO：后进先出"), C("按 key 排序输出"), D("随机取出元素")], answer: "b",
      explanation: "栈只在栈顶操作，最后压入的元素最先弹出。",
      source: "Stud_Bank.pdf · p.9 Part C Q4 改写"
    },
    {
      id: "mock-queue-front", unitId: "stack-queue", category: "courseware",
      stem: "普通队列的删除操作只能发生在哪一端？",
      options: [A("rear（队尾）"), B("front（队头）"), C("中间任意位置"), D("同时从两端删除")], answer: "b",
      explanation: "队列从 rear 入队、从 front 出队，保持 FIFO。",
      source: "Stud_Bank.pdf · p.10 Q16 改写"
    },
    {
      id: "mock-hashset-capacity", unitId: "set-map", category: "courseware",
      stem: "Java 中 new HashSet<>() 的默认初始容量是多少？",
      options: [A("8"), B("10"), C("16"), D("32")], answer: "c",
      explanation: "HashSet 默认 initial capacity 为 16，默认 load factor 为 0.75。",
      source: "课件 Hashing / Set 章节要点改写"
    },
    {
      id: "mock-map-get", unitId: "set-map", category: "courseware",
      stem: "要从 Map 中取出某个 key 对应的 value，应使用哪个方法？",
      options: [A("get(key)"), B("add(key)"), C("push(key)"), D("indexOf(key)")], answer: "a",
      explanation: "Map 用 get(key) 读取值，put(key, value) 写入。",
      source: "Stud_Bank.pdf · p.10 Q19 改写"
    },
    {
      id: "mock-heap-properties", unitId: "heap-priority-queues", category: "courseware",
      stem: "一个二叉堆必须同时满足哪两个性质？",
      options: [A("BST 顺序 + 满二叉树"), B("heap-order + complete binary tree"), C("红黑平衡 + 链表结构"), D("哈希均匀 + 开放定址")], answer: "b",
      explanation: "堆既要满足父子键值关系（heap-order），又必须是完全二叉树。",
      source: "Stud_Bank.pdf · p.10 Q21 改写"
    },
    {
      id: "mock-hash-parts", unitId: "hashing", category: "courseware",
      stem: "一个 hash function 通常由哪两部分组成？",
      options: [A("排序与查找"), B("hash code 与 compression"), C("扩容与 rehash"), D("probing 与 chaining")], answer: "b",
      explanation: "先由 key 生成 hash code，再压缩到表的下标范围。",
      source: "Stud_Bank.pdf · p.14 Q14 改写"
    },
    {
      id: "mock-avl-bf-range", unitId: "bst-avl", category: "courseware",
      stem: "AVL 树中任一节点平衡因子（balance factor）的合法范围是？",
      options: [A("-2 到 +2"), B("-1 到 +1"), C("0 到 +1"), D("任意整数")], answer: "b",
      explanation: "AVL 要求左右子树高度差只能是 −1、0 或 +1。",
      source: "Stud_Bank.pdf · p.14 Q9 改写"
    },
    {
      id: "mock-complexity-linear", unitId: "algorithm-analysis", category: "courseware",
      stem: "f(n) = 8n + 100 的时间复杂度是？",
      options: [A("O(1)"), B("O(log n)"), C("O(n)"), D("O(n²)")], answer: "c",
      explanation: "忽略常数系数与低阶项，保留最高阶 n。",
      source: "Stud_Bank.pdf · p.14 Q11 改写"
    },
    {
      id: "mock-complexity-nested", unitId: "algorithm-analysis", category: "courseware",
      stem: "两层循环都从 1 到 list.length 的嵌套结构，其时间复杂度是？",
      options: [A("O(n)"), B("O(n log n)"), C("O(n²)"), D("O(2n)")], answer: "c",
      explanation: "外层 n 次、内层 n 次，总操作数为 n × n。",
      source: "Stud_Bank.pdf · p.14 Q12 改写"
    },
    {
      id: "mock-heap-child-index", unitId: "heap-priority-queues", category: "courseware",
      stem: "数组从 0 开始编号的二叉堆中，下标为 14 的节点，其左孩子、右孩子与父节点下标分别是？",
      options: [A("15、16、7"), B("29、30、6"), C("28、29、7"), D("30、31、6")], answer: "b",
      explanation: "0-based：左孩子 2i+1 = 29，右孩子 2i+2 = 30，父节点 (i−1)/2 = 6。",
      source: "Stud_Bank.pdf · p.14 Q13 改写"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
