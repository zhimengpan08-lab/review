(function () {
  "use strict";

  const pack = {
    "fill-01": {
      zh: {
        stem: "在接口中声明的方法只是方法头，因为 ______。",
        reference: "接口只规定“能做什么”的行为契约，不提供具体实现；实现细节由实现该接口的类负责。",
        explanation: "接口方法默认是 public abstract 的，只有签名没有方法体。"
      }
    },
    "fill-02": {
      zh: {
        stem: "______ 和 ______ 用于决定数组大小在何时可以动态翻倍。",
        reference: "capacity（容量）与 load factor（负载因子）；阈值 threshold = capacity × load factor，元素数达到阈值时扩容。",
        explanation: "动态数组/哈希表用容量与负载因子共同决定何时扩容。"
      }
    },
    "fill-03": {
      zh: {
        stem: "在 `Progression arithmeticProgress = new Progression();` 中，关键字 `new` 用于 ______。",
        reference: "在堆上为对象分配内存，并调用构造器完成初始化，最后返回该对象的引用。",
        explanation: "new 负责创建对象实例，赋值给左边的引用变量。"
      }
    },
    "fill-04": {
      zh: {
        stem: "在 `Progression arithmeticProgress = new Progression();` 中，引用变量是 ______，其声明类型是 ______。",
        reference: "引用变量是 arithmeticProgress；声明类型是 Progression（它保存对象地址，而不是对象本身）。",
        explanation: "引用变量存放对象地址，可通过它访问对象的成员。"
      }
    },
    "fill-05": {
      zh: {
        stem: "栈的操作原则是 ______。",
        reference: "LIFO（Last In, First Out，后进先出）。",
        explanation: "栈只在栈顶插入和删除，最后压入的最先弹出。"
      }
    },
    "fill-06": {
      zh: {
        stem: "在程序运行期间，堆可以描述为 ______ 内存分配。",
        reference: "dynamic memory allocation（动态内存分配）：对象在运行时按需在堆上分配。",
        explanation: "堆用于运行时动态创建对象，由垃圾回收管理。"
      }
    },
    "fill-07": {
      zh: {
        stem: "给出一个简单计算，以解释堆中的动态内存分配。",
        reference: "例如 `new int[10]` 在运行时分配 10 × 4 = 40 bytes 的连续空间；需要多少就申请多少，而不是编译期固定。",
        explanation: "关键是说明“运行时按需分配”，并给出一个具体的字节数计算。"
      }
    },
    "fill-08": {
      zh: {
        stem: "指出有界通配符的写法，并各举一个例子。",
        reference: "上界通配符 `<? extends T>`：只读，可接受 T 及其子类型；下界通配符 `<? super T>`：可写，可接受 T 及其超类型。",
        explanation: "extends 限定上界，super 限定下界；PECS 原则帮助选择。"
      }
    },
    "fill-09": {
      zh: {
        stem: "泛型是指能够 ______ 的能力。",
        reference: "用类型参数编写可复用的代码，并在编译期进行类型检查，从而避免显式强制转换和运行期类型错误。",
        explanation: "泛型把类型作为参数，提高复用性与类型安全。"
      }
    },
    "fill-10": {
      zh: {
        stem: "给定一个包含 [23, 12, 37] 的 ArrayList，执行 `add(2, 10)` 后的输出是什么？",
        reference: "[23, 12, 10, 37]。",
        explanation: "在下标 2 处插入 10，原来的 37 及其后元素后移。"
      }
    },
    "fill-11": {
      zh: {
        stem: "在 UML 类图中，实心（填充）菱形称为 ______。",
        reference: "composition（组合）。",
        explanation: "实心菱形表示强整体—部分关系。"
      }
    },
    "fill-12": {
      zh: {
        stem: "UML 类图中的实心菱形符号表示什么？",
        reference: "组合：整体与部分生命周期绑定，部分不能脱离整体独立存在（强 has-a）。",
        explanation: "组合比聚合更强，整体销毁时部分通常也销毁。"
      }
    },
    "fill-13": {
      zh: {
        stem: "在 UML 类图中，空心（空）菱形称为 ______。",
        reference: "aggregation（聚合）。",
        explanation: "空心菱形表示较弱的整体—部分关系。"
      }
    },
    "fill-14": {
      zh: {
        stem: "UML 类图中的空心菱形符号表示什么？",
        reference: "聚合：整体包含部分，但部分可以独立于整体存在（弱 has-a）。",
        explanation: "例如部门与教师：部门解散，教师仍可存在。"
      }
    },
    "fill-15": {
      zh: {
        stem: "队列按照 ______ 的原则运行。",
        reference: "FIFO（First In, First Out，先进先出）。",
        explanation: "队列从队尾入、队头出，最先进入的最先离开。"
      }
    },
    "fill-16": {
      zh: {
        stem: "队列只能在 ______ 端进行删除。",
        reference: "front（队头）。",
        explanation: "队列删除只能在 front，插入只能在 rear。"
      }
    },
    "fill-17": {
      zh: {
        stem: "在 ______ 中不存在两个元素 e1 和 e2 使得 e1.equals(e2)。",
        reference: "set（集合）。",
        explanation: "Set 的不重复性由 equals 判定。"
      }
    },
    "fill-18": {
      zh: {
        stem: "在 HashSet 构造器 `HashSet(16, 0.75f)` 中，16 是 ______。",
        reference: "initial capacity（初始容量）。",
        explanation: "16 是桶数组初始大小，0.75f 是负载因子。"
      }
    },
    "fill-19": {
      zh: {
        stem: "要从 map 中取出一个对象，应使用 ______ 方法。",
        reference: "get(key)。",
        explanation: "put(key, value) 存入，get(key) 取出对应 value。"
      }
    },
    "fill-20": {
      zh: {
        stem: "删除列表中间的元素会使后面的元素 ______。",
        reference: "向 head（前）方向移动一位，填补被删除元素留下的空位。",
        explanation: "数组实现删除后要整体前移，成本 O(n)。"
      }
    },
    "fill-21": {
      zh: {
        stem: "堆满足两个性质：______ 和 ______。",
        reference: "heap-order property（父子键值关系）与 complete binary tree / structural property（完全二叉树形状）。",
        explanation: "两者缺一不可：既要有序，也必须形状完整。"
      }
    },
    "fill-22": {
      zh: {
        stem: "______ 性质决定了堆的形状。",
        reference: "complete binary tree（完全二叉树 / structural property）。",
        explanation: "完全二叉树保证堆可以用数组紧凑存储。"
      }
    },
    "fill-23": {
      zh: {
        stem: "列举四种哈希技术。",
        reference: "Division（除余法）、Mid-square（平方取中）、Extraction（抽取法）、Folding（折叠法，含 shift / boundary folding）。",
        explanation: "这四种是课件列出的常见 hash function 构造方法。"
      }
    },
    "fill-mq-01": {
      zh: {
        stem: "O(nlogn) 时间复杂度称为 __________。",
        reference: "linearithmic（线性对数）时间，即 O(n log n)。",
        explanation: "n log n 介于线性与平方之间，通常来自「每层 O(n) × log n 层」的分治算法。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-02": {
      zh: {
        stem: "快速排序算法的最坏情况时间复杂度是 __________。",
        reference: "O(n²)（平方时间）。",
        explanation: "当每次选到的 pivot 都是最大或最小元素时，划分极不平衡，退化为 n 层、每层 O(n)。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-03": {
      zh: {
        stem: "时间复杂度 O(2ⁿ) 适用于 __________ 问题。",
        reference: "exponential（指数）问题，例如朴素递归求 Fibonacci。",
        explanation: "输入每增加 1，工作量翻倍，调用树节点数呈指数增长。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-04": {
      zh: {
        stem: "在红黑树中，每个新插入的节点总是 __________ 颜色。",
        reference: "red（红色）。",
        explanation: "新节点先染红，再通过重新着色与旋转修复红-红冲突，以维持黑高平衡。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-05": {
      zh: {
        stem: "确定队列中元素个数的公式是 __________。",
        reference: "size = (rear − front + N) % N（front 指向队头元素、rear 指向队尾元素、N 为数组容量）。",
        explanation: "环形数组用取模把 rear 落后于 front 的情况折算回非负元素个数。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-07": {
      zh: {
        stem: "二叉搜索树的性质（规则）可表述为 __________。",
        reference: "对任意节点，左子树所有键 < 该节点键 ≤ 右子树所有键（∀ parent: leftChild < parent ≤ rightChild）。",
        explanation: "BST 的有序性使查找可以每层排除一半子树。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-08": {
      zh: {
        stem: "从二叉搜索树中删除的节点由 __________ 替代。",
        reference: "其中序后继（in-order successor，右子树中的最小节点）；只有一个孩子时由该孩子替代。",
        explanation: "用后继填补可保持中序序列不变，从而维持 BST 性质。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-09": {
      zh: {
        stem: "从堆中删除的节点由 __________ 替代。",
        reference: "the last node（堆的最后一个节点）。",
        explanation: "删除堆顶后把最后节点移到根，再向下堆化，以保持完全二叉树形状。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-10": {
      zh: {
        stem: "在 AVL 树中，平衡因子公式为 __________。",
        reference: "BF(node) = height(left subtree) − height(right subtree)。",
        explanation: "AVL 用左右子树高度差衡量平衡，绝对值超过 1 就旋转。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-11": {
      zh: {
        stem: "AVL 中平衡因子的取值范围是 __________。",
        reference: "−1 ≤ BF ≤ +1（即 {−1, 0, +1}）。",
        explanation: "AVL 要求每个节点左右子树高度差不超过 1。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-12": {
      zh: {
        stem: "给定 i) n = 16、ii) n = 32、iii) n = 256，时间复杂度 T(N) = log2 n 分别为 __________。",
        reference: "i) 4；ii) 5；iii) 8。",
        explanation: "2⁴ = 16、2⁵ = 32、2⁸ = 256，故 log₂n 分别为 4、5、8。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-13": {
      zh: {
        stem: "表达式 f(n) = 8n + 100 的时间复杂度是 __________。",
        reference: "O(n)（线性时间）。",
        explanation: "大 O 记号忽略常数系数与低阶项，只保留增长最快的 n。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-14": {
      zh: {
        stem: "下列嵌套循环的时间复杂度是 __________。for(int i = 1; i < list.length; i++) { for(int i = 1; i < list.length; i++) { } }",
        reference: "O(n²)（平方时间）。",
        explanation: "两层循环各执行 n−1 次，总操作数约 n²；题干两层都写 i 是原题笔误，不影响复杂度结论。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-15": {
      zh: {
        stem: "给定 0 ≤ i ≤ n，根下标 i = 1；若某节点位于下标 i = 14，则左孩子下标为 __________，右孩子下标为 __________，父节点下标为 __________。",
        reference: "left = 28，right = 29，parent = 7。",
        explanation: "根下标为 1 时，孩子为 2i 与 2i+1，双亲为 ⌊i/2⌋。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-16": {
      zh: {
        stem: "给定 0 ≤ i ≤ n，根下标 i = 0；若某节点位于下标 i = 14，则左孩子下标为 __________，右孩子下标为 __________，父节点下标为 __________。",
        reference: "left = 29，right = 30，parent = 6。",
        explanation: "根下标为 0 时，孩子为 2i+1 与 2i+2，双亲为 ⌊(i−1)/2⌋。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-17": {
      zh: {
        stem: "哈希函数由 __________ 和 __________ 两部分组成。",
        reference: "hash code（哈希码）与 compression function（压缩函数）。",
        explanation: "先由键产生整数哈希码，再压缩映射到 [0, N−1] 的桶下标。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-18": {
      zh: {
        stem: "前九千个数之和是 __________。",
        reference: "40,504,500（9000 × 9001 / 2）。",
        explanation: "等差数列求和 n(n+1)/2，代入 n = 9000 得 40,504,500。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-19": {
      zh: {
        stem: "给定下列 AVL 树（根为 60；左孩子 55 带子节点 45；右孩子 100 带子节点 67 和 107；67 带子节点 87）：i) 节点 100 的高度为 __________；ii) 节点 60 的平衡因子为 __________；iii) 由于该平衡因子，节点 60 __________ 重。",
        reference: "i) 2（按边数计，叶节点高度为 0）；ii) −1；iii) right heavy（右重）。",
        explanation: "100→67→87 最长路径为 2 条边；60 的左高 1、右高 2，BF = 1 − 2 = −1，故右子树更重但仍在 AVL 允许范围内。（AI 推导答案，建议核对）"
      }
    },
    "fill-mq-06": {
      zh: {
        stem: "给定下面的队列，套用元素个数公式；该队列有 __________ 个元素。（队列内容：4 | 11 | −1）",
        reference: "3 个元素（4、11、−1）。",
        explanation: "队列中可见三个有效元素，按 (rear − front + N) % N 计算得 3。（AI 推导答案，建议核对）"
      }
    }
  };

  const data = StudyHub.courseData.cps2232;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
