(function () {
  "use strict";

  StudyHub.registerCourseData("cps2232", "units", [
    {
      id: "recursion",
      number: "01",
      title: "递归",
      englishTitle: "Recursion",
      lecture: "Lecture 1",
      chapter: "Chapter 18",
      summary: "把大问题分解为同构的小问题，用 base case 终止，并理解调用栈与递归开销。",
      source: "Lecture 1_CPS2232_Unit1_Recursion Ch18.pdf",
      sourceNote: "Part 1 的 28 页与完整版前 28 页逐页相同，已去重合并。",
      sections: [
        {
          title: "递归的两个必要条件",
          source: "完整版 p.16–17, p.58–59",
          points: [
            "递归是方法调用自身并更新数据；它提供了 for / while 之外的重复控制方式。",
            "base case 是可以直接回答的最简单情形，用来停止递归。",
            "每次 recursive call 都必须缩小原问题，使输入更接近 base case；只有自调用而没有收敛并不构成有效递归。"
          ],
          code: {
            label: "打印 n 次：times == 0 是隐含的 base case",
            language: "java",
            content: "public static void nPrintln(String message, int times) {\n    if (times >= 1) {\n        System.out.println(message);\n        nPrintln(message, times - 1);\n    }\n}"
          }
        },
        {
          title: "阶乘与 method-call stack",
          source: "完整版 p.22–26, p.30–41",
          points: [
            "factorial(0) = 1；n > 0 时，factorial(n) = n × factorial(n − 1)。",
            "调用发生时逐层 push 栈帧，返回时按 LIFO 逐层 pop；每层保存自己的参数与局部变量。",
            "factorial(4) 先展开到 factorial(0)，再从 1 开始逐层乘回 24。"
          ],
          code: {
            label: "阶乘的递归关系",
            language: "text",
            content: "factorial(0) = 1\nfactorial(n) = n * factorial(n - 1), n > 0"
          }
        },
        {
          title: "Fibonacci：重复计算与 bottom-up",
          source: "完整版 p.46–54",
          points: [
            "F(0)=0，F(1)=1，F(n)=F(n−1)+F(n−2)。",
            "朴素的 top-down 递归会反复计算相同子问题，调用树呈指数增长。",
            "bottom-up 动态规划从 F(0)、F(1) 向后计算，把本例降到 O(n)。",
            "课件 p.49 的指数复杂度排版为 O(2n)，结合调用树语境应读作 O(2ⁿ)。"
          ],
          code: {
            label: "递推定义",
            language: "text",
            content: "F(0) = 0, F(1) = 1\nF(n) = F(n - 1) + F(n - 2), n >= 2"
          }
        },
        {
          title: "helper method 与递归二分查找",
          source: "完整版 p.61–63, p.70–72",
          points: [
            "回文判断若每次创建 substring 会产生额外对象；helper isPalindrome(s, low, high) 可在原字符串上缩小范围。",
            "二分查找要求数组递增。key 等于中间元素或搜索范围耗尽是 base case；小于或大于中间元素分别递归左右半区。",
            "helper method 常用来向递归传递额外状态，同时保持公开接口简洁。"
          ]
        },
        {
          title: "Hanoi 与递归开销",
          source: "完整版 p.65–68, p.73–74",
          points: [
            "Hanoi 把 n 个盘子的问题拆成：移走上方 n−1 个、移动最大盘、再移回 n−1 个。",
            "每次只能移动一个塔顶盘子，且大盘不能放在小盘上。",
            "递归并非天然更高效：调用栈需要为参数和局部变量分配空间，也有管理开销。"
          ]
        }
      ],
      pitfalls: [
        "遗漏 base case，或递归参数没有朝 base case 收敛。",
        "把调用顺序当成返回顺序；返回遵循 LIFO。",
        "忽略二分查找必须已排序的前提。",
        "认为递归一定比迭代快，忽略调用与内存开销。"
      ],
      glossary: [
        { term: "base case", meaning: "无需再次递归、可直接求解并终止调用的情形。" },
        { term: "recursive call", meaning: "方法对自身的调用，输入规模应更小。" },
        { term: "stack frame", meaning: "一次方法调用在调用栈中保存的参数、局部变量等状态。" },
        { term: "helper method", meaning: "携带 low/high 等额外状态，协助完成递归的方法。" },
        { term: "bottom-up", meaning: "从最小子问题开始累计答案的动态规划方向。" },
        { term: "overhead", meaning: "方法调用带来的额外时间与空间成本。" }
      ],
      quick: ["base case + 规模缩小，二者缺一不可。", "调用向下 push，返回向上 pop。", "朴素 Fibonacci 递归会重复计算；bottom-up 为 O(n)。", "二分查找先确认数组已排序。"]
    },
    {
      id: "object-references",
      number: "02",
      title: "对象与引用",
      englishTitle: "Objects & References",
      lecture: "Lecture 2",
      chapter: "Java OOP Review",
      summary: "区分类、对象和引用变量，理解 null、String 不可变、参数传递以及 this / super。",
      source: "Lecture 2_CPS2232_Unit2_ObjectRef(1).pdf",
      sections: [
        {
          title: "类、对象与构造器",
          source: "p.3–9",
          points: [
            "对象具有 identity、state 和 behavior；类用 data fields 与方法描述同类对象。",
            "构造器名必须与类名相同，通过 new 调用，在创建对象时初始化对象。",
            "构造器没有返回类型，连 void 也没有；无参数构造器称 no-arg constructor。"
          ],
          code: { label: "引用变量与对象创建", language: "java", content: "Student student1 = new Student();\n// student1 保存对象的引用，而不是对象的全部数据" }
        },
        {
          title: "引用变量、默认值与 null",
          source: "p.10–19",
          points: [
            "类类型变量保存对象的内存地址；基本类型变量直接保存值。",
            "未引用任何对象的引用字段默认为 null；int 默认 0，boolean 默认 false，char 默认 '\\u0000'。",
            "通过引用访问字段或方法，本质上是从引用定位到堆中的对象。"
          ]
        },
        {
          title: "String immutable 与未引用对象",
          source: "p.14–16",
          points: [
            "String 是对象类型，并且 immutable：已有字符串对象的内容不能被修改。",
            "s = \"HTML\" 会让 s 改指新的 String 对象，而不是把原 \"Java\" 对象改掉。",
            "原对象若没有引用指向，就成为 unreferenced object；课件在此处提示 garbage collection。"
          ],
          code: { label: "重新赋值改变引用，不修改旧字符串", language: "java", content: "String s = \"Java\";\ns = \"HTML\";" }
        },
        {
          title: "参数传递与对象数组",
          source: "p.34–45",
          points: [
            "基本类型参数按值传递：方法内修改形参，不影响调用者的实参。",
            "课件将对象和数组参数描述为传递引用地址，因此可通过该引用修改原对象或数组内容。",
            "new Circle[10] 只创建 10 个引用槽位，不会自动创建 10 个 Circle 对象。",
            "circleArray[1].getArea() 有两级引用：数组引用 → 元素引用 → Circle 对象。"
          ]
        },
        {
          title: "this、super 与作用域",
          source: "p.46–50, p.57–63",
          points: [
            "this 指当前对象，可区分同名字段与参数，也可调用同类另一个构造器。",
            "局部变量作用域从声明处到所在块结束，且必须显式初始化；实例变量和 static 变量作用域覆盖类。",
            "构造器不会被继承；子类构造器可显式或隐式调用 super()，显式 super 必须放在第一条语句。"
          ],
          code: { label: "使用 this 消除字段名遮蔽", language: "java", content: "public Student(String name) {\n    this.name = name;\n}" }
        }
      ],
      pitfalls: [
        "给构造器写 void；构造器根本没有返回类型。",
        "把引用变量当成对象本身。",
        "认为 String 重新赋值会修改旧对象内容。",
        "认为 new Circle[10] 已创建 10 个 Circle 对象。",
        "混淆 this（当前对象）与 super（超类构造器/成员语境）。"
      ],
      glossary: [
        { term: "reference variable", meaning: "保存对象地址、用于定位对象的变量。" },
        { term: "null", meaning: "引用当前没有指向任何对象的特殊值。" },
        { term: "immutable", meaning: "对象创建后内容不可改变。" },
        { term: "no-arg constructor", meaning: "没有参数的构造器。" },
        { term: "this", meaning: "指向当前对象的引用。" },
        { term: "super", meaning: "在子类中访问超类语境，常用于调用超类构造器。" }
      ],
      quick: ["构造器无返回类型，连 void 也不能写。", "String 不可变；重新赋值是改指向。", "对象数组先只有引用槽位，元素对象仍需分别 new。", "this 看当前对象，super 看超类。"]
    },
    {
      id: "generics",
      number: "03",
      title: "泛型",
      englishTitle: "Generics",
      lecture: "Lecture 3",
      chapter: "Chapter 19",
      summary: "用类型参数提升复用与编译期安全，掌握 generic method、bounded type、wildcard 和 raw type。",
      source: "Lecture 3_CPS2232_Unit3_GenericsCh19.pptx",
      sections: [
        {
          title: "为什么使用 Generics",
          source: "Slide 4–8, 16, 23–25, 44",
          points: [
            "Generics 将类型参数化，使同一个类或方法可安全地用于不同引用类型。",
            "具体类型在使用时替换类型参数，不兼容的赋值可在编译期被发现，而非拖到运行期。",
            "常见名称：E=Element，K=Key，V=Value，T=Type，N=Number；也可使用多个参数 <K, V>。"
          ],
          code: { label: "泛型类实例化", language: "java", content: "ArrayList<String> list = new ArrayList<>();\nGenericStack<Integer> numbers = new GenericStack<>();" }
        },
        {
          title: "引用类型、包装类与自动装箱",
          source: "Slide 3, 12–14, 24, 79",
          points: [
            "类型实参必须是引用类型，ArrayList<int> 不合法，应使用 ArrayList<Integer>。",
            "autoboxing 把基本类型转换为包装对象；unboxing 执行反方向转换。",
            "String、Integer、Double 和用户自定义类都可作为具体类型。"
          ]
        },
        {
          title: "Generic method 与构造器写法",
          source: "Slide 27, 31–32, 40–41, 47–52, 66",
          points: [
            "静态泛型方法把 <E> 放在 static 之后、返回类型之前。",
            "泛型方法可以位于泛型类，也可以位于普通类。",
            "泛型类构造器名仍只写类名，不在构造器名后附加 <E>。",
            "raw type 是省略类型实参的旧式用法，主要为兼容早期 Java 保留。"
          ],
          code: { label: "静态泛型方法", language: "java", content: "public static <E> void print(E[] list) {\n    for (E item : list) {\n        System.out.print(item + \" \");\n    }\n}" }
        },
        {
          title: "Bounded generic types",
          source: "Slide 57–59, 67",
          points: [
            "<T extends List> 将 T 限制为 List 的子类型；上界可以是 class 或 interface。",
            "不满足上界的类型实参会产生 compile-time error。",
            "未显式声明上界的 <E> 等价于 <E extends Object>。"
          ],
          code: { label: "为类型参数指定上界", language: "java", content: "public class UpperBoundedClass<T extends List> {\n    // T 必须是 List 的子类型\n}" }
        },
        {
          title: "三种 wildcard 与方向",
          source: "Slide 61–62, 69–74, 76–79",
          points: [
            "<?> 是 unbounded wildcard，等价于 <? extends Object>。",
            "<? extends E> 接受 E 的子类型；<? super E> 接受 E 本身及其超类型。",
            "若 BullDog extends Dog，则 List<BullDog> 不能传给 List<? super Dog>。",
            "通配符可用于参数、字段和局部变量，但不能用 new GenericStack<?>() 实例化。"
          ]
        }
      ],
      pitfalls: [
        "用 int / double 等基本类型作类型实参。",
        "把 <? extends E> 与 <? super E> 的继承方向记反。",
        "把静态泛型方法的 <E> 写到返回类型之后。",
        "误用 wildcard 创建对象。",
        "本课件未系统讲 type erasure；不要把额外规则当成本讲明确考点。"
      ],
      glossary: [
        { term: "type parameter", meaning: "定义泛型时使用的形式类型，如 E、T。" },
        { term: "type argument", meaning: "实例化时提供的具体类型，如 String。" },
        { term: "autoboxing", meaning: "基本类型自动转换为对应包装类对象。" },
        { term: "bounded type", meaning: "通过 extends 指定可接受类型上界。" },
        { term: "wildcard", meaning: "用 ? 表示未知类型及其上下界。" },
        { term: "raw type", meaning: "使用泛型类却未提供类型实参的旧式形式。" }
      ],
      quick: ["类型实参只能是引用类型。", "extends 看子类型，super 看超类型。", "静态泛型方法：static <E> 返回类型。", "raw type 用于兼容，不等于推荐写法。"]
    },
    {
      id: "adt",
      number: "04",
      title: "抽象数据类型",
      englishTitle: "Abstract Data Types",
      lecture: "Lecture 4",
      chapter: "Chapter 20",
      summary: "区分“能做什么”和“怎样实现”，建立 Java Collections Framework 的整体地图。",
      source: "Lecture 4_CPS2232_Unit4_ADT Ch20.pdf",
      sections: [
        {
          title: "ADT = 数据值集合 + 操作集合",
          source: "p.3–8",
          points: [
            "ADT 是对数据及其合法操作的数学抽象；同一批值配不同操作，可以形成不同 ADT。",
            "Java interface 可描述 ADT 的操作签名，把实现细节交给具体类。",
            "ADT 强调“能做什么”；data structure 强调“数据怎样组织、操作怎样实现”。"
          ]
        },
        {
          title: "Collection 与 Map 的分支",
          source: "p.10–16",
          points: [
            "Collection 操作一组元素；Map 保存 key/value 对，两者是不同容器类别。",
            "Set 与 List 继承 Collection；接口也可以继承接口。",
            "AbstractCollection 提供部分实现，但 add()、size()、iterator() 留给具体子类。",
            "Iterable 定义 iterator()，Iterator 用 hasNext() / next() 统一遍历；ListIterator 支持双向遍历。"
          ]
        },
        {
          title: "List、Set、Stack、Queue 的语义",
          source: "p.12, p.30–31, p.84–86",
          points: [
            "List 有序、允许重复并可按 index 访问；Set 不允许重复。",
            "Stack 是 LIFO；普通 Queue 是 FIFO；PriorityQueue 按优先级处理。",
            "Deque 是双端队列，两端都可插入与删除。"
          ]
        },
        {
          title: "ArrayList 与 LinkedList 的选择",
          source: "p.42–45",
          points: [
            "ArrayList 使用动态数组，容量不足时复制到更大的数组；trimToSize() 可把容量缩到实际大小。",
            "频繁随机访问且不在前端增删时优先 ArrayList；前端频繁增删可考虑 LinkedList。",
            "完全不需要增删且大小固定时，普通数组更直接。"
          ]
        },
        {
          title: "Comparable、Comparator 与 Collections",
          source: "p.58–64",
          points: [
            "Collection 是接口，Collections 是提供 sort、binarySearch 等静态工具方法的类。",
            "Comparable.compareTo 定义对象自然顺序；Comparator.compare 提供外部比较策略。",
            "两者返回值均用负数、0、正数表示小于、等于、大于。",
            "Collections.binarySearch 要求列表已按升序排列。"
          ]
        }
      ],
      pitfalls: ["把 ADT 与具体 data structure 当成同一个概念。", "混淆 Collection 接口和 Collections 工具类。", "认为 List 不允许重复。", "忘记 binarySearch 的排序前提。"],
      glossary: [
        { term: "ADT", meaning: "数据值与操作的抽象规范。" },
        { term: "abstraction", meaning: "隐藏实现细节，只暴露必要行为。" },
        { term: "Iterator", meaning: "统一访问集合元素的对象。" },
        { term: "Comparable", meaning: "由对象自身提供自然顺序的接口。" },
        { term: "Comparator", meaning: "在对象外部定义比较规则的接口。" }
      ],
      quick: ["ADT 管行为，data structure 管实现。", "Collection 存元素，Map 存键值对。", "List 有序可重复；Set 不重复。", "compareTo / compare 都用负、零、正表示顺序。"]
    },
    {
      id: "stack-queue",
      number: "05",
      title: "栈与队列",
      englishTitle: "Stack & Queue",
      lecture: "Lecture 5",
      chapter: "Chapter 20",
      summary: "从 LIFO / FIFO 语义出发，掌握数组实现、异常处理与循环队列索引。",
      source: "Lecture 5_CPS2232_Unit5_StackQueue Ch20.pdf",
      sections: [
        {
          title: "Stack：LIFO 与五个基本操作",
          source: "p.5, p.10",
          points: [
            "push 压入栈顶，pop 返回并删除栈顶，top 只读取不删除。",
            "size 返回元素数，isEmpty 判断是否为空。",
            "空栈 pop / top 应报告错误，而不是假装返回有效元素。"
          ]
        },
        {
          title: "数组 Stack 的 top index",
          source: "p.17–22, p.27",
          points: [
            "固定数组 S 配合栈顶索引 t，空栈时 t = −1。",
            "size() 返回 t+1；push 先 ++t 再写 S[t]；pop 保存 S[t]、清空槽位并 t--。",
            "容量满时 push 抛 full exception，空时 top / pop 抛 empty exception。",
            "这些栈顶操作均为 O(1)。"
          ],
          code: { label: "数组栈核心关系", language: "java", content: "size()    -> t + 1\nisEmpty() -> t < 0\npush(e)   -> S[++t] = e\npop()     -> E e = S[t]; S[t--] = null; return e;" }
        },
        {
          title: "Queue：rear 入、front 出",
          source: "p.30, p.34–39, p.46",
          points: [
            "普通队列遵循 FIFO：enqueue 在 rear，dequeue 在 front。",
            "不能在队列中间插入或删除。",
            "课件提醒 java.util.Queue 的文档并不坚持所有实现都只能 FIFO；PriorityQueue 就是不同语义。"
          ]
        },
        {
          title: "循环数组 Queue",
          source: "p.42–45",
          points: [
            "索引到数组末尾后回到 0，避免出队造成前部空间无法继续使用。",
            "正确推进为 (index + 1) % N；括号不可省略。",
            "线性队列的 front/rear 判断不能直接套到循环队列。"
          ],
          code: { label: "循环推进", language: "java", content: "index = (index + 1) % N;" }
        },
        {
          title: "从接口到应用的实现流程",
          source: "p.11, p.47, p.52–53, p.60",
          points: [
            "先设计泛型接口与方法签名，再决定异常处理，随后实现具体类，最后编写应用测试。",
            "Stack 与 Queue 都可以遵循 Interface + Concrete class + Exception Handler 的组织方式。",
            "测试应覆盖正常操作以及空、满等边界。"
          ]
        }
      ],
      pitfalls: ["混淆 top 与 pop：top 不删除。", "数组栈 t 初始写成 0，导致 size 计算错位。", "循环推进漏写括号。", "把 PriorityQueue 当 FIFO。"],
      glossary: [
        { term: "LIFO", meaning: "Last In, First Out，后进先出。" },
        { term: "FIFO", meaning: "First In, First Out，先进先出。" },
        { term: "push / pop", meaning: "压入栈顶 / 返回并删除栈顶。" },
        { term: "enqueue / dequeue", meaning: "队尾入队 / 队首出队。" },
        { term: "circular array", meaning: "用取模回绕索引复用数组空间。" }
      ],
      quick: ["栈顶操作 O(1)，空栈 t=−1。", "top 只读，pop 删除。", "队列 rear 入、front 出。", "循环索引：(index + 1) % N。"]
    },
    {
      id: "set-map",
      number: "06",
      title: "Set、Map 与哈希表",
      englishTitle: "Set, Map & Hash Tables",
      lecture: "Lecture 6",
      chapter: "Chapter 21",
      summary: "掌握集合语义、Map 的顺序差异、hashCode 契约与 load factor。",
      source: "Lecture 6_CPS2232_Unit6_SetMapHashTables Ch21.pdf",
      sections: [
        {
          title: "Set 语义与集合运算",
          source: "p.3, p.6, p.16",
          points: [
            "Set 是无序、不重复的元素集合，常见操作为 add、remove、contains、iterator。",
            "若两个元素 e1.equals(e2)，Set 不允许它们同时存在。",
            "并集合并所有不同元素；交集保留共同元素；差集保留属于前者而不属于后者的元素。",
            "multiset / bag 允许重复，multimap 允许一个 key 对应多个 value。"
          ]
        },
        {
          title: "HashSet、LinkedHashSet、TreeSet",
          source: "p.17, p.20–22, p.40–41, p.48–51",
          points: [
            "HashSet 不维护插入顺序，允许一个 null，默认容量 16、load factor 0.75。",
            "LinkedHashSet 用 hash table + linked list 维护插入顺序。",
            "TreeSet 实现 SortedSet，按 Comparable 或 Comparator 排序，并提供 headSet、tailSet 等有序操作。"
          ]
        },
        {
          title: "Map 及三种实现的顺序",
          source: "p.67, p.69, p.76–77",
          points: [
            "Map 通过 key 关联 value，put(k,v) 写入，get(k) 读取。",
            "HashMap 不维护顺序；TreeMap 按 key 升序；LinkedHashMap 默认按插入顺序。",
            "LinkedHashMap(capacity, loadFactor, true) 改为按最后访问顺序，而不是插入顺序。"
          ]
        },
        {
          title: "hashCode 与 equals 契约",
          source: "p.18, p.24, p.26–27",
          points: [
            "equals 为 true 的两个对象必须具有相同 hashCode。",
            "不相等对象也可能发生相同 hashCode，这属于 collision，不能反推 equals 为 true。",
            "String 使用以 31 为底的多项式哈希，减少简单字符求和造成的异位词冲突。"
          ],
          code: { label: "String 多项式 hash", language: "text", content: "hash = Σ s[i] × 31^(n - 1 - i)\n\"stop\" -> 3540994" }
        },
        {
          title: "bucket array 与扩容阈值",
          source: "p.20–22, p.95–98",
          points: [
            "hash function 把 key 映射到 [0, N−1]，entry 放入对应 bucket。",
            "load factor 决定何时扩容；16 × 0.75 = 12，达到阈值时容量翻倍。",
            "一般哈希表需要处理同 bucket 多 entry；受限直接寻址的 O(1) worst-case 不能无条件推广。"
          ]
        }
      ],
      pitfalls: ["认为 HashSet 保留插入顺序。", "把 LinkedHashMap 的 access-order 当成 insertion-order。", "认为 hashCode 相同就一定 equals。", "把 load factor 0.75 误当元素数量上限。"],
      glossary: [
        { term: "Set", meaning: "不包含重复元素的集合。" },
        { term: "Map", meaning: "维护 key 到 value 映射的结构。" },
        { term: "hashCode", meaning: "为哈希定位生成整数编码的方法。" },
        { term: "load factor", meaning: "触发扩容所依据的元素数/容量比例。" },
        { term: "bucket array", meaning: "每个槽位可管理若干映射项的哈希表数组。" }
      ],
      quick: ["HashSet 无顺序，LinkedHashSet 插入序，TreeSet 排序。", "HashMap 无顺序，TreeMap key 排序。", "equals 相同 ⇒ hashCode 相同，反向不成立。", "默认 HashSet：16、0.75、阈值 12。"]
    },
    {
      id: "list-implementations",
      number: "07",
      title: "List 的数组与链表实现",
      englishTitle: "List Implementations",
      lecture: "Lecture 7",
      chapter: "Chapter 24",
      summary: "比较动态数组与链表的存储、扩容、增删成本及迭代器设计。",
      source: "Lecture 7_CPS2232_Unit7_ADT_ListImplement Ch24.pdf",
      sections: [
        {
          title: "List ADT 与动态数组扩容",
          source: "p.8, p.21, p.24–25, p.37",
          points: [
            "List 按顺序保存元素并允许重复，支持 get、add、remove、contains、size 等操作。",
            "普通数组固定大小；动态列表容量不足时创建两倍大的新数组，复制元素，再替换旧数组引用。",
            "课件指出不能直接 new E[n]，实现时先创建 Object[] 再转换为 E[]。"
          ],
          code: { label: "数组容量翻倍", language: "java", content: "Object[] larger = new Object[data.length * 2];\nfor (int i = 0; i < data.length; i++) {\n    larger[i] = data[i];\n}\ndata = (E[]) larger;" }
        },
        {
          title: "ArrayList 的移动成本",
          source: "p.9, p.34, p.52",
          points: [
            "在位置 0 插入或删除最坏 O(n)，因为后续元素要整体移动。",
            "尾部追加或删除不需要移动其他元素；按 index 插入/删除则通常 O(n)。",
            "get / set 利用数组随机访问，效率高。"
          ]
        },
        {
          title: "LinkedList 的节点与边界",
          source: "p.55–63",
          points: [
            "Node 保存 element 与 next；head 指向首节点，tail 指向尾节点。",
            "空链表 head 与 tail 都为 null；最后一个节点的 next 也为 null。",
            "addFirst 让新节点 next 指向旧 head，再更新 head；addLast 更新旧 tail.next 和 tail。",
            "遍历从 head 沿 next 前进直到 null。"
          ],
          code: { label: "头插法", language: "java", content: "Node<E> newNode = new Node<>(e);\nnewNode.next = head;\nhead = newNode;" }
        },
        {
          title: "选择 ArrayList 还是 LinkedList",
          source: "p.35, p.52–53",
          points: [
            "频繁按下标访问时优先数组列表。",
            "已经定位到修改节点时，链表只需修改引用即可完成 O(1) 的链接改变。",
            "若先按 index 找节点，链表定位本身仍可能 O(n)，不能笼统声称所有链表增删都是 O(1)。"
          ]
        },
        {
          title: "Iterable 与 foreach",
          source: "p.16, p.48",
          points: [
            "实现 Iterable 后可通过 iterator() 提供统一遍历，从而支持 foreach。",
            "迭代器把遍历逻辑与底层数组/链表存储分离。"
          ]
        }
      ],
      pitfalls: ["以为原数组可以原地变长。", "把尾部 add 与任意 index add 的复杂度混为一谈。", "忽略链表定位节点的 O(n) 成本。", "空链表只处理 head，忘记 tail 也应为 null。"],
      glossary: [
        { term: "dynamic array", meaning: "通过新建更大数组并复制实现增长的底层结构。" },
        { term: "Node", meaning: "保存元素及下一节点引用的链表节点。" },
        { term: "head / tail", meaning: "链表首节点 / 尾节点引用。" },
        { term: "random access", meaning: "利用下标直接定位元素。" },
        { term: "type erasure", meaning: "课件在泛型数组创建处提到的机制，导致不能直接 new E[n]。" }
      ],
      quick: ["数组扩容 = 新数组 + 复制 + 替换引用。", "数组按 index 增删常需 O(n) 移动。", "链表改链接可为 O(1)，找位置可能 O(n)。", "空链表：head == tail == null。"]
    },
    {
      id: "heap-priority-queues",
      number: "08",
      title: "Heap 与优先队列",
      englishTitle: "Heap & Priority Queues",
      lecture: "Lecture 8",
      chapter: "Chapters 20 / 24",
      summary: "同时维护完全二叉树形状和 heap-order，用上浮、下沉完成插入与删除。",
      source: "Lecture 8_CPS2232_Unit8_Heap_PriorityQueues Ch20_24.pdf",
      sections: [
        {
          title: "Heap 的两个性质",
          source: "p.13–17",
          points: [
            "heap-order 只规定父子偏序：min-heap 中 child ≥ parent；max-heap 中 child ≤ parent。",
            "结构必须是 complete binary tree：除最后一层外填满，最后一层从左到右放置。",
            "堆不保证数组全局有序；根只是优先级最高的元素。"
          ]
        },
        {
          title: "数组索引：先确认 0-based 还是 1-based",
          source: "p.30–32, p.55",
          points: [
            "0-based：left=2i+1，right=2i+2，parent=(i−1)/2（整数除法）。",
            "1-based：left=2i，right=2i+1，parent=i/2。",
            "两套公式不能混用；Java 的数组 / ArrayList 实现通常采用根在 0 的约定。"
          ]
        },
        {
          title: "插入：末尾加入 + up-heap",
          source: "p.24–25, p.38–41, p.75",
          points: [
            "先把新元素放到完全二叉树的末尾，保持结构性质。",
            "若违反 heap-order，与父节点交换并继续向上，直到合法或到达根。",
            "树高为 O(log n)，所以 up-heap 最多 O(log n)。"
          ]
        },
        {
          title: "删除根：末尾补根 + down-heap",
          source: "p.28, p.46, p.76",
          points: [
            "保存根值，把最后一个元素移到根，再删除最后位置。",
            "按 min/max 方向选择合适孩子交换并向下，直到恢复 heap-order。",
            "down-heap 同样为 O(log n)。"
          ]
        },
        {
          title: "Priority Queue 与 Heap Sort",
          source: "p.47–53, p.68, p.73–74",
          points: [
            "PriorityQueue 按 key 的优先级出队，而非 FIFO；heap 的根就是当前最高优先级项。",
            "无序链表插入 O(1)、删最小 O(n)；有序链表插入 O(n)、删最小 O(1)；堆让二者均为 O(log n)。",
            "Heap sort 先建堆再反复取根，利用完全二叉树的高度 O(log n)。"
          ]
        }
      ],
      pitfalls: ["把 heap-order 当成全局排序。", "混用 0-based 与 1-based 公式。", "插入后错误地 down-heap；插入应 up-heap。", "删除根时直接提升左孩子，破坏完全二叉树形状。"],
      glossary: [
        { term: "heap-order", meaning: "父节点与子节点之间维持的优先级偏序。" },
        { term: "complete binary tree", meaning: "除末层外填满，末层从左到右排列的二叉树。" },
        { term: "up-heap bubbling", meaning: "插入后向上交换以恢复堆序。" },
        { term: "down-heap bubbling", meaning: "删除根后向下交换以恢复堆序。" },
        { term: "priority queue", meaning: "按优先级而非到达顺序出队的 ADT。" }
      ],
      quick: ["Heap = heap-order + complete binary tree。", "插入：末尾 + up-heap；删根：末尾补根 + down-heap。", "0-based 孩子：2i+1 / 2i+2。", "堆插入和删除均 O(log n)。"]
    },
    {
      id: "hashing",
      number: "09",
      title: "Hashing 与冲突处理",
      englishTitle: "Hashing",
      lecture: "Lecture 9",
      chapter: "Chapter 27",
      summary: "从 hash code 与 compression 到 probing、chaining 和 rehashing，理解 O(1) 的前提。",
      source: "Lecture 9_CPS2232_Unit9_Hashing Ch27.pdf",
      sections: [
        {
          title: "hash function = hash code + compression",
          source: "p.3–11, p.28–30, p.44–55",
          points: [
            "hash code 把 key 转成整数；compression 再把整数映射到 [0, N−1]。",
            "常见压缩为 key % N；Java HashMap 在 N 为 2 的幂时可用 hashCode & (N−1)。",
            "两个 key 映射到同一 index 就是 collision；O(1) 是良好分布和合理负载下的目标，不是无条件保证。",
            "hashCode 可能为负，直接取模产生负下标时需要处理。"
          ]
        },
        {
          title: "Linear probing 与删除标记",
          source: "p.59, p.63–67",
          points: [
            "开放定址在冲突时寻找表内其他槽位；linear probing 的序列为 (k+j) % N。",
            "槽位可处于 occupied、empty、marked/deleted 状态。",
            "删除不能直接改回 empty，否则会截断后续查找链；marked 槽可保留探测路径并供之后插入复用。",
            "连续占用槽形成 primary clustering，降低效率。"
          ],
          code: { label: "线性探测", language: "text", content: "index = (k + j) % N, j = 0, 1, 2, ..." }
        },
        {
          title: "Quadratic probing 与 Double hashing",
          source: "p.68–80",
          points: [
            "quadratic probing 使用 (k+j²) % N，减少 primary clustering，但同起点 key 仍可能出现 secondary clustering。",
            "double hashing 使用 (h(k)+j·h′(k)) % N，以第二个函数决定步长。",
            "次函数 h′(k) 不能为 0，并应让探测序列能够覆盖整张表。"
          ],
          code: { label: "两种非线性探测", language: "text", content: "quadratic: (k + j^2) % N\ndouble:    (h(k) + j * h'(k)) % N" }
        },
        {
          title: "Separate chaining",
          source: "p.82–85",
          points: [
            "同一 index 的所有 entry 放进同一 bucket，可用数组、ArrayList 或 LinkedList。",
            "查找时先计算 bucket 下标，再只扫描该 bucket，不在全表顺序找空槽。",
            "与 open addressing 不同，chaining 不需要所有 entry 都独占数组槽位。"
          ]
        },
        {
          title: "Load factor 与 Rehashing",
          source: "p.87–88",
          points: [
            "λ = 元素数 e / 表大小 N；open addressing 中 0≤λ≤1，chaining 的 λ 可以大于 1。",
            "超过阈值后扩大表并重新映射全部 entry，这就是 rehashing。",
            "课件建议 open addressing 保持 λ<0.5，chaining 保持 λ<0.9；Java HashMap 使用 0.75。"
          ]
        }
      ],
      pitfalls: ["把 O(1) 当任何输入下的最坏保证。", "linear probing 删除后直接置 empty。", "把 quadratic 的 j² 误写成 2j。", "double hashing 次函数得到 0，导致探测停住。"],
      glossary: [
        { term: "collision", meaning: "不同 key 被映射到同一位置。" },
        { term: "compression", meaning: "把整数 hash code 压缩到合法数组下标。" },
        { term: "open addressing", meaning: "冲突时在表内继续探测其他槽位。" },
        { term: "separate chaining", meaning: "同下标的 entry 集中在 bucket 中。" },
        { term: "rehashing", meaning: "扩容后按新表大小重新放置所有 entry。" },
        { term: "primary clustering", meaning: "linear probing 中连续占用块不断增长的现象。" }
      ],
      quick: ["linear：+j；quadratic：+j²；double：+j·h′。", "probing 删除用 marked，不直接 empty。", "chaining 把同下标 entry 放 bucket。", "λ=e/N；超阈值要 rehash。"]
    },
    {
      id: "algorithm-analysis",
      number: "10",
      title: "算法分析",
      englishTitle: "Analysis of Algorithms",
      lecture: "Lecture 10",
      chapter: "Chapter 22",
      summary: "关注输入增长时的数量级，使用主导项、循环规则和递推关系比较算法。",
      source: "Lecture 10_CPS2232_Unit10_AnalysisAlgorithms Ch22.pdf",
      sections: [
        {
          title: "Big-O 描述增长率，不是秒数",
          source: "p.7, p.13, p.27",
          points: [
            "复杂度既可描述时间 T(n)，也可描述空间 S(n)。",
            "若存在 c>0 和 n₀，使 n≥n₀ 时 f(n)≤c·g(n)，则 f(n)=O(g(n))。",
            "Big-O 关注输入规模 N 增大时的增长趋势，不等同于某次实测运行时间。"
          ]
        },
        {
          title: "O、Ω、Θ 与课程语境",
          source: "p.17–18",
          points: [
            "课件用 O 表示上界并对应 worst case，用 Ω 表示下界并对应 best case，用 Θ 表示紧确界并对应 average case。",
            "类比：O 像 ≤，Ω 像 ≥，Θ 像 ==。",
            "答题注意课件约定；严格地说，上/下/紧确界与最好/最坏/平均并非天然一一绑定。"
          ]
        },
        {
          title: "忽略常数与低阶项",
          source: "p.14–15, p.44–45",
          points: [
            "增长率从低到高常见为 1、log n、n、n log n、n²、n³、2ⁿ。",
            "O(n)=O(n/2)=O(100n)，乘法常数不改变数量级。",
            "4n+2 是 O(n)，5n²+100n+7 是 O(n²)。"
          ]
        },
        {
          title: "循环、顺序与选择语句",
          source: "p.33–34, p.41–42, p.50–57",
          points: [
            "基本操作通常 O(1)；单层循环为循环体成本乘迭代次数。",
            "嵌套循环由内向外求总执行次数；内层 j≤i 时，总次数 1+2+…+n，仍为 O(n²)。",
            "顺序执行的两个阶段取较大增长项，而不是把两项相乘。",
            "选择语句考虑条件测试与成本最高的分支。"
          ]
        },
        {
          title: "典型算法与递推",
          source: "p.58–74",
          points: [
            "二分查找 T(n)=T(n/2)+c，因此 O(log n)。",
            "选择排序比较 (n−1)+(n−2)+…+1，因此 O(n²)。",
            "插入排序最坏为 O(n²)，课件用 Ω(n) 描述已排序输入的下界。",
            "朴素递归 Fibonacci 因重复分支达到 O(2ⁿ)。"
          ]
        }
      ],
      pitfalls: ["把 Big-O 当实际秒数。", "顺序两个 O(n) 错写成 O(n²)。", "保留常数和低阶项，未抓主导项。", "把二分查找的每轮减半误判为 O(n)。"],
      glossary: [
        { term: "Big-O", meaning: "描述渐近上界的记号。" },
        { term: "Big-Omega", meaning: "描述渐近下界的记号。" },
        { term: "Big-Theta", meaning: "描述渐近紧确界的记号。" },
        { term: "growth rate", meaning: "输入增大时资源消耗的增长速度。" },
        { term: "dominant term", meaning: "足够大输入下决定数量级的最高阶项。" }
      ],
      quick: ["保留最高阶，忽略常数。", "嵌套看乘积，顺序看最大项。", "每轮减半通常是 O(log n)。", "O/Ω/Θ 是界；最好/最坏情况按课件语境区分。"]
    },
    {
      id: "sorting",
      number: "11",
      title: "排序算法",
      englishTitle: "Sorting",
      lecture: "Lecture 11",
      chapter: "Chapter 23",
      summary: "用每轮不变量理解选择、插入、冒泡、归并、快速与堆排序，并比较增长率。",
      source: "Lecture 11_CPS2232_Unit11_Sorting Ch23.pdf",
      sections: [
        {
          title: "Selection sort：选出最小值交换",
          source: "p.5–10",
          points: [
            "每轮在未排序区间找最小元素，与该区间第一个位置交换。",
            "比较次数固定为 (n−1)+(n−2)+…+1，因此即使输入已有序也仍为 O(n²)。"
          ]
        },
        {
          title: "Insertion sort：向前寻找插入位置",
          source: "p.12–17",
          points: [
            "暂存 currentElement，把比它大的已排序元素依次后移，再插入空位。",
            "最坏和平均为 O(n²)；已排序时只需少量比较，课件以 Ω(n) 描述其最好情况下界。"
          ]
        },
        {
          title: "Bubble sort：相邻交换与提前结束",
          source: "p.23–30",
          points: [
            "每趟比较相邻元素，逆序则交换；一趟后当前最大值沉到未排序区间末尾。",
            "若完整一趟没有任何交换，说明已有序，可提前结束。",
            "提前结束判断针对整趟，不是某一对元素。"
          ]
        },
        {
          title: "Merge sort：分治后合并有序区间",
          source: "p.31–49",
          points: [
            "把数组递归分成两半，分别排序，再 merge 两个已有序区间。",
            "递归直到区间长度为 0 或 1；merge 的前提是左右两半均已排序。",
            "整体复杂度 O(n log n)。"
          ],
          code: { label: "归并排序递归骨架", language: "java", content: "if (low < high) {\n    int mid = (low + high) / 2;\n    mergeSort(a, low, mid);\n    mergeSort(a, mid + 1, high);\n    merge(a, low, mid, high);\n}" }
        },
        {
          title: "Quick sort：pivot 与 partition",
          source: "p.51–54, p.60–61, p.69–70",
          points: [
            "选 pivot，将元素划分为 < pivot、= pivot、> pivot，再递归处理两侧。",
            "partition 在原地重排；pivot 可取首、尾、随机元素或中位数等。",
            "最好/平均 O(n log n)，划分极不平衡时最坏 O(n²)。"
          ]
        },
        {
          title: "Heap sort：建堆并反复取根",
          source: "p.72–74",
          points: [
            "先把元素加入 binary heap，再依次删除根获得排序结果。",
            "完全二叉树高度 O(log n)，课件给出 heap sort 最坏 O(n log n)。",
            "输出升序或降序要结合 min/max heap 与取根放置方向判断。"
          ]
        }
      ],
      pitfalls: ["把 selection sort 的最好情况误认为 O(n)。", "冒泡只检查一对元素就提前结束。", "忘记 merge 的两半必须先各自有序。", "把 quick sort 任何输入都写成 O(n log n)。"],
      glossary: [
        { term: "divide-and-conquer", meaning: "分解、递归解决、合并结果的算法策略。" },
        { term: "pivot", meaning: "quick sort 划分时用作比较基准的元素。" },
        { term: "partition", meaning: "按 pivot 重排元素的过程。" },
        { term: "merge", meaning: "把两个有序区间合成一个有序区间。" },
        { term: "pass", meaning: "冒泡等算法中的一趟完整扫描。" }
      ],
      quick: ["Selection / Insertion / Bubble 主要落在 O(n²)。", "Merge 为 O(n log n)。", "Quick 平均 O(n log n)，最坏 O(n²)。", "Heap sort 最坏 O(n log n)。"]
    },
    {
      id: "bst-avl",
      number: "12",
      title: "BST 与 AVL Trees",
      englishTitle: "BST & AVL Trees",
      lecture: "Lecture 13",
      chapter: "Chapter 26",
      summary: "利用 BST 全局顺序完成查找、插入、删除与遍历，再用 AVL 平衡因子和旋转控制高度。",
      source: "Lecture 13_CPS2232_Unit14_BST and AVL Trees1 Ch26.pdf",
      sections: [
        {
          title: "树的度量与 BST 全局性质",
          source: "p.4–10",
          points: [
            "路径长度按边数；根深度为 0；单节点树高度 0，空树高度 −1。",
            "BST 对每个节点要求左子树所有值更小、右子树所有值更大，不只是直接孩子。",
            "root 引用整棵树，空树 root 为 null。"
          ]
        },
        {
          title: "BST 查找与插入",
          source: "p.11–17",
          points: [
            "目标小于当前节点走左，大于走右，相等成功，走到 null 失败。",
            "插入先找到新叶子的 parent，再把新节点接入合适方向。",
            "操作路径长度取决于树高，因此平衡能直接影响效率。"
          ]
        },
        {
          title: "BST 删除的两大类",
          source: "p.18–25, p.71–82",
          points: [
            "没有左孩子：让 parent 直接连接待删节点的右孩子。",
            "有左孩子：找左子树最右节点 rightMost（前驱），用其值覆盖待删值，再删除 rightMost。",
            "rightMost 没有右孩子但可能有左孩子；删除时要将其左孩子接回 parentOfRightMost。"
          ]
        },
        {
          title: "四种遍历顺序",
          source: "p.26–33",
          points: [
            "inorder：左—根—右；对 BST 得到递增序列。",
            "preorder：根—左—右；postorder：左—右—根。",
            "breadth-first 按层访问，与 depth-first 的三类顺序不同。"
          ]
        },
        {
          title: "AVL 平衡因子",
          source: "p.44–49, p.64–66",
          points: [
            "AVL 是平衡 BST，每个节点左右子树高度差为 0 或 1，高度保持 O(log n)。",
            "课件 p.46 定义 bf = height(right) − height(left)，合法值为 −1、0、+1。",
            "课件另处出现 left−right 的相反约定，计算前必须先声明定义。",
            "查找与普通 BST 相同；插入和删除后才可能需要 rebalance。"
          ]
        },
        {
          title: "LL、RR、LR、RL 旋转",
          source: "p.52–60, p.67–68",
          points: [
            "单旋转处理同方向失衡，双旋转处理左右折线方向失衡。",
            "课件部分页按节点移动方向命名 LL/RR，与常见按失衡方向命名的习惯不完全一致。",
            "做题应以该题给出的命名定义与图示为准，不要只背字母。"
          ]
        }
      ],
      pitfalls: ["只检查直接孩子，忽略 BST 对整棵子树的约束。", "删除有两个孩子的节点时忘记接回前驱的左孩子。", "未声明平衡因子是 right−left 还是 left−right。", "混淆 inorder 与 preorder 的根访问位置。"],
      glossary: [
        { term: "inorder", meaning: "左子树—根—右子树；BST 中输出有序序列。" },
        { term: "predecessor", meaning: "本课删除算法中使用左子树最右节点作为前驱。" },
        { term: "balance factor", meaning: "左右子树高度差；符号取决于约定。" },
        { term: "rotation", meaning: "改变局部链接以恢复平衡且保持 BST 顺序。" },
        { term: "height / depth", meaning: "高度看向下到叶子的距离，深度看根到节点的距离。" }
      ],
      quick: ["BST inorder = 递增。", "删除有左孩子：找左子树最右前驱。", "AVL 高度差只能是 −1/0/+1。", "先声明 bf 定义，再判断左重或右重。"]
    },
    {
      id: "red-black-trees",
      number: "13",
      title: "Red-Black Trees",
      englishTitle: "Red-Black Trees",
      lecture: "Lecture 14",
      chapter: "Chapter 43",
      summary: "用颜色约束维持近似平衡；插入围绕 uncle，删除围绕 sibling 与 double black 修复。",
      source: "Lecture 14_CPS2232_Unit14_RB Trees Ch43.pdf",
      sections: [
        {
          title: "红黑树的基本性质",
          source: "p.4–7",
          points: [
            "Red-Black tree 首先是一棵 BST；每个节点非红即黑，根始终为黑。",
            "NULL 叶节点视为黑色；红节点的孩子必须为黑，不能出现连续两个红节点。",
            "任一节点到后代 NULL 叶的路径包含相同数量的黑节点，即 black height 一致。",
            "新插入节点初始为红色；违反连续红或黑高时通过 recoloring / rotation 修复。"
          ]
        },
        {
          title: "插入 Case 1：uncle 为红",
          source: "p.8–10, p.28–31",
          points: [
            "关注 x（当前节点）、p（parent）、u（uncle）、g（grandparent）。",
            "u 为红时，把 p 和 u 改黑，把 g 改红。",
            "若 g 与其父节点又形成连续红，需要把冲突继续向上处理。",
            "插入情形主要由 uncle 的颜色决定。"
          ]
        },
        {
          title: "插入 Case 2 / 3：旋转与换色",
          source: "p.11–14",
          points: [
            "u 为黑且 LR：先左旋 p，转成 LL；RL：先右旋 p，转成 RR。",
            "LL：右旋 g，并交换 g 与 p 的颜色；RR：左旋 g，并交换颜色。",
            "Case 2 是折线方向先转直，Case 3 再单旋转；只旋转不改色不足以恢复所有性质。"
          ]
        },
        {
          title: "删除：先看 BST 删除与 double black",
          source: "p.31, p.37–45",
          points: [
            "删除主要可能破坏黑高，情形判断看 sibling，而不是插入时的 uncle。",
            "内部节点先用 successor 覆盖，再转化为删除叶子或只有一个孩子的节点。",
            "若替代孩子 u 或被删节点 v 有一个为红，把替代孩子标黑即可保持黑高。",
            "u、v 都为黑时，将 u 标为 double black；DB 是缺少一层黑的标记，不是真实第三种颜色。"
          ]
        },
        {
          title: "Double black 的修复方向",
          source: "p.45–67",
          points: [
            "sibling 为黑且至少一个侄子为红：按 LL/RR/LR/RL 旋转并重新着色以消除 DB。",
            "sibling 与两个侄子都黑：sibling 改红；若 parent 为黑则 DB 上移，若 parent 为红则改黑。",
            "sibling 为红：旋转 parent 并交换 p、s 颜色，转化为 sibling 为黑的情形。",
            "若 DB 已到达根，直接改回 single black，整棵树黑高减少 1。"
          ]
        }
      ],
      pitfalls: ["把新节点直接插成黑色。", "插入看 uncle、删除看 sibling，二者混淆。", "单旋转后忘记交换 p 与 g 的颜色。", "把 double black 当成实际节点颜色。", "计算黑高时漏掉 NULL 叶节点。"],
      glossary: [
        { term: "black height", meaning: "路径上的黑节点计数；相关路径必须一致。" },
        { term: "double red", meaning: "连续红节点造成的性质冲突。" },
        { term: "double black", meaning: "删除黑节点后用于记录黑高缺口的概念标记。" },
        { term: "uncle", meaning: "parent 的兄弟；插入修复的重要判断对象。" },
        { term: "sibling", meaning: "当前节点的兄弟；删除修复的重要判断对象。" },
        { term: "recoloring", meaning: "不改变结构、只调整节点颜色的修复。" }
      ],
      quick: ["根黑、NULL 黑、红节点孩子黑、路径黑高相同。", "新节点红；插入看 uncle。", "uncle 红：p/u 黑，g 红，必要时向上。", "删除看 sibling；双黑是缺口标记。"]
    }
  ]);
})();
