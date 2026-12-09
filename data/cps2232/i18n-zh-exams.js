(function () {
  "use strict";

  const pack = {
    /* ==================== 2025/26 Fall Mid-Term ==================== */
    "exam2526f-01": {
      zh: {
        stem: "LinkedHashMap 是一种输出遵循与插入顺序不同的随机顺序的数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "LinkedHashMap 默认维护插入顺序（insertion order），不是随机顺序。"
      }
    },
    "exam2526f-02": {
      zh: {
        stem: "Map 数据结构允许值（value）重复。",
        options: { a: "正确", b: "错误" },
        explanation: "Map 的 key 必须唯一，但不同 key 可以映射到相同的 value。"
      }
    },
    "exam2526f-03": {
      zh: {
        stem: "LinkedHashMap(16, 0.75f) 构造语句用于创建一个按最近访问顺序（last access order）输出元素的 Map。",
        options: { a: "正确", b: "错误" },
        explanation: "该构造器只设置 initial capacity 与 load factor，默认仍是插入顺序；按访问顺序输出需要 accessOrder = true。"
      }
    },
    "exam2526f-04": {
      zh: {
        stem: "在 LinkedHashMap(16, 0.75f) 中，增大 load factor 可以提高查找时间复杂度上的效率。",
        options: { a: "正确", b: "错误" },
        explanation: "load factor 越大，哈希表越拥挤、冲突越多，查找效率反而下降。"
      }
    },
    "exam2526f-05": {
      zh: {
        stem: "default 关键字允许接口覆写并定义自己的实现方法。",
        options: { a: "正确", b: "错误" },
        explanation: "Java 8 起接口可用 default 方法提供默认实现，实现类可以继承或覆写。"
      }
    },
    "exam2526f-06": {
      zh: {
        stem: "HashSet 的输出遵循其插入顺序。",
        options: { a: "正确", b: "错误" },
        explanation: "HashSet 不保证顺序；需要插入顺序应使用 LinkedHashSet。"
      }
    },
    "exam2526f-07": {
      zh: {
        stem: "HashSet 允许重复元素。",
        options: { a: "正确", b: "错误" },
        explanation: "Set 语义要求元素不重复；重复 add 不会增加新元素。"
      }
    },
    "exam2526f-08": {
      zh: {
        stem: "借助 Lambda 表达式，函数式接口的对象可以实现接口中的方法。",
        options: { a: "正确", b: "错误" },
        explanation: "Lambda 为函数式接口（恰好一个抽象方法）提供实现。"
      }
    },
    "exam2526f-09": {
      zh: {
        stem: "集合（set）是一种无序的元素集合，且可以包含重复元素。",
        options: { a: "正确", b: "错误" },
        explanation: "前半句对，但 Set 不允许重复元素。"
      }
    },
    "exam2526f-10": {
      zh: {
        stem: "接口可以多继承，抽象类也可以多继承。",
        options: { a: "正确", b: "错误" },
        explanation: "接口可以多继承接口；但 Java 类（包括抽象类）只能单继承。"
      }
    },
    "exam2526f-11": {
      zh: {
        stem: "按照约定，下列哪一个是 Queue ADT 的方法。",
        options: { a: "pop( )", b: "push( )", c: "enqueue( )", d: "add( )" },
        explanation: "Queue ADT 约定用 enqueue 入队、dequeue 出队；push/pop 属于 Stack。"
      }
    },
    "exam2526f-12": {
      zh: {
        stem: "下列哪一个不是有序的数据结构。",
        options: { a: "SortedSet", b: "LinkedList", c: "TreeSet", d: "TreeMap" },
        explanation: "LinkedList 只维护位置顺序，不按键排序；TreeSet / TreeMap 基于有序树。"
      }
    },
    "exam2526f-13": {
      zh: {
        stem: "下列关于泛型构造器（generic constructor）的程序语句中，哪一个是错误的？",
        options: { a: "new GenericStack<T>( )", b: "new GenericStack<String>( )", c: "new GenericStack<Number>( )", d: "new GenericStack<>( )" },
        explanation: "实例化时不能直接使用类型参数 T；应使用具体类型或 diamond 推断。"
      }
    },
    "exam2526f-14": {
      zh: {
        stem: "单链表的节点（node）包含 ________。",
        options: { a: "头指针和尾指针", b: "头指针和数据", c: "节点和数据", d: "数据和 next 指针" },
        explanation: "单链表节点由数据域和指向下一节点的 next 引用组成。"
      }
    },
    "exam2526f-15": {
      zh: {
        stem: "你的公司经理要求你生成一个按条目 (k, v) 递增顺序输出的 Map 数据结构。下列哪一个最合适？",
        options: { a: "TreeMap", b: "LinkedHashMap", c: "HashMap", d: "TreeSet" },
        explanation: "TreeMap 按键的自然顺序（或 Comparator）排序输出；LinkedHashMap 只保证插入顺序。"
      }
    },
    "exam2526f-16": {
      zh: {
        stem: "要从一个 set 获取迭代器（iterator），可以使用 ________ 方法。",
        options: { a: "getIterator", b: "findIterator", c: "iterator", d: "iterators" },
        explanation: "Collection 接口提供 iterator()，返回遍历该集合的 Iterator。"
      }
    },
    "exam2526f-17": {
      zh: {
        stem: "如果两个对象 o1 和 o2 相等（equal），那么 o1.equals(o2) 与 o1.hashCode() == o2.hashCode() 的值分别是什么？",
        options: { a: "true true", b: "true false", c: "false true", d: "false false" },
        explanation: "equals 相等的对象必须产生相同的 hashCode，这是 Java 的契约。"
      }
    },
    "exam2526f-18": {
      zh: {
        stem: "假设集合 s1 为 [1, 2, 5]，集合 s2 为 [2, 3, 6]。执行 s1.addAll(s2) 后，s1 为 ________。",
        options: { a: "[1, 2, 3, 5, 6]", b: "[1, 2, 3, 4, 5, 6]", c: "[1, 5]", d: "[2, 3, 6]" },
        explanation: "addAll 把 s2 的元素并入 s1，Set 自动去重，因此 2 只保留一次。"
      }
    },

    /* ==================== 2023/24 Spring Mid-Term ==================== */
    "exam2324s-01": {
      zh: {
        stem: "一个类总是引用它的对象。",
        options: { a: "正确", b: "错误" },
        explanation: "类是一个类型/模板，对象由 new 创建；类本身并不“引用”某个对象。"
      }
    },
    "exam2324s-02": {
      zh: {
        stem: "在接口中声明的方法提供了实现细节。",
        options: { a: "正确", b: "错误" },
        explanation: "接口方法默认只有签名，没有实现（default / static 方法除外）。"
      }
    },
    "exam2324s-03": {
      zh: {
        stem: "接口只能单继承，而抽象类可以多继承。",
        options: { a: "正确", b: "错误" },
        explanation: "说反了：接口可以多继承，抽象类只能单继承。"
      }
    },
    "exam2324s-04": {
      zh: {
        stem: "默认构造器必须是其方法体中的第一条语句。",
        options: { a: "正确", b: "错误" },
        explanation: "构造器第一条语句可以是 this(...) 或 super(...)；默认构造器同样没有此限制说法。"
      }
    },
    "exam2324s-05": {
      zh: {
        stem: "泛型（generics）框架是一种避免显式类型转换（casting）的方式。",
        options: { a: "正确", b: "错误" },
        explanation: "泛型在编译期提供类型检查，取出元素时无需显式强制转换。"
      }
    },
    "exam2324s-06": {
      zh: {
        stem: "在参数化的泛型类中，实际的（具体的）类型参数可以是基本类型（primitive types）。",
        options: { a: "正确", b: "错误" },
        explanation: "类型实参必须是引用类型；int 等基本类型需使用 Integer 等包装类。"
      }
    },
    "exam2324s-07": {
      zh: {
        stem: "default 关键字用于接口的方法中。",
        options: { a: "正确", b: "错误" },
        explanation: "接口中的 default 方法可以带有方法体，供实现类直接继承。"
      }
    },
    "exam2324s-08": {
      zh: {
        stem: "类型 GenericStack（原始类型）可能比 GenericStack<T> 类型更灵活。",
        options: { a: "正确", b: "错误" },
        explanation: "raw type 会丢失编译期类型检查，并不更灵活；泛型版本更安全。"
      }
    },
    "exam2324s-09": {
      zh: {
        stem: "从列表中删除元素会使元素向列表尾部（tail）移动。",
        options: { a: "正确", b: "错误" },
        explanation: "删除中间元素后，后面的元素向前（head 方向）移动填补空位。"
      }
    },
    "exam2324s-10": {
      zh: {
        stem: "map.size() 会向 map 中插入一个对象并返回条目（entry）数量。",
        options: { a: "正确", b: "错误" },
        explanation: "size() 只返回键值对数量，不会插入对象。"
      }
    },
    "exam2324s-11": {
      zh: {
        stem: "HashMap 是一种有序的数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "HashMap 不保证顺序；需要顺序时用 LinkedHashMap 或 TreeMap。"
      }
    },
    "exam2324s-12": {
      zh: {
        stem: "LinkedHashMap 是一种输出遵循插入顺序的数据结构。",
        options: { a: "正确", b: "错误" },
        explanation: "LinkedHashMap 默认按插入顺序维护条目。"
      }
    },
    "exam2324s-13": {
      zh: {
        stem: "TreeMap 是一种有序数据结构，按升序输出元素。",
        options: { a: "正确", b: "错误" },
        explanation: "TreeMap 按键排序遍历，默认升序。"
      }
    },
    "exam2324s-14": {
      zh: {
        stem: "LinkedHashSet 允许重复元素。",
        options: { a: "正确", b: "错误" },
        explanation: "LinkedHashSet 仍然是 Set，不允许重复元素。"
      }
    },
    "exam2324s-15": {
      zh: {
        stem: "LinkedHashSet 的输出遵循插入顺序。",
        options: { a: "正确", b: "错误" },
        explanation: "LinkedHashSet 用链表维护插入顺序。"
      }
    },
    "exam2324s-16": {
      zh: {
        stem: "Map 数据结构允许键（key）重复。",
        options: { a: "正确", b: "错误" },
        explanation: "Map 的 key 必须唯一，重复 put 会覆盖旧值。"
      }
    },
    "exam2324s-17": {
      zh: {
        stem: "Map 数据结构允许值（value）重复。",
        options: { a: "正确", b: "错误" },
        explanation: "不同 key 可以对应相同 value。"
      }
    },
    "exam2324s-18": {
      zh: {
        stem: "给定代码片段 `public static void print(Object[] list)`，下列哪一项说法与其他选项不一致（odd）？",
        options: {
          a: "没有指定目标对象。",
          b: "当传入的列表类型不一致时容易出错。",
          c: "接受所有类型，包括基本类型（primitive types）。",
          d: "只接受对象类型。"
        },
        explanation: "Object[] 只能接收引用类型数组，不能直接接收 int[] 等基本类型数组，因此 c 与事实不符。"
      }
    },
    "exam2324s-19": {
      zh: {
        stem: "下列关于泛型构造器（generic constructor）的程序语句中，哪一个是错误的？",
        options: { a: "new GenericStack<T>( )", b: "new GenericStack( )", c: "new GenericStack<String>( )", d: "new GenericStack<Number>( )" },
        explanation: "实例化时不能使用类型参数 T；raw type 虽可编译但有警告，不属于“错误语句”的最直接答案。"
      }
    },
    "exam2324s-20": {
      zh: {
        stem: "下列哪一个用于创建有序的数据结构。",
        options: { a: "HashMap", b: "HashSet", c: "LinkedHashMap", d: "TreeMap" },
        explanation: "TreeMap 按键排序，是有序 Map。"
      }
    },
    "exam2324s-21": {
      zh: {
        stem: "在构造语句 LinkedHashMap(16, 0.75f) 中，16 和 0.75f 分别称为 ________ 和 ________。",
        options: {
          a: "键值对（key and value pair）",
          b: "初始容量（InitialCapacity）和负载因子（loadfactor）",
          c: "数据和操作（data and operation）",
          d: "对象和地址（object and address）"
        },
        explanation: "16 是初始容量，0.75f 是负载因子。"
      }
    },
    "exam2324s-22": {
      zh: {
        stem: "你的公司经理要求你生成一个按条目 (k, v) 递增顺序输出的 Map 数据结构。下列哪一个最合适？",
        options: { a: "TreeMap", b: "LinkedHashMap", c: "HashMap", d: "TreeSet" },
        explanation: "TreeMap 按键升序输出，最符合按 entry 递增的要求。"
      }
    }
  };

  const data = StudyHub.courseData.cps2232;
  data.i18n = Object.assign(data.i18n || {}, pack);
})();
