(function () {
  "use strict";

  // Stud_Bank.pdf 中尚未录入的简答/手算题（Part D 遗留 2 题 + Other Quizzes 未录题）。
  // 先在纸上作答再自评；本题库无印刷答案，答案由整理者推导。
  const extra = [
    // ================= Part D 遗漏题 =================
    {
      id: "essay-partd-06", unitId: "adt", category: "instructor", type: "short", input: false,
      stem: "Draw the isPartOf and is-a symbols of relationships as used in a UML diagram.",
      reference: "is-a（继承 / generalization）：空心三角形箭头，实线连接，箭头指向父类（superclass）。\n" +
        "isPartOf（整体—部分）：\n" +
        "  · 聚合 aggregation：空心菱形，菱形画在“整体”一端，另一端连“部分”。\n" +
        "  · 组合 composition：实心菱形，菱形画在“整体”一端（部分随整体销毁）。\n" +
        "要点：is-a 用三角箭头指向被继承者；isPartOf 用菱形标在整体端，空心=弱聚合、实心=强组合。",
      explanation: "is-a 是泛化（空心三角指向父类），isPartOf 是聚合/组合（菱形在整体端）。",
      source: "Stud_Bank.pdf · p.11 Part D Q6"
    },
    {
      id: "essay-partd-12", unitId: "object-references", category: "instructor", type: "short", input: false,
      stem: "A reference variable can be described as ______.",
      reference: "引用变量是存放“对象在堆中的地址（引用）”的变量，而不是对象本身的数据。" +
        "通过它可以访问该对象的字段和方法；可被赋值为 null 表示当前不指向任何对象；多个引用变量可以指向同一个对象。",
      explanation: "引用变量保存对象地址（指针语义），对象实体存放在堆中。",
      source: "Stud_Bank.pdf · p.11 Part D Q12"
    },

    // ================= Other Quizzes / Solve =================
    {
      id: "essay-mq-01", unitId: "red-black-trees", category: "instructor", type: "short", input: false,
      stem: "Given the list 1 2 3 4 5 6 7, build a Red-Black tree that is balanced in black height along any simple path. Show the detailed steps (insert in order 1..7).",
      reference: "依次插入 1..7（B=黑，R=红）：\n" +
        "1) 插入 1：1 作黑色根。\n" +
        "2) 插入 2：2 为红色，作 1 的右子（父黑，合法）。\n" +
        "3) 插入 3：3 红，作 2 的右子；父 2 红、叔 nil 黑且为 RR → 左旋 1，2 升为根；2 涂黑，1、3 涂红。\n" +
        "4) 插入 4：4 红，作 3 的右子；父 3 红、叔 1 红 → 变色：3、1 涂黑，祖父 2 涂红后又因是根涂黑。\n" +
        "5) 插入 5：5 红，作 4 的右子；父 4 红、叔 nil 黑且 RR → 左旋 3，4 升；4 涂黑，3、5 涂红。\n" +
        "6) 插入 6：6 红，作 5 的右子；父 5 红、叔 3 红 → 变色：5、3 涂黑，祖父 4 涂红（父 2 为黑，停止）。\n" +
        "7) 插入 7：7 红，作 6 的右子；父 6 红、叔 nil 黑且 RR → 左旋 5，6 升；6 涂黑，5、7 涂红。\n" +
        "最终树：2(B) 为根；左子 1(B)；右子 4(R)，4 的左子 3(B)、右子 6(B)，6 的左子 5(R)、右子 7(R)。\n" +
        "每条简单路径黑结点数均为 2，满足黑高平衡。",
      explanation: "按插入顺序遇到 RR 做左旋、遇到红叔做变色；红结点只能出现在黑结点之间以保证黑高一致。",
      source: "Stud_Bank.pdf · p.12 Other Quizzes Essay Q1"
    },
    {
      id: "essay-mq-02", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-02.png",
      stem: "Given an AVL tree: node 78 is the root; its left child is 50 and right child is 88; 50 has left child 48 and right child 62; 62 has left child 54 (54 has no children). Calculate the balance factor of every node and perform the appropriate rotation to rebalance the tree.",
      reference: "各结点平衡因子 BF = 左子树高度 − 右子树高度（叶子高 1）：\n" +
        "  48: 0   54: 0   62: 0−1 = −1   50: 1−2 = −1   88: 0   78: 3−1 = +2\n" +
        "78 的 BF=+2（左重），其左子 50 的 BF=−1（右重）→ 属 LR 型。\n" +
        "修正：① 对 50 左旋（右子 62 上升）：62 取代 50，50 成为 62 的左子，62 原左子 54 挂到 50 的右边 → 78 的左子变为 62。\n" +
        "② 对 78 右旋（左子 62 上升）：62 升为根，78 成为 62 的右子，62 原右子树（空）挂到 78 的左边。\n" +
        "旋转后：62 为根；左子 50（左 48、右 54）；右子 78（左空、右 88）。此时所有结点 BF 均在 −1..+1，树已平衡。\n" +
        "（AI 推导答案，建议核对课件）",
      explanation: "78 左重 +2 且左子 50 右重 −1 → LR 型，先左旋 50 再右旋 78。",
      source: "Stud_Bank.pdf · p.12 Other Quizzes Essay Q2"
    },
    {
      id: "essay-mq-03", unitId: "red-black-trees", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-03.png",
      stem: "Given the Red-Black tree: 30(black) is the root; left child 20(black), right child 40(black); 40 has a red right child 50. Delete node 50 and then node 40 (to create a double black), then rebalance the tree.",
      reference: "① 删除 50：50 是红色叶子，直接删除，不破坏黑高。树变为 30(B){20(B), 40(B)}。\n" +
        "② 删除 40：40 是黑色叶子，删除后在其位置产生双黑（double black）。\n" +
        "  40 的兄弟是 20(B)，20 的两个孩子均为黑 nil → 属“兄弟黑且两子皆黑”情形：把兄弟 20 涂红，双黑上移到父 30。\n" +
        "  30 是根 → 直接把 30 涂黑，双黑消除。\n" +
        "最终：30(B) 为根，左子 20(R)，右子空。\n" +
        "（AI 推导答案，建议核对课件）",
      explanation: "红叶子直接删；删黑叶子产生双黑，用“兄弟黑且子皆黑→兄弟变红、上移”修复。",
      source: "Stud_Bank.pdf · p.12 Other Quizzes Essay Q3"
    },
    {
      id: "essay-mq-04", unitId: "red-black-trees", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-04.png",
      stem: "Given the Red-Black tree: 30(black) is the root; left child 25(red), right child 100(black); 25 has left child 15(black) and right child 28(black); 28 has a red right child 29. Delete node 29 and then node 28 (to create a double black), then rebalance the tree.",
      reference: "① 删除 29：29 是红色叶子，直接删除，无影响。\n" +
        "② 删除 28：28 是黑色叶子，删除后产生双黑。28 的兄弟是 15(B)（父 25 的左子），15 的两子皆黑 nil → \n" +
        "  “兄弟黑且子皆黑”情形：兄弟 15 涂红，双黑上移到父 25。\n" +
        "  父 25 是红色 → 直接把 25 涂黑，双黑消除。\n" +
        "最终：30(B) 为根；左子 25(B)（左 15(R)、右空）；右子 100(B)。\n" +
        "（AI 推导答案，建议核对课件）",
      explanation: "删红叶子无影响；删黑叶子生双黑，兄弟黑子黑→兄弟变红上移；父为红则涂黑即修复。",
      source: "Stud_Bank.pdf · p.13 Other Quizzes Essay Q3(b)"
    },
    {
      id: "essay-mq-05", unitId: "red-black-trees", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-0506.png",
      stem: "Using the tree figure (x is the left child of y; subtrees α, β hang under x, γ under y), explain each step of the LEFT-ROTATE(T, x) algorithm.",
      reference: "左旋使右孩子 y 取代 x 的位置，x 成为 y 的左子，y 原来的左子树 β 改挂到 x 的右边（顺序 α < x < β < y < γ 不变）。\n" +
        "逐行说明：\n" +
        "1  y.left = x.right        取出 y 的左子树 β。\n" +
        "2  x.right = y.left        把 β 挂到 x 的右边。\n" +
        "3  if y.left ≠ T.nil       若 β 非空。\n" +
        "4      y.left.p = x        把 β 的父指针指向 x。\n" +
        "5  y.p = x.p               让 y 接替 x 与父结点相连。\n" +
        "6  if x.p == T.nil         若 x 原本是根。\n" +
        "7      T.root = y          y 成为新根。\n" +
        "8  elseif x == x.p.left    若 x 是左孩子。\n" +
        "9      x.p.left = y        父的左指针改为 y。\n" +
        "10 else x.p.right = y      否则改父的右指针为 y。\n" +
        "11 y.left = x              x 成为 y 的左孩子。\n" +
        "12 x.p = y                 x 的父指针指向 y。",
      explanation: "左旋是让右孩子上升、原结点下移为左子的局部指针调整，保持 BST 中序不变。",
      source: "Stud_Bank.pdf · p.13 Other Quizzes LEFT-ROTATE"
    },
    {
      id: "essay-mq-06", unitId: "red-black-trees", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-0506.png",
      stem: "Using the same figure, write the RIGHT-ROTATE(T, y) algorithm and explain each step (x is the left child of y).",
      reference: "右旋使左孩子 x 取代 y 的位置，y 成为 x 的右子，x 原来的右子树 β 改挂到 y 的左边（顺序 α < x < β < y < γ 不变）。\n" +
        "RIGHT-ROTATE(T, y)：\n" +
        "1  x = y.left              记 x 为 y 的左子。\n" +
        "2  y.left = x.right        取出 x 的右子树 β。\n" +
        "3  if x.right ≠ T.nil      若 β 非空。\n" +
        "4      x.right.p = y       把 β 的父指针指向 y。\n" +
        "5  x.p = y.p               让 x 接替 y 与父结点相连。\n" +
        "6  if y.p == T.nil         若 y 原本是根。\n" +
        "7      T.root = x          x 成为新根。\n" +
        "8  elseif y == y.p.right   若 y 是右孩子。\n" +
        "9      y.p.right = x       父的右指针改为 x。\n" +
        "10 else y.p.left = x       否则改父的左指针为 x。\n" +
        "11 x.right = y             y 成为 x 的右孩子。\n" +
        "12 y.p = x                 y 的父指针指向 x。",
      explanation: "右旋是左旋的镜像：左孩子上升为父，原结点下移为右子。",
      source: "Stud_Bank.pdf · p.13 Other Quizzes RIGHT-ROTATE"
    },
    {
      id: "essay-mq-07", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      stem: "State the property (rule) of a binary search tree.",
      reference: "对树中任意结点 n：其左子树中所有结点的键值都小于 key(n)，其右子树中所有结点的键值都大于等于 key(n)；且左右子树本身也都是 BST。\n" +
        "形式化：∀ 结点 n、左子树结点 l、右子树结点 r，有 key(l) < key(n) ≤ key(r)（不允许重复时右端用严格不等号）。",
      explanation: "该性质保证 BST 的中序遍历得到非降序序列。",
      source: "Stud_Bank.pdf · p.14 Other Quizzes Fill Q5"
    },
    {
      id: "essay-mq-08", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      stem: "A node that is deleted from a binary search tree is replaced by ______.",
      reference: "· 若被删结点有两个孩子：用其中序后继（右子树中的最小结点 / 最左结点）或中序前驱（左子树中的最大结点 / 最右结点）替换，具体取决于实现约定（本课程常用中序后继）。\n" +
        "· 若只有一个孩子：用该孩子直接顶替。\n" +
        "· 若是叶子：直接删除。",
      explanation: "用中序前驱/后继替换能保持 BST 的有序性。",
      source: "Stud_Bank.pdf · p.14 Other Quizzes Fill Q6"
    },
    {
      id: "essay-mq-11", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      stem: "The range of values of the balance factor in an AVL tree is ______.",
      reference: "平衡因子 = 左子树高度 − 右子树高度，其合法取值范围是 −1、0、+1。任何结点一旦超出此范围就需要通过旋转重新平衡。",
      explanation: "AVL 要求每个结点左右子树高度差绝对值不超过 1。",
      source: "Stud_Bank.pdf · p.14 Other Quizzes Fill Q9"
    },
    {
      id: "essay-mq-12", unitId: "algorithm-analysis", category: "instructor", type: "short", input: false,
      stem: "The time complexity of the expression f(n) = 8n + 100 is ______.",
      reference: "O(n)。按大 O 记号舍去常数系数 8 和低阶常数项 100，只保留最高阶项 n，故为线性时间 O(n)。",
      explanation: "大 O 只保留增长最快的项并忽略常数因子。",
      source: "Stud_Bank.pdf · p.14 Other Quizzes Fill Q11"
    },
    {
      id: "essay-mq-17", unitId: "algorithm-analysis", category: "instructor", type: "short", input: false,
      stem: "Give the time complexity of the following nested loops:\nfor (int i = 1; i < n; i++) {\n    for (int j = 1; j < n; j++) {\n        // constant-time work\n    }\n}",
      reference: "外层循环执行 (n−1) 次，每次内层也执行 (n−1) 次，总操作数 ≈ (n−1)² = n² − 2n + 1，故为 O(n²)。\n" +
        "补充：若内层上界是常数 c（例如 j < 5），则总次数 = c·(n−1)，复杂度降为 O(n)。",
      explanation: "两层均与 n 成正比的嵌套循环，复杂度相乘得到 O(n²)。",
      source: "Stud_Bank.pdf · p.14 Other Quizzes Fill Q12"
    },
    {
      id: "essay-mq-15", unitId: "sorting", category: "instructor", type: "short", input: false,
      stem: "Using the partition technique of quick sort, sort the following lists using the first element as the pivot every time:\n" +
        "a) 0 3 -1 5 2\n" +
        "b) 0 -1 3 5 2\n" +
        "c) 38 81 22 48 13 69 93 14 45 58 79 72\n" +
        "d) 4 5 2 4 1 3 5 9 3 8 9 7",
      reference: "规则：每次以当前子列的首元素为 pivot，小于它的放左、大于等于它的放右，再递归处理左右子列。\n" +
        "a) 首层 pivot=0：左 [−1]，右 [3,5,2]；右子列 pivot=3 → 左 [2]，右 [5]。结果：[−1, 0, 2, 3, 5]。\n" +
        "b) 首层 pivot=0：左 [−1]，右 [3,5,2] → 递归同上。结果：[−1, 0, 2, 3, 5]。\n" +
        "c) 结果（升序）：[13, 14, 22, 38, 45, 48, 58, 69, 72, 79, 81, 93]。\n" +
        "d) 结果（升序）：[1, 2, 3, 3, 4, 4, 5, 5, 7, 8, 9, 9]。\n" +
        "（AI 推导答案，具体划分过程以课件为准）",
      explanation: "快排以首元素为 pivot 划分后递归；最终有序结果与划分细节无关。",
      source: "Stud_Bank.pdf · p.15 Other Quizzes Essay Q10"
    },
    {
      id: "essay-mq-16", unitId: "bst-avl", category: "instructor", type: "short", input: false,
      image: "assets/questions/essay-mq-16.png",
      stem: "In the given BST (root 7; right subtree root 115 with left child 13 and right child 200; 13's right child is 20; 20's left child 18 and right child 32; 18's left child 16), if node 115 is deleted, what node replaces it?",
      reference: "115 有两个孩子（13 与 200），属“删除双孩子结点”情形：\n" +
        "· 用中序后继（右子树中的最小结点）替换：右子树只有 200 且无左子，故后继为 200 → 用 200 取代 115。\n" +
        "· 若采用中序前驱约定：左子树最大值为 32（13→20→32）→ 用 32 取代 115。\n" +
        "结论：按常用的中序后继方案，由 200 取代 115。\n" +
        "（AI 推导答案，建议核对课件）",
      explanation: "BST 删除双孩子结点时用中序后继（右子树最左）或中序前驱替换。",
      source: "Stud_Bank.pdf · p.15 Other Quizzes Essay Q11"
    },
    {
      id: "essay-mq-18", unitId: "sorting", category: "instructor", type: "short", input: false,
      stem: "State the algorithm for SelectionSort.",
      reference: "selectionSort(a[0..n-1]):\n" +
        "  for i = 0 to n-2:\n" +
        "      min = i\n" +
        "      for j = i+1 to n-1:\n" +
        "          if a[j] < a[min] then min = j\n" +
        "      swap(a[i], a[min])        // 把本轮最小值换到位置 i\n" +
        "\n" +
        "复杂度：比较次数固定为 n(n−1)/2，时间 O(n²)；空间 O(1)，原地排序；一般不稳定。",
      explanation: "每轮从未排序区选出最小元素放到已排序区末尾。",
      source: "Stud_Bank.pdf · p.16 Other Quizzes Essay Q18"
    },
    {
      id: "essay-mq-19", unitId: "sorting", category: "instructor", type: "short", input: false,
      stem: "State the algorithm for InsertionSort.",
      reference: "insertionSort(a[0..n-1]):\n" +
        "  for i = 1 to n-1:\n" +
        "      key = a[i]\n" +
        "      j = i - 1\n" +
        "      while j >= 0 and a[j] > key:\n" +
        "          a[j+1] = a[j]          // 较大的元素右移\n" +
        "          j = j - 1\n" +
        "      a[j+1] = key              // 插入到正确位置\n" +
        "\n" +
        "复杂度：最坏 / 平均 O(n²)，最好（已有序）O(n)；空间 O(1)，原地且稳定。",
      explanation: "逐个把当前元素插入到左侧已排序序列的正确位置。",
      source: "Stud_Bank.pdf · p.16 Other Quizzes Essay Q19"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
