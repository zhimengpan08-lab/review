(function () {
  "use strict";

  const option = (id, text) => ({ id, text });
  const T = option("a", "True");
  const F = option("b", "False");
  const A = (text) => option("a", text);
  const B = (text) => option("b", text);
  const C = (text) => option("c", text);
  const D = (text) => option("d", text);

  const extra = [
    {
      id: "exam2526f-01", unitId: "set-map", category: "instructor",
      stem: "LinkedHashMap is a data structure whose output follows some random order against the inserting order.",
      options: [T, F], answer: "b",
      explanation: "LinkedHashMap 默认维护插入顺序（insertion order），不是随机顺序。",
      source: "2025/26 Fall Mid-Term · Part A Q1（原卷图片）"
    },
    {
      id: "exam2526f-02", unitId: "set-map", category: "instructor",
      stem: "The Map data structure allows duplicate values.",
      options: [T, F], answer: "a",
      explanation: "Map 的 key 必须唯一，但不同 key 可以映射到相同的 value。",
      source: "2025/26 Fall Mid-Term · Part A Q2（原卷图片）"
    },
    {
      id: "exam2526f-03", unitId: "set-map", category: "instructor",
      stem: "The LinkedHashMap(16, 0.75f) constructor statement is for creating a Map with output in last access order.",
      options: [T, F], answer: "b",
      explanation: "该构造器只设置 initial capacity 与 load factor，默认仍是插入顺序；按访问顺序输出需要 accessOrder = true。",
      source: "2025/26 Fall Mid-Term · Part A Q3（原卷图片）"
    },
    {
      id: "exam2526f-04", unitId: "set-map", category: "instructor",
      stem: "In the LinkedHashMap(16, 0.75f), increase in load factor increases efficiency in search time complexity.",
      options: [T, F], answer: "b",
      explanation: "load factor 越大，哈希表越拥挤、冲突越多，查找效率反而下降。",
      source: "2025/26 Fall Mid-Term · Part A Q4（原卷图片）"
    },
    {
      id: "exam2526f-05", unitId: "generics", category: "instructor",
      stem: "The default keyword allows interfaces to override and define its implementation method.",
      options: [T, F], answer: "a",
      explanation: "Java 8 起接口可用 default 方法提供默认实现，实现类可以继承或覆写。",
      source: "2025/26 Fall Mid-Term · Part A Q5（原卷图片）"
    },
    {
      id: "exam2526f-06", unitId: "set-map", category: "instructor",
      stem: "The output of the HashSet follows its insertion order.",
      options: [T, F], answer: "b",
      explanation: "HashSet 不保证顺序；需要插入顺序应使用 LinkedHashSet。",
      source: "2025/26 Fall Mid-Term · Part A Q6（原卷图片）"
    },
    {
      id: "exam2526f-07", unitId: "set-map", category: "instructor",
      stem: "The HashSet allows duplicate element.",
      options: [T, F], answer: "b",
      explanation: "Set 语义要求元素不重复；重复 add 不会增加新元素。",
      source: "2025/26 Fall Mid-Term · Part A Q7（原卷图片）"
    },
    {
      id: "exam2526f-08", unitId: "generics", category: "instructor",
      stem: "With the Lambda expression, objects of functional interfaces can implement the methods of an interface.",
      options: [T, F], answer: "a",
      explanation: "Lambda 为函数式接口（恰好一个抽象方法）提供实现。",
      source: "2025/26 Fall Mid-Term · Part A Q8（原卷图片）"
    },
    {
      id: "exam2526f-09", unitId: "set-map", category: "instructor",
      stem: "A set is an unordered collection of element that can take duplicate elements.",
      options: [T, F], answer: "b",
      explanation: "前半句对，但 Set 不允许重复元素。",
      source: "2025/26 Fall Mid-Term · Part A Q9（原卷图片）"
    },
    {
      id: "exam2526f-10", unitId: "adt", category: "instructor",
      stem: "Interfaces can have multiple inheritance, and abstract classes can also have multiple inheritance.",
      options: [T, F], answer: "b",
      explanation: "接口可以多继承接口；但 Java 类（包括抽象类）只能单继承。",
      source: "2025/26 Fall Mid-Term · Part A Q10（原卷图片）"
    },
    {
      id: "exam2526f-11", unitId: "stack-queue", category: "instructor",
      stem: "By convention, which of the following is a method of the Queue ADT.",
      options: [A("pop( )"), B("push( )"), C("enqueue( )"), D("add( )")], answer: "c",
      explanation: "Queue ADT 约定用 enqueue 入队、dequeue 出队；push/pop 属于 Stack。",
      source: "2025/26 Fall Mid-Term · Part B Q11（原卷图片）"
    },
    {
      id: "exam2526f-12", unitId: "adt", category: "instructor",
      stem: "One of the following is not a sorted data structure.",
      options: [A("SortedSet"), B("LinkedList"), C("TreeSet"), D("TreeMap")], answer: "b",
      explanation: "LinkedList 只维护位置顺序，不按键排序；TreeSet / TreeMap 基于有序树。",
      source: "2025/26 Fall Mid-Term · Part B Q12（原卷图片）"
    },
    {
      id: "exam2526f-13", unitId: "generics", category: "instructor",
      stem: "Which of the following program statements about generic constructors is incorrect?",
      options: [A("new GenericStack<T>( )"), B("new GenericStack<String>( )"), C("new GenericStack<Number>( )"), D("new GenericStack<>( )")], answer: "a",
      explanation: "实例化时不能直接使用类型参数 T；应使用具体类型或 diamond 推断。",
      source: "2025/26 Fall Mid-Term · Part B Q13（原卷图片，Q20 为同题重复）"
    },
    {
      id: "exam2526f-14", unitId: "list-implementations", category: "instructor",
      stem: "The node of a single linked list contains ________.",
      options: [A("Head and tail pointer"), B("Head pointer and data"), C("Node and data"), D("Data and next pointer")], answer: "d",
      explanation: "单链表节点由数据域和指向下一节点的 next 引用组成。",
      source: "2025/26 Fall Mid-Term · Part B Q15（原卷图片）"
    },
    {
      id: "exam2526f-15", unitId: "set-map", category: "instructor",
      stem: "Your company manager has asked you to generate a Map data structure in an increasing order of entries (k, v). Which of the following is most suitable?",
      options: [A("TreeMap"), B("LinkedHashMap"), C("HashMap"), D("TreeSet")], answer: "a",
      explanation: "TreeMap 按键的自然顺序（或 Comparator）排序输出；LinkedHashMap 只保证插入顺序。",
      source: "2025/26 Fall Mid-Term · Part B Q16（原卷图片）"
    },
    {
      id: "exam2526f-16", unitId: "set-map", category: "instructor",
      stem: "To get an iterator from a set, you may use the ________ method.",
      options: [A("getIterator"), B("findIterator"), C("iterator"), D("iterators")], answer: "c",
      explanation: "Collection 接口提供 iterator()，返回遍历该集合的 Iterator。",
      source: "2025/26 Fall Mid-Term · Part B Q17（原卷图片）"
    },
    {
      id: "exam2526f-17", unitId: "object-references", category: "instructor",
      stem: "If two objects o1 and o2 are equal, what are the values for o1.equals(o2) and o1.hashCode() == o2.hashCode()?",
      options: [A("true true"), B("true false"), C("false true"), D("false false")], answer: "a",
      explanation: "equals 相等的对象必须产生相同的 hashCode，这是 Java 的契约。",
      source: "2025/26 Fall Mid-Term · Part B Q18（原卷图片）"
    },
    {
      id: "exam2526f-18", unitId: "set-map", category: "instructor",
      stem: "Suppose set s1 is [1, 2, 5] and set s2 is [2, 3, 6]. After s1.addAll(s2), s1 is ________.",
      options: [A("[1, 2, 3, 5, 6]"), B("[1, 2, 3, 4, 5, 6]"), C("[1, 5]"), D("[2, 3, 6]")], answer: "a",
      explanation: "addAll 把 s2 的元素并入 s1，Set 自动去重，因此 2 只保留一次。",
      source: "2025/26 Fall Mid-Term · Part B Q19（原卷图片）"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
