(function () {
  "use strict";

  // Stud_Bank.pdf Part C 填空原题，作答后自评对错。
  const extra = [
    {
      id: "fill-01", unitId: "adt", category: "instructor", type: "short",
      stem: "Methods declared in interfaces are just method headers because ______.",
      reference: "接口只规定“能做什么”的行为契约，不提供具体实现；实现细节由实现该接口的类负责。",
      explanation: "接口方法默认是 public abstract 的，只有签名没有方法体。",
      source: "Stud_Bank.pdf · p.9 Part C Q1"
    },
    {
      id: "fill-02", unitId: "list-implementations", category: "instructor", type: "short",
      stem: "______ and ______ are used to determine at what point the size of an array can be doubled dynamically.",
      reference: "capacity（容量）与 load factor（负载因子）；阈值 threshold = capacity × load factor，元素数达到阈值时扩容。",
      explanation: "动态数组/哈希表用容量与负载因子共同决定何时扩容。",
      source: "Stud_Bank.pdf · p.9 Part C Q2"
    },
    {
      id: "fill-03", unitId: "object-references", category: "instructor", type: "short",
      stem: "In `Progression arithmeticProgress = new Progression();`, the keyword `new` is used to ______.",
      reference: "在堆上为对象分配内存，并调用构造器完成初始化，最后返回该对象的引用。",
      explanation: "new 负责创建对象实例，赋值给左边的引用变量。",
      source: "Stud_Bank.pdf · p.9 Part C Q3"
    },
    {
      id: "fill-04", unitId: "object-references", category: "instructor", type: "short",
      stem: "In `Progression arithmeticProgress = new Progression();`, the reference variable is ______, and its declared type is ______.",
      reference: "引用变量是 arithmeticProgress；声明类型是 Progression（它保存对象地址，而不是对象本身）。",
      explanation: "引用变量存放对象地址，可通过它访问对象的成员。",
      source: "Stud_Bank.pdf · p.9 Part C Q4"
    },
    {
      id: "fill-05", unitId: "stack-queue", category: "instructor", type: "short",
      stem: "The principle of stack operation is ______.",
      reference: "LIFO（Last In, First Out，后进先出）。",
      explanation: "栈只在栈顶插入和删除，最后压入的最先弹出。",
      source: "Stud_Bank.pdf · p.9 Part C Q5"
    },
    {
      id: "fill-06", unitId: "object-references", category: "instructor", type: "short",
      stem: "During program execution, a heap could be described as ______ memory allocation.",
      reference: "dynamic memory allocation（动态内存分配）：对象在运行时按需在堆上分配。",
      explanation: "堆用于运行时动态创建对象，由垃圾回收管理。",
      source: "Stud_Bank.pdf · p.9 Part C Q6"
    },
    {
      id: "fill-07", unitId: "object-references", category: "instructor", type: "short",
      stem: "Give a simple calculation to explain dynamic memory allocation in the heap.",
      reference: "例如 `new int[10]` 在运行时分配 10 × 4 = 40 bytes 的连续空间；需要多少就申请多少，而不是编译期固定。",
      explanation: "关键是说明“运行时按需分配”，并给出一个具体的字节数计算。",
      source: "Stud_Bank.pdf · p.9 Part C Q7"
    },
    {
      id: "fill-08", unitId: "generics", category: "instructor", type: "short",
      stem: "Identify the bounded wildcard notations and give an example of each.",
      reference: "上界通配符 `<? extends T>`：只读，可接受 T 及其子类型；下界通配符 `<? super T>`：可写，可接受 T 及其超类型。",
      explanation: "extends 限定上界，super 限定下界；PECS 原则帮助选择。",
      source: "Stud_Bank.pdf · p.9 Part C Q8"
    },
    {
      id: "fill-09", unitId: "generics", category: "instructor", type: "short",
      stem: "Generics is the capability to ______.",
      reference: "用类型参数编写可复用的代码，并在编译期进行类型检查，从而避免显式强制转换和运行期类型错误。",
      explanation: "泛型把类型作为参数，提高复用性与类型安全。",
      source: "Stud_Bank.pdf · p.9 Part C Q9"
    },
    {
      id: "fill-10", unitId: "list-implementations", category: "instructor", type: "short",
      stem: "Given an ArrayList containing [23, 12, 37], what is the output after `add(2, 10)`?",
      reference: "[23, 12, 10, 37]。",
      explanation: "在下标 2 处插入 10，原来的 37 及其后元素后移。",
      source: "Stud_Bank.pdf · p.9 Part C Q10"
    },
    {
      id: "fill-11", unitId: "adt", category: "instructor", type: "short",
      stem: "In a UML class diagram, a filled (solid) diamond is known as ______.",
      reference: "composition（组合）。",
      explanation: "实心菱形表示强整体—部分关系。",
      source: "Stud_Bank.pdf · p.9 Part C Q11"
    },
    {
      id: "fill-12", unitId: "adt", category: "instructor", type: "short",
      stem: "What does the filled diamond symbol mean in a UML class diagram?",
      reference: "组合：整体与部分生命周期绑定，部分不能脱离整体独立存在（强 has-a）。",
      explanation: "组合比聚合更强，整体销毁时部分通常也销毁。",
      source: "Stud_Bank.pdf · p.9 Part C Q12"
    },
    {
      id: "fill-13", unitId: "adt", category: "instructor", type: "short",
      stem: "In a UML class diagram, a hollow (empty) diamond is known as ______.",
      reference: "aggregation（聚合）。",
      explanation: "空心菱形表示较弱的整体—部分关系。",
      source: "Stud_Bank.pdf · p.9 Part C Q13"
    },
    {
      id: "fill-14", unitId: "adt", category: "instructor", type: "short",
      stem: "What does the hollow diamond symbol mean in a UML class diagram?",
      reference: "聚合：整体包含部分，但部分可以独立于整体存在（弱 has-a）。",
      explanation: "例如部门与教师：部门解散，教师仍可存在。",
      source: "Stud_Bank.pdf · p.9 Part C Q14"
    },
    {
      id: "fill-15", unitId: "stack-queue", category: "instructor", type: "short",
      stem: "Queues operate on the principle of a ______.",
      reference: "FIFO（First In, First Out，先进先出）。",
      explanation: "队列从队尾入、队头出，最先进入的最先离开。",
      source: "Stud_Bank.pdf · p.9 Part C Q15"
    },
    {
      id: "fill-16", unitId: "stack-queue", category: "instructor", type: "short",
      stem: "Deletion is only possible at the ______ end of a queue.",
      reference: "front（队头）。",
      explanation: "队列删除只能在 front，插入只能在 rear。",
      source: "Stud_Bank.pdf · p.9 Part C Q16"
    },
    {
      id: "fill-17", unitId: "set-map", category: "instructor", type: "short",
      stem: "No two elements e1 and e2 in a ______ such that e1.equals(e2).",
      reference: "set（集合）。",
      explanation: "Set 的不重复性由 equals 判定。",
      source: "Stud_Bank.pdf · p.10 Part C Q17"
    },
    {
      id: "fill-18", unitId: "set-map", category: "instructor", type: "short",
      stem: "In the HashSet constructor `HashSet(16, 0.75f)`, 16 is the ______.",
      reference: "initial capacity（初始容量）。",
      explanation: "16 是桶数组初始大小，0.75f 是负载因子。",
      source: "Stud_Bank.pdf · p.10 Part C Q18"
    },
    {
      id: "fill-19", unitId: "set-map", category: "instructor", type: "short",
      stem: "To retrieve an object from a map, you use the ______ method.",
      reference: "get(key)。",
      explanation: "put(key, value) 存入，get(key) 取出对应 value。",
      source: "Stud_Bank.pdf · p.10 Part C Q19"
    },
    {
      id: "fill-20", unitId: "list-implementations", category: "instructor", type: "short",
      stem: "Deleting an element in the middle of a list shifts the following elements ______.",
      reference: "向 head（前）方向移动一位，填补被删除元素留下的空位。",
      explanation: "数组实现删除后要整体前移，成本 O(n)。",
      source: "Stud_Bank.pdf · p.10 Part C Q20"
    },
    {
      id: "fill-21", unitId: "heap-priority-queues", category: "instructor", type: "short",
      stem: "A heap satisfies two properties: ______ and ______.",
      reference: "heap-order property（父子键值关系）与 complete binary tree / structural property（完全二叉树形状）。",
      explanation: "两者缺一不可：既要有序，也必须形状完整。",
      source: "Stud_Bank.pdf · p.10 Part C Q21"
    },
    {
      id: "fill-22", unitId: "heap-priority-queues", category: "instructor", type: "short",
      stem: "The ______ property defines the shape of a heap.",
      reference: "complete binary tree（完全二叉树 / structural property）。",
      explanation: "完全二叉树保证堆可以用数组紧凑存储。",
      source: "Stud_Bank.pdf · p.10 Part C Q22"
    },
    {
      id: "fill-23", unitId: "hashing", category: "instructor", type: "short",
      stem: "Name four hashing techniques.",
      reference: "Division（除余法）、Mid-square（平方取中）、Extraction（抽取法）、Folding（折叠法，含 shift / boundary folding）。",
      explanation: "这四种是课件列出的常见 hash function 构造方法。",
      source: "Stud_Bank.pdf · p.10 Part C Q23"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
