(function () {
  "use strict";

  // Stud_Bank.pdf 中 Part C / Fill in the gap 里尚未录入的填空题。
  const extra = [
    {
      id: "fill-mq-01", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "The O(nlogn) time complexity is known as __________.",
      reference: "linearithmic（线性对数）时间，即 O(n log n)。",
      explanation: "n log n 介于线性与平方之间，通常来自「每层 O(n) × log n 层」的分治算法。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 Part C Fill Q1"
    },
    {
      id: "fill-mq-02", unitId: "sorting", category: "instructor", type: "short",
      stem: "The worst case time complexity for the quicksort algorithm is __________.",
      reference: "O(n²)（平方时间）。",
      explanation: "当每次选到的 pivot 都是最大或最小元素时，划分极不平衡，退化为 n 层、每层 O(n)。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 Part C Fill Q1"
    },
    {
      id: "fill-mq-03", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "The time complexity O(2ⁿ) is applicable to __________ problem.",
      reference: "exponential（指数）问题，例如朴素递归求 Fibonacci。",
      explanation: "输入每增加 1，工作量翻倍，调用树节点数呈指数增长。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 Part C Fill Q2"
    },
    {
      id: "fill-mq-04", unitId: "red-black-trees", category: "instructor", type: "short",
      stem: "In a red black tree, every inserted node is always __________ color.",
      reference: "red（红色）。",
      explanation: "新节点先染红，再通过重新着色与旋转修复红-红冲突，以维持黑高平衡。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 Part C Fill Q3"
    },
    {
      id: "fill-mq-05", unitId: "stack-queue", category: "instructor", type: "short",
      stem: "The formula for determining the number of elements in a queue is __________.",
      reference: "size = (rear − front + N) % N（front 指向队头元素、rear 指向队尾元素、N 为数组容量）。",
      explanation: "环形数组用取模把 rear 落后于 front 的情况折算回非负元素个数。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 More quiz Q1"
    },
    {
      id: "fill-mq-06", unitId: "stack-queue", category: "instructor", type: "short",
      stem: "Given the following queue, apply the formula of the number of elements; the queue has __________ number of elements. (queue contents: 4 | 11 | −1)",
      reference: "3 个元素（4、11、−1）。",
      explanation: "队列中可见三个有效元素，按 (rear − front + N) % N 计算得 3。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.5 More quiz Q2"
    },
    {
      id: "fill-mq-07", unitId: "bst-avl", category: "instructor", type: "short",
      stem: "The property (rule) of a binary search tree is stated as __________.",
      reference: "对任意节点，左子树所有键 < 该节点键 ≤ 右子树所有键（∀ parent: leftChild < parent ≤ rightChild）。",
      explanation: "BST 的有序性使查找可以每层排除一半子树。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q5"
    },
    {
      id: "fill-mq-08", unitId: "bst-avl", category: "instructor", type: "short",
      stem: "A node that is deleted from a binary search tree is replaced by __________.",
      reference: "其中序后继（in-order successor，右子树中的最小节点）；只有一个孩子时由该孩子替代。",
      explanation: "用后继填补可保持中序序列不变，从而维持 BST 性质。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q6"
    },
    {
      id: "fill-mq-09", unitId: "heap-priority-queues", category: "instructor", type: "short",
      stem: "A node that is deleted from a heap is replaced by __________.",
      reference: "the last node（堆的最后一个节点）。",
      explanation: "删除堆顶后把最后节点移到根，再向下堆化，以保持完全二叉树形状。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q7"
    },
    {
      id: "fill-mq-10", unitId: "bst-avl", category: "instructor", type: "short",
      stem: "In an AVL tree, the balance factor formula is given as __________.",
      reference: "BF(node) = height(left subtree) − height(right subtree)。",
      explanation: "AVL 用左右子树高度差衡量平衡，绝对值超过 1 就旋转。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q8"
    },
    {
      id: "fill-mq-11", unitId: "bst-avl", category: "instructor", type: "short",
      stem: "The range of values of the balance factor in an AVL is __________.",
      reference: "−1 ≤ BF ≤ +1（即 {−1, 0, +1}）。",
      explanation: "AVL 要求每个节点左右子树高度差不超过 1。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q9"
    },
    {
      id: "fill-mq-12", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "Given i) n = 16, ii) n = 32, iii) n = 256, the time complexity T(N) = log2 n is __________.",
      reference: "i) 4；ii) 5；iii) 8。",
      explanation: "2⁴ = 16、2⁵ = 32、2⁸ = 256，故 log₂n 分别为 4、5、8。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q10"
    },
    {
      id: "fill-mq-13", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "The time complexity of the expression f(n) = 8n + 100 is __________.",
      reference: "O(n)（线性时间）。",
      explanation: "大 O 记号忽略常数系数与低阶项，只保留增长最快的 n。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q11"
    },
    {
      id: "fill-mq-14", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "The time complexity of the following nested loops is __________. for(int i = 1; i < list.length; i++) { for(int i = 1; i < list.length; i++) { } }",
      reference: "O(n²)（平方时间）。",
      explanation: "两层循环各执行 n−1 次，总操作数约 n²；题干两层都写 i 是原题笔误，不影响复杂度结论。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q12"
    },
    {
      id: "fill-mq-15", unitId: "heap-priority-queues", category: "instructor", type: "short",
      stem: "Given 0 ≤ i ≤ n where the root index i = 1, if a node is at index i = 14, the left child index is __________, the right child index is __________, and the parent index is __________.",
      reference: "left = 28，right = 29，parent = 7。",
      explanation: "根下标为 1 时，孩子为 2i 与 2i+1，双亲为 ⌊i/2⌋。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q13 (root i = 1)"
    },
    {
      id: "fill-mq-16", unitId: "heap-priority-queues", category: "instructor", type: "short",
      stem: "Given 0 ≤ i ≤ n where the root index i = 0, if a node is at index i = 14, the left child index is __________, the right child index is __________, and the parent index is __________.",
      reference: "left = 29，right = 30，parent = 6。",
      explanation: "根下标为 0 时，孩子为 2i+1 与 2i+2，双亲为 ⌊(i−1)/2⌋。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q13 (root i = 0)"
    },
    {
      id: "fill-mq-17", unitId: "hashing", category: "instructor", type: "short",
      stem: "The two parts of a hash function are __________ and __________.",
      reference: "hash code（哈希码）与 compression function（压缩函数）。",
      explanation: "先由键产生整数哈希码，再压缩映射到 [0, N−1] 的桶下标。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.17 Fill in the gap Q14"
    },
    {
      id: "fill-mq-18", unitId: "algorithm-analysis", category: "instructor", type: "short",
      stem: "The sum of the first nine thousand numbers is __________.",
      reference: "40,504,500（9000 × 9001 / 2）。",
      explanation: "等差数列求和 n(n+1)/2，代入 n = 9000 得 40,504,500。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.21 Part C Q26"
    },
    {
      id: "fill-mq-19", unitId: "bst-avl", category: "instructor", type: "short",
      stem: "Given the following AVL tree (root 60; left child 55 with child 45; right child 100 with children 67 and 107; 67 has child 87): i) the height of node 100 is __________; ii) the balance factor of node 60 is __________; iii) because of the balance factor node 60 is __________ heavy.",
      reference: "i) 2（按边数计，叶节点高度为 0）；ii) −1；iii) right heavy（右重）。",
      explanation: "100→67→87 最长路径为 2 条边；60 的左高 1、右高 2，BF = 1 − 2 = −1，故右子树更重但仍在 AVL 允许范围内。（AI 推导答案，建议核对）",
      source: "Stud_Bank.pdf · p.21 Part C Q27"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
