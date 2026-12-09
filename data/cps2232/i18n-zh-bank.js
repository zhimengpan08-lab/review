(function () {
  "use strict";

  const pack = {
    "bank-tf-01": {
      zh: {
        stem: "在红黑树中，从任一节点到其后代叶节点的每条简单路径都包含相同数目的黑节点。",
        options: { a: "正确", b: "错误" },
        explanation: "这是红黑树的 black-height 性质。"
      }
    },
    "bank-tf-02": {
      zh: {
        stem: "在红黑树中，两个相邻的节点可以是红色。",
        options: { a: "正确", b: "错误" },
        explanation: "红节点的孩子必须是黑色，不能出现连续两个红节点。"
      }
    },
    "bank-tf-03": {
      zh: {
        stem: "公式 ∀parentNode(n) → leftChild(l) < parentNode(n) ≤ rightChild(r) 描述了含重复元素的二叉搜索树中节点的顺序关系。",
        options: { a: "正确", b: "错误" },
        explanation: "左子树更小，右子树大于或等于父节点，因此重复元素放在右侧。"
      }
    },
    "bank-tf-04": {
      zh: {
        stem: "Lambda 表达式可用于实现函数式接口（functional interface）。",
        options: { a: "正确", b: "错误" },
        explanation: "函数式接口只有一个抽象方法，可以直接用 lambda 实现。"
      }
    },
    "bank-tf-05": {
      zh: {
        stem: "如果一个列表已经有序，查找搜索键的最佳策略是线性查找。",
        options: { a: "正确", b: "错误" },
        explanation: "有序表应使用二分查找，O(log n) 优于线性查找的 O(n)。"
      }
    },
    "bank-tf-06": {
      zh: {
        stem: "对于位于列表下标 N-1 处的搜索键，用线性查找算法比用二分查找检索得更快。",
        options: { a: "正确", b: "错误" },
        explanation: "线性查找最坏要比较 N 次，二分查找只需 O(log n) 次，因此二分更快。"
      }
    },
    "bank-tf-07": {
      zh: {
        stem: "HashMap 是一种有序的数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "HashMap 不保证任何遍历顺序。"
      }
    },
    "bank-tf-08": {
      zh: {
        stem: "LinkedHashMap 是一种输出遵循插入顺序的数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "默认情况下 LinkedHashMap 维护插入顺序。"
      }
    },
    "bank-tf-09": {
      zh: {
        stem: "LinkedHashSet 的输出不遵循插入顺序。",
        options: { a: "正确", b: "错误" },
        explanation: "LinkedHashSet 正是通过链表维护插入顺序。"
      }
    },
    "bank-tf-10": {
      zh: {
        stem: "TreeMap 是一种按键升序输出元素的有序数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "TreeMap 按键的自然顺序升序输出。"
      }
    },
    "bank-mc-01": {
      zh: {
        stem: "关于红黑树，下列说法中不正确的是？",
        options: {
          a: "每个插入的节点都是红色节点。",
          b: "根节点始终是黑色节点。",
          c: "如果任意两个连续节点都是红色，则违反性质，并且树是平衡的。",
          d: "以上都不对"
        },
        explanation: "连续红节点是违反性质，需要修复；“and the tree is balanced”这一说法错误。"
      }
    },
    "bank-mc-02": {
      zh: {
        stem: "下列哪一项用于创建有序的数据结构。",
        options: { a: "HashMap", b: "HashSet", c: "LinkedHashMap", d: "TreeMap" },
        explanation: "TreeMap 按键排序；LinkedHashMap 只保证插入顺序。"
      }
    },
    "bank-mc-03": {
      zh: {
        stem: "在构造语句 LinkedHashMap(16, 0.75f) 中，16 和 0.75f 分别称为 ________ 和 ________。",
        options: {
          a: "键值对（Key and value pair）",
          b: "初始容量（initialCapacity）和负载因子（loadfactor）",
          c: "数据与操作",
          d: "对象与地址"
        },
        explanation: "16 为初始容量，0.75f 为负载因子。"
      }
    },
    "bank-mc-04": {
      zh: {
        stem: "下列数据结构中，哪一种允许重复元素。",
        options: { a: "HashSet", b: "HashMap", c: "LinkedHashSet", d: "Set" },
        explanation: "Set 家族不允许重复元素；HashMap 的 value 可以重复。"
      }
    },
    "bank-mc-05": {
      zh: {
        stem: "下列哪一项不是有序集合（sorted set）。",
        options: { a: "SortedSet", b: "LinkedList", c: "TreeSet", d: "以上都不是" },
        explanation: "LinkedList 不是排序集合，只是有序列表（按位置）。"
      }
    },
    "bank-mc-06": {
      zh: {
        stem: "给定 `public static void print(Object[] list)`，选项中哪一条说法是不正确的？",
        options: {
          a: "没有指定目标对象。",
          b: "当列表类型不一致时容易出错。",
          c: "接受包括基本类型在内的所有类型。",
          d: "只接受对象类型。"
        },
        explanation: "Object[] 无法接收 int[] 等基本类型数组，因此“包含基本类型”不正确。"
      }
    },
    "bank-mc-07": {
      zh: {
        stem: "下列关于 generic 构造器的程序语句中，不正确的是？",
        options: {
          a: "new GenericStack<T>( )",
          b: "new GenericStack( )",
          c: "new GenericStack<String>( )",
          d: "new GenericStack<Number>( )"
        },
        explanation: "不能在实例化表达式中使用类型参数 T。"
      }
    },
    "bank-mc-08": {
      zh: {
        stem: "关于二叉堆的关系性质，下列说法正确的是？",
        options: {
          a: "∀v ≠ root → key(v) ≅ key(parent(v))",
          b: "∀v ≠ root → key(v) ≥ key(parent(v))",
          c: "∀v ≠ root → key(v) < key(parent(v))",
          d: "∀v ≠ root → key(v) > key(parent(v))"
        },
        explanation: "最小堆要求每个节点不小于其父节点；最大堆方向相反。"
      }
    },
    "bank-mc-09": {
      zh: {
        stem: "下列哪一项满足 BST 性质？",
        options: {
          a: "∀parent → lChild > Parent ≤ rChild",
          b: "∀parent → lChild ≥ Parent ≥ rChild",
          c: "∀parent → lChild < Parent ≤ rChild",
          d: "∀parent → lChild ≥ Parent ≤ rChild"
        },
        explanation: "BST 要求左子树小于父节点，右子树大于或等于父节点（允许重复时）。"
      }
    },
    "bank-mc-10": {
      zh: {
        stem: "下列哪一项不是 hashing 技术。",
        options: {
          a: "平方取中（Mid square）",
          b: "均方（Mean square）",
          c: "抽取（Extraction）",
          d: "除法（Division）"
        },
        explanation: "常见方法为 mid-square、extraction、division；没有 mean square。"
      }
    },
    "bank-mc-11": {
      zh: {
        stem: "对于数组大小 N = 11，使用 Shift Folding 求 key 1642811509 的下标为 ________。",
        options: { a: "10", b: "11", c: "3", d: "9" },
        explanation: "两位一组求和：16+42+81+15+09 = 163，163 mod 11 = 9。"
      }
    },
    "bank-mc-12": {
      zh: {
        stem: "对于数组大小 N = 11，使用 Boundary Folding 求 key 123456789 的下标为 ________。",
        options: { a: "7", b: "3", c: "6", d: "4" },
        explanation: "三位一组并反转交替组：123 + 654 + 789 = 1566，1566 mod 11 = 4。"
      }
    },
    "bank-mc-13": {
      zh: {
        stem: "移位表达式 67 >> 4 的结果是 ________。",
        options: { a: "1", b: "2", c: "4", d: "8" },
        explanation: "右移 4 位相当于整除 16，67 / 16 = 4。"
      }
    },
    "bank-mc-14": {
      zh: {
        stem: "移位表达式 87 >> 4 的结果是 ________。",
        options: { a: "5", b: "3", c: "4", d: "8" },
        explanation: "87 / 16 = 5（整数除法）。"
      }
    },
    "bank-mc-15": {
      zh: {
        stem: "下列哪一项利用高度来平衡树。",
        options: { a: "红黑树（Red-black trees）", b: "二叉搜索树（Binary search trees）", c: "AVL 树", d: "priority heap" },
        explanation: "AVL 通过节点高度差（平衡因子）判断并旋转。"
      }
    },
    "bank-mc-16": {
      zh: {
        stem: "下列哪一项利用颜色来平衡树。",
        options: { a: "二叉搜索树（Binary search tree）", b: "AVL", c: "堆（Heaps）", d: "红黑树（Red-black trees）" },
        explanation: "红黑树用节点颜色约束近似平衡。"
      }
    },
    "bank-mc-pb-05": {
      zh: {
        stem: "下列哪一项被称为无界 generic 通配符（unbounded generic wildcard）？",
        options: {
          a: "< ? super E >",
          b: "< ? extends E >",
          c: "< E extends Object >",
          d: "< Object extends E >"
        },
        explanation: "无界通配符 `<?>` 等价于 `<? extends Object>`；四个选项中只有 <E extends Object> 表示未加实际约束（默认上界为 Object）。严格来说 <?> 才是无界通配符，本题选项设置并不严谨。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-pb-07": {
      zh: {
        stem: "下列哪一项不是二叉堆？",
        options: { a: "图 a", b: "图 b", c: "图 c", d: "图 d" },
        explanation: "图 d 中节点 13 只有右孩子 9、缺少左孩子，按层序索引 3 空缺却出现索引 4/5 的节点，不满足完全二叉树（堆的形状性质）；其余三棵既是完全二叉树又满足最大堆堆序。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-pb-16": {
      zh: {
        stem: "关于红黑树的性质，下列说法中不正确的是？",
        options: {
          a: "每个节点要么是红色，要么是黑色。",
          b: "每个叶节点都是红色。",
          c: "如果一个节点是红色，那么它的两个子节点都是黑色。",
          d: "以上都不对"
        },
        explanation: "红黑树的叶子（NIL）必须是黑色，不可能为红；其余两项都是红黑树性质，因此 D 也不成立。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-06": {
      zh: {
        stem: "Map<K, V> 数据结构允许重复的 value。",
        options: { a: "正确", b: "错误" },
        explanation: "key 唯一但 value 可以重复，不同 key 可映射到相同 value。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-08": {
      zh: {
        stem: "LinkedHashMap( ) 构造语句用于创建一个按插入顺序输出的 Map。",
        options: { a: "正确", b: "错误" },
        explanation: "无参构造器使用默认容量与负载因子，并按插入顺序维护条目。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-09": {
      zh: {
        stem: "递归方法在计算上比迭代技术更高效。",
        options: { a: "正确", b: "错误" },
        explanation: "递归有方法调用与调用栈开销，通常比等价的迭代实现更慢、更耗内存；迭代一般效率更高。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-10": {
      zh: {
        stem: "在 heap 数据结构中，插入元素时会发生 down heap bubbling。",
        options: { a: "正确", b: "错误" },
        explanation: "插入新元素放在末尾后需要上浮（up-heap / sift-up）；下沉（down-heap）发生在删除堆顶之后。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-11": {
      zh: {
        stem: "在 heap 数据结构中，删除元素时会发生 down heap bubbling。",
        options: { a: "正确", b: "错误" },
        explanation: "删除堆顶后把最后一个节点移到根部，再向下与较大（或较小）孩子交换，即 down-heap。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-12": {
      zh: {
        stem: "一个对象总是引用它的类。",
        options: { a: "正确", b: "错误" },
        explanation: "每个对象都保存指向其运行时类元数据的引用，可通过 getClass() 取得。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-13": {
      zh: {
        stem: "接口可以多继承，而（抽象）类只能单类继承。",
        options: { a: "正确", b: "错误" },
        explanation: "正确：一个接口可以 extends 多个接口，而一个类只能 extends 一个父类。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-14": {
      zh: {
        stem: "对于位于列表下标 N-1 处的搜索键，用二分查找比用线性查找算法检索得更快。",
        options: { a: "正确", b: "错误" },
        explanation: "二分查找最坏 O(log n)，线性查找最坏 O(n)；即使目标在尾部，二分仍更快。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-15": {
      zh: {
        stem: "LinkedHashMap(16, 0.75f, true) 构造语句用于创建一个按最近访问顺序输出的 Map。",
        options: { a: "正确", b: "错误" },
        explanation: "三参构造器第三个参数 accessOrder = true 时，按最近访问顺序（LRU 风格）维护条目。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-16": {
      zh: {
        stem: "在 heap 中，任何被删除的节点都由最后一个节点替代。",
        options: { a: "正确", b: "错误" },
        explanation: "堆删除时把最后一个节点移到被删位置，再做上浮/下沉恢复堆序。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-tf-mq-20": {
      zh: {
        stem: "map.keySet() 返回 map 中 values 的集合（set）。",
        options: { a: "正确", b: "错误" },
        explanation: "keySet() 返回所有 key 组成的 Set；要取 values 应调用 values()。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-01": {
      zh: {
        stem: "在 RB 树中，如果插入节点 x 的叔叔节点 u 是红色，则执行 _______________",
        options: {
          a: "旋转树并交换颜色",
          b: "交换 g 与 p、u 两者的颜色",
          c: "交换 g 与 p 的颜色",
          d: "交换 u 与 x 的颜色"
        },
        explanation: "Lecture 14 课件 Case 1：uncle 为红时把 p 与 u 染黑、g 染红，即交换 g 与 p、u 的颜色。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-02": {
      zh: {
        stem: "按约定，下列哪一项是 Queue ADT 的方法。",
        options: { a: "pop( )", b: "push( )", c: "enque( )", d: "add( )" },
        explanation: "课程约定队列用 enqueue 入队、dequeue 出队；push/pop 属于栈 ADT。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-03": {
      zh: {
        stem: "按约定，下列哪一项是 stack ADT 的方法。",
        options: { a: "pop( )", b: "deque( )", c: "enque( )", d: "add( )" },
        explanation: "栈的约定操作是 push 入栈、pop 出栈；dequeue/enqueue 属于队列。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-04": {
      zh: {
        stem: "在 RB 树中，如果插入节点 x 的叔叔节点 u 为黑色且处于 RR 情形，则执行 _________",
        options: {
          a: "右旋 g 并交换 g 与 p 的颜色",
          b: "右旋 g 并交换 g 与 u 的颜色",
          c: "左旋 g 并交换 g 与 p 的颜色",
          d: "左旋 g 并交换 g 与 x 的颜色"
        },
        explanation: "Lecture 14 课件 Case 3(b)：RR 时左旋祖父 g，并交换 g 与 p 的颜色。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-05": {
      zh: {
        stem: "下列哪一项是已排序的数据结构。",
        options: { a: "HashSet", b: "LinkedList", c: "TreeSet", d: "HashMap" },
        explanation: "TreeSet 基于红黑树，按自然顺序或 Comparator 有序；HashSet/HashMap 无序。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-07": {
      zh: {
        stem: "在 RB 树中，case 2a 是 __________________",
        options: { a: "RR", b: "LL", c: "RL", d: "LR" },
        explanation: "Lecture 14 课件 Case 2(a)：uncle 为黑且父节点 p 为左孩子、x 为右孩子，即 LR，先左旋 p 转为 LL。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-08": {
      zh: {
        stem: "在 RB 树中，如果我们插入节点 x 后出现 RL 情形；那么我们接着旋转 ____________",
        options: { a: "g(x)", b: "p(x)", c: "u(x)", d: "x" },
        explanation: "Lecture 14 课件 Case 2(b)：RL 时先右旋父节点 p，再按 RR 处理。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-09": {
      zh: {
        stem: "在 AVL 树中，使用 _____________ 来平衡树。",
        options: { a: "节点颜色", b: "节点平衡因子", c: "节点高度", d: "节点深度" },
        explanation: "AVL 通过每个节点的平衡因子（右子树高 − 左子树高）判断是否失衡并旋转；平衡因子由高度计算而来。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-10": {
      zh: {
        stem: "在 RB 树的 LL 情形中，我们旋转节点 _____________",
        options: { a: "g", b: "p", c: "u", d: "x" },
        explanation: "Lecture 14 课件 Case 3(a)：LL 时右旋祖父节点 g，并交换 g 与 p 的颜色。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-11": {
      zh: {
        stem: "如果一个节点的 leftChild 和 rightChild 由 2i + 1 和 2i + 2 计算，则求节点 i 的父节点的公式为 ______________",
        options: { a: "(i+2)/2", b: "i/2", c: "(i+1)/2", d: "(i-1)/2" },
        explanation: "0 基下标时孩子为 2i+1、2i+2，反解得到 parent = (i-1)/2（整数除法）。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-12": {
      zh: {
        stem: "在 heap 中，如果一个节点被删除，则由 __________ 替代被删除的节点",
        options: { a: "根节点（root node）", b: "leftChild", c: "最后一个节点（last node）", d: "rightChild" },
        explanation: "删除堆顶时先把最后一个节点移到根位置，再下沉调整以恢复堆序。（AI 推导答案，建议核对课件）"
      }
    },
    "bank-mc-mq-13": {
      zh: {
        stem: "如果一个节点的 leftChild 和 rightChild 由 2i 和 2i + 1 计算，则求节点 i 的父节点的公式为 _______________",
        options: { a: "(i+2)/2", b: "i/2", c: "(i+1)/2", d: "(i-1)/2" },
        explanation: "1 基下标（根为 1）时孩子为 2i、2i+1，反解得到 parent = i/2（整数除法）。（AI 推导答案，建议核对课件）"
      }
    }
  };

  const data = StudyHub.courseData.cps2232;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
