(function () {
  "use strict";

  const pack = {
    "essay-01": {
      zh: {
        stem: "给定函数式接口 `NumberMultiply { double mult(int a, int b); }`，编写一个实现两数相乘的 lambda 表达式，然后计算 `mult(2, 3)`。",
        reference: "NumberMultiply m = (a, b) -> a * b;\ndouble r = m.mult(2, 3);   // r = 6.0",
        explanation: "函数式接口唯一的抽象方法可由 lambda 直接实现，参数类型可省略。"
      }
    },
    "essay-02": {
      zh: {
        stem: "给定 20 个条目，使用除余法（取模）编写一个哈希码函数。",
        reference: "public int hashCode(int key, int size) {\n    return key % size;   // size = 20\n}",
        explanation: "除余法把任意 key 压缩到 [0, size-1]。"
      }
    },
    "essay-03": {
      zh: {
        stem: "设 N = 20，使用 `key % 20` 计算条目 (1,4)、(42,7)、(39,3)、(4,14)、(2,21) 的哈希下标。",
        reference: "(1,4) → 1\n(42,7) → 2\n(39,3) → 19\n(4,14) → 4\n(2,21) → 2",
        explanation: "直接对 key 取模；42 % 20 = 2，39 % 20 = 19。"
      }
    },
    "essay-04": {
      zh: {
        stem: "设 N = 20，用分离链接法画出存储 (1,4)、(42,7)、(39,3)、(4,14)、(2,21) 的桶数组，并描述每个桶。",
        reference: "下标 1 → (1,4)\n下标 2 → (42,7) → (2,21)\n下标 4 → (4,14)\n下标 19 → (39,3)\n其余下标为空。\n说明：冲突的 entry 挂在同一 bucket 的链表上。",
        explanation: "chaining 把相同下标的元素串成链，冲突不影响其他下标。"
      }
    },
    "essay-05": {
      zh: {
        stem: "解释 is-a 与 isPartOf 两种关系的区别。",
        reference: "is-a 是继承（generalization）：子类是父类的一种，例 Dog is-a Animal；\nisPartOf 是整体—部分（组合/聚合）：部分是整体的一部分，例 Engine isPartOf Car。",
        explanation: "继承表达“是一种”，组合/聚合表达“含有一个”。"
      }
    },
    "essay-06": {
      zh: {
        stem: "一个栈依次执行 push(1)、push(2)、push(3)，然后执行一次 pop()。pop 的输出是什么？",
        reference: "输出 3；随后再 pop 依次得到 2、1。",
        explanation: "栈遵循 LIFO，最后压入的 3 最先弹出。"
      }
    },
    "essay-07": {
      zh: {
        stem: "`GenericStack<T>` 与原始类型 `GenericStack` 有什么区别？",
        reference: "GenericStack<T>：编译期类型检查，元素取出时无需强制转换，类型错误在编译时暴露；\nGenericStack（raw type）：为兼容旧代码而存在，缺少泛型检查，取出需显式 cast，可能产生 unchecked 警告和运行期 ClassCastException。",
        explanation: "raw type 不是更灵活，而是更不安全。"
      }
    },
    "essay-08": {
      zh: {
        stem: "使用多项式哈希码（a = 31，i 从 1 开始），计算 \"hello\" 的哈希码。",
        reference: "104·31⁴ + 101·31³ + 108·31² + 108·31 + 111\n= 96,046,184 + 3,008,891 + 103,788 + 3,348 + 111\n= 99,162,322",
        explanation: "h -> 104、e -> 101、l -> 108、l -> 108、o -> 111，最高位乘最大的 31 次幂。"
      }
    },
    "essay-09": {
      zh: {
        stem: "解释队列与优先队列的区别。",
        reference: "普通队列按 FIFO 出队，先入先出；\n优先队列按优先级出队，每次取出优先级最高（或最低）的元素，入队顺序不决定出队顺序。",
        explanation: "优先队列通常用堆实现，操作 O(log n)。"
      }
    },
    "essay-10": {
      zh: {
        stem: "你会如何最恰当地描述堆？",
        reference: "堆是一棵满足 heap-order 的完全二叉树：最小堆中每个节点不大于其子节点，最大堆中每个节点不小于其子节点；通常用数组按层序存储。",
        explanation: "形状（完全二叉树）+ 顺序（父子键值关系）共同定义堆。"
      }
    },
    "essay-11": {
      zh: {
        stem: "给定包含条目 (1,\"a\")、(2,\"b\")、(3,\"c\")、(4,\"d\") 的 map，keySet() 返回什么？",
        reference: "[1, 2, 3, 4]。",
        explanation: "keySet() 返回所有 key 组成的 Set。"
      }
    },
    "essay-12": {
      zh: {
        stem: "如何获取一个遍历 map 条目的迭代器？",
        reference: "Iterator<Map.Entry<K, V>> it = map.entrySet().iterator();\n若只需 key：Iterator<K> it = map.keySet().iterator();",
        explanation: "Map 本身不是 Collection，需通过 entrySet()/keySet()/values() 取得视图再迭代。"
      }
    },
    "essay-13": {
      zh: {
        stem: "迭代器中的 hasNext() 和 next() 分别做什么？",
        reference: "hasNext() 返回是否还有未访问元素（boolean）；\nnext() 返回下一个元素并把游标前移一位。",
        explanation: "标准遍历模式：while (it.hasNext()) { E x = it.next(); }"
      }
    },
    "essay-14": {
      zh: {
        stem: "一个 HashSet 的初始容量为 28、负载因子为 0.75。它在元素数量达到多少时扩容？",
        reference: "threshold = 28 × 0.75 = 21；当元素数量达到 21 时触发扩容（通常容量翻倍并 rehash）。",
        explanation: "阈值 = 容量 × 负载因子，达到阈值即扩容。"
      }
    },
    "essay-15": {
      zh: {
        stem: "给出 AVL 树使用的平衡因子公式，并说明其允许范围。",
        reference: "balance factor = height(left subtree) − height(right subtree)；\n合法取值为 −1、0、+1。\n注意：部分教材使用相反符号，答题时先声明所用约定。",
        explanation: "AVL 要求每个节点的左右子树高度差不超过 1。"
      }
    },
    "essay-16": {
      zh: {
        stem: "设 T(N) = log₂N，计算 T(16)、T(32) 和 T(256)。",
        reference: "T(16) = 4；T(32) = 5；T(256) = 8。",
        explanation: "log₂16 = 4，log₂32 = 5，log₂256 = 8。"
      }
    },
    "essay-17": {
      zh: {
        stem: "对于用数组存储的堆，分别给出 root = 1 和 root = 0 两种约定下，下标 14 的左孩子、右孩子与父结点的下标。",
        reference: "root = 1：left = 28，right = 29，parent = 7；\nroot = 0：left = 29，right = 30，parent = 6。",
        explanation: "root=1 用 2i/2i+1/i÷2；root=0 用 2i+1/2i+2/(i−1)÷2。"
      }
    },
    "essay-18": {
      zh: {
        stem: "哈希函数由哪两部分组成？",
        reference: "1) hash code：把 key 映射为一个整数；\n2) compression：把 hash code 压缩到表长 N 的范围 [0, N−1]（如取模）。",
        explanation: "先产生 hash code，再压缩成合法下标。"
      }
    },
    "essay-19": {
      zh: {
        stem: "使用线性探测法，将键 34、29、53、44、120、39、45、40 插入大小为 11 的哈希表。给出最终的表内容。",
        reference: "0: 44\n1: 34\n2: 45\n3: —\n4: —\n5: —\n6: 39\n7: 29\n8: 40\n9: 53\n10: 120\n（45 与 34 冲突后放到 2；40 与 29 冲突后放到 8）",
        explanation: "线性探测冲突时依次检查 (h+1) mod N。"
      }
    },
    "essay-20": {
      zh: {
        stem: "设 N = 11、prime = 7、key = 89。使用双散列法，列出主下标被占用后的探测位置。",
        reference: "h1 = 89 mod 11 = 1；\nh2 = 7 − (89 mod 7) = 7 − 5 = 2；\ni = 1 → (1 + 1×2) mod 11 = 3；\ni = 2 → (1 + 2×2) mod 11 = 5。\n因此探测序列为 1 → 3 → 5 → …",
        explanation: "双散列步长由第二个 hash 函数决定，可减少聚集。"
      }
    },
    "essay-21": {
      zh: {
        stem: "用伪代码写出归并排序算法，并说明其时间复杂度。",
        reference: "mergeSort(a, lo, hi):\n  if lo >= hi return\n  mid = (lo + hi) / 2\n  mergeSort(a, lo, mid)\n  mergeSort(a, mid+1, hi)\n  merge(a, lo, mid, hi)   // 合并两个有序段\n\n时间：O(n log n)；空间：O(n)。",
        explanation: "分治：不断二分，回溯时线性合并两个有序段。"
      }
    },
    "essay-22": {
      zh: {
        stem: "用伪代码写出快速排序算法，并说明其平均与最坏情况复杂度。",
        reference: "quickSort(a, lo, hi):\n  if lo >= hi return\n  p = partition(a, lo, hi)   // 选 pivot，小的放左、大的放右\n  quickSort(a, lo, p-1)\n  quickSort(a, p+1, hi)\n\n平均 O(n log n)，最坏 O(n²)（如每次 pivot 都是最值）。",
        explanation: "分治 + 原地划分；pivot 选择影响最坏情况。"
      }
    },
    "essay-partd-06": {
      zh: {
        stem: "画出 UML 类图中表示 is-a 与 isPartOf 关系的符号。",
        reference: "is-a（继承 / generalization）：空心三角形箭头，实线连接，箭头指向父类（superclass）。\n" +
          "isPartOf（整体—部分）：\n" +
          "  · 聚合 aggregation：空心菱形，菱形画在“整体”一端，另一端连“部分”。\n" +
          "  · 组合 composition：实心菱形，菱形画在“整体”一端（部分随整体销毁）。\n" +
          "要点：is-a 用三角箭头指向被继承者；isPartOf 用菱形标在整体端，空心=弱聚合、实心=强组合。",
        explanation: "is-a 是泛化（空心三角指向父类），isPartOf 是聚合/组合（菱形在整体端）。"
      }
    },
    "essay-partd-12": {
      zh: {
        stem: "引用变量可以描述为 ______。",
        reference: "引用变量是存放“对象在堆中的地址（引用）”的变量，而不是对象本身的数据。" +
          "通过它可以访问该对象的字段和方法；可被赋值为 null 表示当前不指向任何对象；多个引用变量可以指向同一个对象。",
        explanation: "引用变量保存对象地址（指针语义），对象实体存放在堆中。"
      }
    },
    "essay-mq-01": {
      zh: {
        stem: "给定序列 1 2 3 4 5 6 7，构造一棵在任意简单路径上黑高都平衡的红黑树。写出详细步骤（按 1..7 的顺序插入）。",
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
        explanation: "按插入顺序遇到 RR 做左旋、遇到红叔做变色；红结点只能出现在黑结点之间以保证黑高一致。"
      }
    },
    "essay-mq-02": {
      zh: {
        stem: "给定一棵 AVL 树：结点 78 为根，其左孩子为 50、右孩子为 88；50 的左孩子为 48、右孩子为 62；62 的左孩子为 54（54 无孩子）。计算每个结点的平衡因子，并执行适当的旋转使树恢复平衡。",
        reference: "各结点平衡因子 BF = 左子树高度 − 右子树高度（叶子高 1）：\n" +
          "  48: 0   54: 0   62: 0−1 = −1   50: 1−2 = −1   88: 0   78: 3−1 = +2\n" +
          "78 的 BF=+2（左重），其左子 50 的 BF=−1（右重）→ 属 LR 型。\n" +
          "修正：① 对 50 左旋（右子 62 上升）：62 取代 50，50 成为 62 的左子，62 原左子 54 挂到 50 的右边 → 78 的左子变为 62。\n" +
          "② 对 78 右旋（左子 62 上升）：62 升为根，78 成为 62 的右子，62 原右子树（空）挂到 78 的左边。\n" +
          "旋转后：62 为根；左子 50（左 48、右 54）；右子 78（左空、右 88）。此时所有结点 BF 均在 −1..+1，树已平衡。\n" +
          "（AI 推导答案，建议核对课件）",
        explanation: "78 左重 +2 且左子 50 右重 −1 → LR 型，先左旋 50 再右旋 78。"
      }
    },
    "essay-mq-03": {
      zh: {
        stem: "给定红黑树：30（黑）为根，左孩子 20（黑）、右孩子 40（黑）；40 有一个红色右孩子 50。先删除结点 50，再删除结点 40（以产生双黑），然后重新平衡该树。",
        reference: "① 删除 50：50 是红色叶子，直接删除，不破坏黑高。树变为 30(B){20(B), 40(B)}。\n" +
          "② 删除 40：40 是黑色叶子，删除后在其位置产生双黑（double black）。\n" +
          "  40 的兄弟是 20(B)，20 的两个孩子均为黑 nil → 属“兄弟黑且两子皆黑”情形：把兄弟 20 涂红，双黑上移到父 30。\n" +
          "  30 是根 → 直接把 30 涂黑，双黑消除。\n" +
          "最终：30(B) 为根，左子 20(R)，右子空。\n" +
          "（AI 推导答案，建议核对课件）",
        explanation: "红叶子直接删；删黑叶子产生双黑，用“兄弟黑且子皆黑→兄弟变红、上移”修复。"
      }
    },
    "essay-mq-04": {
      zh: {
        stem: "给定红黑树：30（黑）为根，左孩子 25（红）、右孩子 100（黑）；25 的左孩子为 15（黑）、右孩子为 28（黑）；28 有一个红色右孩子 29。先删除结点 29，再删除结点 28（以产生双黑），然后重新平衡该树。",
        reference: "① 删除 29：29 是红色叶子，直接删除，无影响。\n" +
          "② 删除 28：28 是黑色叶子，删除后产生双黑。28 的兄弟是 15(B)（父 25 的左子），15 的两子皆黑 nil → \n" +
          "  “兄弟黑且子皆黑”情形：兄弟 15 涂红，双黑上移到父 25。\n" +
          "  父 25 是红色 → 直接把 25 涂黑，双黑消除。\n" +
          "最终：30(B) 为根；左子 25(B)（左 15(R)、右空）；右子 100(B)。\n" +
          "（AI 推导答案，建议核对课件）",
        explanation: "删红叶子无影响；删黑叶子生双黑，兄弟黑子黑→兄弟变红上移；父为红则涂黑即修复。"
      }
    },
    "essay-mq-05": {
      zh: {
        stem: "根据树形图（x 是 y 的左孩子；子树 α、β 挂在 x 下，γ 挂在 y 下），解释 LEFT-ROTATE(T, x) 算法的每一步。",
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
        explanation: "左旋是让右孩子上升、原结点下移为左子的局部指针调整，保持 BST 中序不变。"
      }
    },
    "essay-mq-06": {
      zh: {
        stem: "使用同一张图，写出 RIGHT-ROTATE(T, y) 算法并解释每一步（x 是 y 的左孩子）。",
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
        explanation: "右旋是左旋的镜像：左孩子上升为父，原结点下移为右子。"
      }
    },
    "essay-mq-07": {
      zh: {
        stem: "叙述二叉搜索树的性质（规则）。",
        reference: "对树中任意结点 n：其左子树中所有结点的键值都小于 key(n)，其右子树中所有结点的键值都大于等于 key(n)；且左右子树本身也都是 BST。\n" +
          "形式化：∀ 结点 n、左子树结点 l、右子树结点 r，有 key(l) < key(n) ≤ key(r)（不允许重复时右端用严格不等号）。",
        explanation: "该性质保证 BST 的中序遍历得到非降序序列。"
      }
    },
    "essay-mq-08": {
      zh: {
        stem: "从二叉搜索树中删除的结点由 ______ 替代。",
        reference: "· 若被删结点有两个孩子：用其中序后继（右子树中的最小结点 / 最左结点）或中序前驱（左子树中的最大结点 / 最右结点）替换，具体取决于实现约定（本课程常用中序后继）。\n" +
          "· 若只有一个孩子：用该孩子直接顶替。\n" +
          "· 若是叶子：直接删除。",
        explanation: "用中序前驱/后继替换能保持 BST 的有序性。"
      }
    },
    "essay-mq-11": {
      zh: {
        stem: "AVL 树中平衡因子的取值范围是 ______。",
        reference: "平衡因子 = 左子树高度 − 右子树高度，其合法取值范围是 −1、0、+1。任何结点一旦超出此范围就需要通过旋转重新平衡。",
        explanation: "AVL 要求每个结点左右子树高度差绝对值不超过 1。"
      }
    },
    "essay-mq-12": {
      zh: {
        stem: "表达式 f(n) = 8n + 100 的时间复杂度是 ______。",
        reference: "O(n)。按大 O 记号舍去常数系数 8 和低阶常数项 100，只保留最高阶项 n，故为线性时间 O(n)。",
        explanation: "大 O 只保留增长最快的项并忽略常数因子。"
      }
    },
    "essay-mq-17": {
      zh: {
        stem: "给出以下嵌套循环的时间复杂度：\nfor (int i = 1; i < n; i++) {\n    for (int j = 1; j < n; j++) {\n        // constant-time work\n    }\n}",
        reference: "外层循环执行 (n−1) 次，每次内层也执行 (n−1) 次，总操作数 ≈ (n−1)² = n² − 2n + 1，故为 O(n²)。\n" +
          "补充：若内层上界是常数 c（例如 j < 5），则总次数 = c·(n−1)，复杂度降为 O(n)。",
        explanation: "两层均与 n 成正比的嵌套循环，复杂度相乘得到 O(n²)。"
      }
    },
    "essay-mq-15": {
      zh: {
        stem: "使用快速排序的划分技术，对下列列表排序，每次都取首元素作为 pivot：\n" +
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
        explanation: "快排以首元素为 pivot 划分后递归；最终有序结果与划分细节无关。"
      }
    },
    "essay-mq-16": {
      zh: {
        stem: "在给定的 BST 中（根为 7；右子树根为 115，其左孩子为 13、右孩子为 200；13 的右孩子为 20；20 的左孩子为 18、右孩子为 32；18 的左孩子为 16），若删除结点 115，则由哪个结点替代它？",
        reference: "115 有两个孩子（13 与 200），属“删除双孩子结点”情形：\n" +
          "· 用中序后继（右子树中的最小结点）替换：右子树只有 200 且无左子，故后继为 200 → 用 200 取代 115。\n" +
          "· 若采用中序前驱约定：左子树最大值为 32（13→20→32）→ 用 32 取代 115。\n" +
          "结论：按常用的中序后继方案，由 200 取代 115。\n" +
          "（AI 推导答案，建议核对课件）",
        explanation: "BST 删除双孩子结点时用中序后继（右子树最左）或中序前驱替换。"
      }
    },
    "essay-mq-18": {
      zh: {
        stem: "叙述选择排序（SelectionSort）的算法。",
        reference: "selectionSort(a[0..n-1]):\n" +
          "  for i = 0 to n-2:\n" +
          "      min = i\n" +
          "      for j = i+1 to n-1:\n" +
          "          if a[j] < a[min] then min = j\n" +
          "      swap(a[i], a[min])        // 把本轮最小值换到位置 i\n" +
          "\n" +
          "复杂度：比较次数固定为 n(n−1)/2，时间 O(n²)；空间 O(1)，原地排序；一般不稳定。",
        explanation: "每轮从未排序区选出最小元素放到已排序区末尾。"
      }
    },
    "essay-mq-19": {
      zh: {
        stem: "叙述插入排序（InsertionSort）的算法。",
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
        explanation: "逐个把当前元素插入到左侧已排序序列的正确位置。"
      }
    }
  };

  const data = StudyHub.courseData.cps2232;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
