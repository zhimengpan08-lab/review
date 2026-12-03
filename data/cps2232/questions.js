(function () {
  "use strict";

  const option = (id, text) => ({ id, text });
  const A = (text) => option("a", text);
  const B = (text) => option("b", text);
  const C = (text) => option("c", text);
  const D = (text) => option("d", text);

  StudyHub.registerCourseData("cps2232", "questions", [
    {
      id: "recursion-01", unitId: "recursion", category: "courseware",
      stem: "一个有效的递归方法最关键的两个条件是什么？",
      options: [A("至少两个 base case，并使用循环"), B("base case，以及每次调用都缩小并靠近 base case"), C("必须返回 int，并创建新数组"), D("必须有 static，并调用另一个对象")], answer: "b",
      explanation: "递归需要可直接终止的 base case，同时 recursive call 必须缩小问题。缺少任何一个都可能导致无限递归。",
      source: "Lecture 1 完整版 · p.58–59"
    },
    {
      id: "recursion-02", unitId: "recursion", category: "courseware",
      stem: "在递归二分查找中，下列哪一项属于 base case？",
      options: [A("key < middle，搜索前半部分"), B("key > middle，搜索后半部分"), C("key == middle，查找成功结束"), D("计算中间元素下标")], answer: "c",
      explanation: "匹配成功会直接结束；另一个 base case 是搜索范围耗尽。小于或大于中间值仍需递归缩小范围。",
      source: "Lecture 1 完整版 · p.70"
    },
    {
      id: "object-references-01", unitId: "object-references", category: "courseware",
      stem: "关于 Java 构造器，下列哪项正确？",
      options: [A("必须声明 void 返回类型"), B("名称与类名相同，且没有返回类型"), C("必须至少有一个参数"), D("会像普通方法一样被继承")], answer: "b",
      explanation: "构造器名与类名相同，不写任何返回类型；无参数构造器也是合法且常见的。",
      source: "Lecture 2 · p.9"
    },
    {
      id: "object-references-02", unitId: "object-references", category: "courseware",
      stem: "执行 String s = \"Java\"; s = \"HTML\"; 后发生了什么？",
      options: [A("原 Java 对象的字符被修改"), B("s 改指新的 HTML 对象，原对象可能不再被引用"), C("编译错误，String 变量不能重新赋值"), D("s 同时保存两个对象的全部内容")], answer: "b",
      explanation: "String 不可变。第二次赋值改变引用指向，而不是修改旧字符串对象的内容。",
      source: "Lecture 2 · p.14–15"
    },
    {
      id: "generics-01", unitId: "generics", category: "courseware",
      stem: "下列哪一条声明符合本讲课件中的泛型规则？",
      options: [A("ArrayList<int> list = new ArrayList<>();"), B("ArrayList<Integer> list = new ArrayList<>();"), C("ArrayList<double> list = new ArrayList<>();"), D("GenericStack<?> gs = new GenericStack<?>();")], answer: "b",
      explanation: "类型实参必须是引用类型，因此使用 Integer；基本类型 int/double 不合法，wildcard 也不能用于这种实例化。",
      source: "Lecture 3 · Slide 24, 70, 79"
    },
    {
      id: "generics-02", unitId: "generics", category: "courseware",
      stem: "若 BullDog extends Dog extends Mammal extends Animal，哪个类型不能传给 List<? super Dog> 参数？",
      options: [A("List<Animal>"), B("List<Mammal>"), C("List<Dog>"), D("List<BullDog>")], answer: "d",
      explanation: "? super Dog 接受 Dog 本身及其超类型。BullDog 是 Dog 的子类，不在下界通配符允许的方向上。",
      source: "Lecture 3 · Slide 73–74"
    },
    {
      id: "adt-01", unitId: "adt", category: "courseware",
      stem: "下列关于 ADT 的说法，哪一项最准确？",
      options: [A("必须公开内部数组或链表"), B("与 data structure 完全同义"), C("是对象/值与操作的抽象，实现细节可以隐藏"), D("只能描述 Stack 和 Queue")], answer: "c",
      explanation: "ADT 规定数据与行为，具体数据结构负责实现。接口可以把使用方式与内部实现分离。",
      source: "Lecture 4 · p.3–8"
    },
    {
      id: "adt-02", unitId: "adt", category: "courseware",
      stem: "Comparable.compareTo 或 Comparator.compare 返回负数通常表示什么？",
      options: [A("前者/第一个参数小于后者/第二个参数"), B("两个对象一定 equals"), C("比较失败并抛出异常"), D("第一个对象哈希值更小")], answer: "a",
      explanation: "负数、0、正数分别表示小于、等于、大于；它表达顺序，不直接表达 equals 或 hashCode。",
      source: "Lecture 4 · p.58–64"
    },
    {
      id: "stack-queue-01", unitId: "stack-queue", category: "courseware",
      stem: "空栈依次执行 push(4)、push(9)、pop()、push(6)、top()、pop()。top() 的返回值和最终栈内容是什么？",
      options: [A("9，(4,6)"), B("6，(4)"), C("4，()"), D("6，(4,6)")], answer: "b",
      explanation: "第一次 pop 删除 9；push(6) 后 top 返回 6 但不删除；最后 pop 删除 6，只剩 4。",
      source: "Lecture 5 · p.10, p.20–22"
    },
    {
      id: "stack-queue-02", unitId: "stack-queue", category: "courseware",
      stem: "数组栈初始 t = −1，连续 push 4 个元素后，size() 与 t 分别是多少？",
      options: [A("3 和 4"), B("4 和 4"), C("5 和 3"), D("4 和 3")], answer: "d",
      explanation: "四次 push 后 t 从 −1 增至 3；size() 返回 t+1，即 4。",
      source: "Lecture 5 · p.17–21"
    },
    {
      id: "set-map-01", unitId: "set-map", category: "courseware",
      stem: "按课件，HashSet 默认 initial capacity、load factor 与首次扩容阈值分别是多少？",
      options: [A("16、0.75、12"), B("16、0.75、16"), C("12、0.75、16"), D("16、1.0、12")], answer: "a",
      explanation: "阈值 = 容量 × load factor = 16 × 0.75 = 12。",
      source: "Lecture 6 · p.20–22"
    },
    {
      id: "set-map-02", unitId: "set-map", category: "courseware",
      stem: "关于 equals 与 hashCode 的关系，哪项正确？",
      options: [A("hashCode 相同就必定 equals"), B("equals 为 true 时 hashCode 必须相同"), C("equals 为 false 时 hashCode 必须不同"), D("二者没有任何约定")], answer: "b",
      explanation: "相等对象必须有相同哈希码；不相等对象也可能碰撞，因此反方向不成立。",
      source: "Lecture 6 · p.24"
    },
    {
      id: "list-implementations-01", unitId: "list-implementations", category: "courseware",
      stem: "MyArrayList 在索引 0 处插入一个元素，最坏时间复杂度是多少？",
      options: [A("O(1)"), B("O(log n)"), C("O(n)"), D("O(n log n)")], answer: "c",
      explanation: "前端插入需要把已有元素整体后移，移动数量随 n 线性增长。",
      source: "Lecture 7 · p.9, p.52"
    },
    {
      id: "list-implementations-02", unitId: "list-implementations", category: "courseware",
      stem: "关于链表插入/删除的 O(1)，哪项表述最严谨？",
      options: [A("任何按 index 插入都必定 O(1)"), B("已经定位到修改节点后，改变链接可为 O(1)"), C("查找第 index 个节点也为 O(1)"), D("链表不需要 head 或 tail")], answer: "b",
      explanation: "链接改变是常数成本，但从 head 定位到指定节点仍可能需要 O(n)。",
      source: "Lecture 7 · p.35, p.52–53"
    },
    {
      id: "heap-priority-queues-01", unitId: "heap-priority-queues", category: "courseware",
      stem: "在 0-based 数组堆中，索引 5 的左孩子、右孩子、父节点索引分别是什么？",
      options: [A("10、11、2"), B("10、11、3"), C("11、12、3"), D("11、12、2")], answer: "d",
      explanation: "left=2i+1=11，right=2i+2=12，parent=(i−1)/2=2（整数除法）。",
      source: "Lecture 8 · p.31–32, p.55"
    },
    {
      id: "heap-priority-queues-02", unitId: "heap-priority-queues", category: "courseware",
      stem: "从 min-heap 删除最小根节点时，正确的总体步骤是什么？",
      options: [A("左孩子补根，再 up-heap"), B("最后元素补根，删除末位，再 down-heap"), C("把根置 null，不做其他处理"), D("重新执行完整插入排序")], answer: "b",
      explanation: "最后元素补根保持完全二叉树形状，再向下与合适孩子交换恢复 heap-order。",
      source: "Lecture 8 · p.46, p.76"
    },
    {
      id: "hashing-01", unitId: "hashing", category: "courseware",
      stem: "表长 N=13，h(k)=k%13，采用 linear probing。依次插入 15、28、41、54 后，54 位于哪个下标？",
      options: [A("2"), B("4"), C("5"), D("6")], answer: "c",
      explanation: "15→2；28 冲突→3；41 冲突后→4；54 从 2 开始依次探测 3、4、5，因此落在 5。",
      source: "Lecture 9 · p.63–67"
    },
    {
      id: "hashing-02", unitId: "hashing", category: "courseware",
      stem: "为什么 linear probing 删除元素时通常使用 marked/deleted，而不是直接改回 empty？",
      options: [A("为了让 hashCode 变成正数"), B("为了保留后续查找的探测路径"), C("为了让表自动排序"), D("为了让 load factor 变成 0")], answer: "b",
      explanation: "直接置 empty 可能让之后的查找提前停止，无法找到同一探测链后方的元素。",
      source: "Lecture 9 · p.65"
    },
    {
      id: "algorithm-analysis-01", unitId: "algorithm-analysis", category: "courseware",
      stem: "算法执行语句数 f(n)=5n²+100n+7，其 Big-O 复杂度是什么？",
      options: [A("O(n)"), B("O(n²)"), C("O(n³)"), D("O(n log n)")], answer: "b",
      explanation: "忽略常数系数和低阶项，最高阶项 5n² 决定增长率，所以是 O(n²)。",
      source: "Lecture 10 · p.44–45"
    },
    {
      id: "algorithm-analysis-02", unitId: "algorithm-analysis", category: "courseware",
      stem: "外层 i 从 1 到 n，内层 j 从 1 到 i，循环体为 O(1)。总复杂度是什么？",
      options: [A("O(n)"), B("O(n log n)"), C("O(n²)"), D("O(n³)")], answer: "c",
      explanation: "总执行次数为 1+2+…+n=n(n+1)/2，忽略常数与低阶项后为 O(n²)。",
      source: "Lecture 10 · p.42, p.54"
    },
    {
      id: "sorting-01", unitId: "sorting", category: "courseware",
      stem: "对 {5,1,4,2,8} 做一趟升序 bubble sort 后，数组是什么？",
      options: [A("{1,2,4,5,8}"), B("{1,4,2,5,8}"), C("{1,4,5,2,8}"), D("{1,5,4,2,8}")], answer: "b",
      explanation: "依次交换 5/1、5/4、5/2，最后 5/8 不交换，得到 {1,4,2,5,8}。",
      source: "Lecture 11 · p.24–26"
    },
    {
      id: "sorting-02", unitId: "sorting", category: "courseware",
      stem: "课件给出的 quick sort 最坏时间复杂度是什么？",
      options: [A("O(n)"), B("O(n log n)"), C("O(n²)"), D("O(2ⁿ)")], answer: "c",
      explanation: "pivot 划分持续极不平衡时，比较次数形成等差求和，最坏为 O(n²)；平均才是 O(n log n)。",
      source: "Lecture 11 · p.70"
    },
    {
      id: "bst-avl-01", unitId: "bst-avl", category: "courseware",
      stem: "依次向空 BST 插入 50、30、70、20、40、60、80，其中序遍历结果是什么？",
      options: [A("50 30 20 40 70 60 80"), B("20 30 40 50 60 70 80"), C("20 40 30 60 80 70 50"), D("50 30 70 20 40 60 80")], answer: "b",
      explanation: "inorder 的顺序是左—根—右；对合法 BST 遍历会得到递增序列。",
      source: "Lecture 13 · p.28, p.33"
    },
    {
      id: "bst-avl-02", unitId: "bst-avl", category: "courseware",
      stem: "按课件 p.46 的 bf = height(right) − height(left)，若左子树高 3、右子树高 1，结果是什么？",
      options: [A("+2，right-heavy"), B("−2，left-heavy"), C("+2，left-heavy"), D("−2，right-heavy")], answer: "b",
      explanation: "bf=1−3=−2；按该页约定，负值表示 left-heavy。课件其他页有相反定义，做题需先确认约定。",
      source: "Lecture 13 · p.46, p.48"
    },
    {
      id: "red-black-trees-01", unitId: "red-black-trees", category: "courseware",
      stem: "下列哪一项不符合红黑树性质？",
      options: [A("根节点是黑色"), B("红节点的两个孩子都是黑色"), C("NULL 叶节点视为黑色"), D("不同根到叶路径可以有不同黑节点数")], answer: "d",
      explanation: "从任一节点到后代叶子的相关路径必须具有相同黑节点数，这就是黑高约束。",
      source: "Lecture 14 · p.6–7"
    },
    {
      id: "red-black-trees-02", unitId: "red-black-trees", category: "courseware",
      stem: "插入红节点 x 后出现连续红，且 uncle u 为红。按课件的 Case 1 应怎样处理？",
      options: [A("p 和 u 改黑，g 改红"), B("只把 x 改黑"), C("直接删除 x"), D("只旋转根节点，颜色不变")], answer: "a",
      explanation: "uncle 为红时进行 recoloring：parent 与 uncle 变黑，grandparent 变红；必要时继续向上修复。",
      source: "Lecture 14 · p.10, p.28"
    }
  ]);
})();
