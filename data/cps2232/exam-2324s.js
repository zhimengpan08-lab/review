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
      id: "exam2324s-01", unitId: "object-references", category: "instructor",
      stem: "A class always references its object.",
      options: [T, F], answer: "b",
      explanation: "类是一个类型/模板，对象由 new 创建；类本身并不“引用”某个对象。",
      source: "2023/24 Spring Mid-Term · Part A Q1（原卷图片）"
    },
    {
      id: "exam2324s-02", unitId: "adt", category: "instructor",
      stem: "Methods declared in interfaces provide implementation detail.",
      options: [T, F], answer: "b",
      explanation: "接口方法默认只有签名，没有实现（default / static 方法除外）。",
      source: "2023/24 Spring Mid-Term · Part A Q2（原卷图片）"
    },
    {
      id: "exam2324s-03", unitId: "adt", category: "instructor",
      stem: "Interfaces can have single inheritance but abstract classes can have multiple inheritance.",
      options: [T, F], answer: "b",
      explanation: "说反了：接口可以多继承，抽象类只能单继承。",
      source: "2023/24 Spring Mid-Term · Part A Q3（原卷图片）"
    },
    {
      id: "exam2324s-04", unitId: "object-references", category: "instructor",
      stem: "Default constructors must be the first statement in its method body.",
      options: [T, F], answer: "b",
      explanation: "构造器第一条语句可以是 this(...) 或 super(...)；默认构造器同样没有此限制说法。",
      source: "2023/24 Spring Mid-Term · Part A Q4（原卷图片）"
    },
    {
      id: "exam2324s-05", unitId: "generics", category: "instructor",
      stem: "Generics framework is a way to avoid casting explicitly.",
      options: [T, F], answer: "a",
      explanation: "泛型在编译期提供类型检查，取出元素时无需显式强制转换。",
      source: "2023/24 Spring Mid-Term · Part A Q5（原卷图片）"
    },
    {
      id: "exam2324s-06", unitId: "generics", category: "instructor",
      stem: "In a parameterized generic class, actual or concrete parameter types can be primitive types.",
      options: [T, F], answer: "b",
      explanation: "类型实参必须是引用类型；int 等基本类型需使用 Integer 等包装类。",
      source: "2023/24 Spring Mid-Term · Part A Q6（原卷图片）"
    },
    {
      id: "exam2324s-07", unitId: "generics", category: "instructor",
      stem: "The keyword default is used in the methods of an interface.",
      options: [T, F], answer: "a",
      explanation: "接口中的 default 方法可以带有方法体，供实现类直接继承。",
      source: "2023/24 Spring Mid-Term · Part A Q7（原卷图片）"
    },
    {
      id: "exam2324s-08", unitId: "generics", category: "instructor",
      stem: "The type GenericStack can be more flexible than the GenericStack<T> type.",
      options: [T, F], answer: "b",
      explanation: "raw type 会丢失编译期类型检查，并不更灵活；泛型版本更安全。",
      source: "2023/24 Spring Mid-Term · Part A Q8（原卷图片）"
    },
    {
      id: "exam2324s-09", unitId: "list-implementations", category: "instructor",
      stem: "Deletion from a list shifts elements towards the tail of the list.",
      options: [T, F], answer: "b",
      explanation: "删除中间元素后，后面的元素向前（head 方向）移动填补空位。",
      source: "2023/24 Spring Mid-Term · Part A Q9（原卷图片）"
    },
    {
      id: "exam2324s-10", unitId: "set-map", category: "instructor",
      stem: "The map.size() insert an object in the map and returns the number of entries.",
      options: [T, F], answer: "b",
      explanation: "size() 只返回键值对数量，不会插入对象。",
      source: "2023/24 Spring Mid-Term · Part A Q10（原卷图片）"
    },
    {
      id: "exam2324s-11", unitId: "set-map", category: "instructor",
      stem: "HashMap is an ordered data structure.",
      options: [T, F], answer: "b",
      explanation: "HashMap 不保证顺序；需要顺序时用 LinkedHashMap 或 TreeMap。",
      source: "2023/24 Spring Mid-Term · Part A Q11（原卷图片）"
    },
    {
      id: "exam2324s-12", unitId: "set-map", category: "instructor",
      stem: "LinkedHashMap is a data structure whose output follows the order of insertion.",
      options: [T, F], answer: "a",
      explanation: "LinkedHashMap 默认按插入顺序维护条目。",
      source: "2023/24 Spring Mid-Term · Part A Q12（原卷图片）"
    },
    {
      id: "exam2324s-13", unitId: "set-map", category: "instructor",
      stem: "TreeMap is an ordered data structure that outputs elements in ascending order.",
      options: [T, F], answer: "a",
      explanation: "TreeMap 按键排序遍历，默认升序。",
      source: "2023/24 Spring Mid-Term · Part A Q13（原卷图片）"
    },
    {
      id: "exam2324s-14", unitId: "set-map", category: "instructor",
      stem: "LinkedHashSet allows duplicate elements.",
      options: [T, F], answer: "b",
      explanation: "LinkedHashSet 仍然是 Set，不允许重复元素。",
      source: "2023/24 Spring Mid-Term · Part A Q14（原卷图片）"
    },
    {
      id: "exam2324s-15", unitId: "set-map", category: "instructor",
      stem: "The output from the LinkedHashSet follows the order of insertion.",
      options: [T, F], answer: "a",
      explanation: "LinkedHashSet 用链表维护插入顺序。",
      source: "2023/24 Spring Mid-Term · Part A Q15（原卷图片）"
    },
    {
      id: "exam2324s-16", unitId: "set-map", category: "instructor",
      stem: "The Map data structure allows duplicate keys.",
      options: [T, F], answer: "b",
      explanation: "Map 的 key 必须唯一，重复 put 会覆盖旧值。",
      source: "2023/24 Spring Mid-Term · Part A Q16（原卷图片）"
    },
    {
      id: "exam2324s-17", unitId: "set-map", category: "instructor",
      stem: "The Map data structure allows duplicate values.",
      options: [T, F], answer: "a",
      explanation: "不同 key 可以对应相同 value。",
      source: "2023/24 Spring Mid-Term · Part A Q17（原卷图片）"
    },
    {
      id: "exam2324s-18", unitId: "generics", category: "instructor",
      stem: "Given the code snippet `public static void print(Object[] list)`, which statement is odd amongst the options?",
      options: [A("No target object is specified."), B("Prone to error when lists are not consistent."), C("Accept all types including primitive types."), D("Accept only object types.")], answer: "c",
      explanation: "Object[] 只能接收引用类型数组，不能直接接收 int[] 等基本类型数组，因此 c 与事实不符。",
      source: "2023/24 Spring Mid-Term · Part B Q19（原卷图片）"
    },
    {
      id: "exam2324s-19", unitId: "generics", category: "instructor",
      stem: "Which of the following program statements about generic constructors is incorrect?",
      options: [A("new GenericStack<T>( )"), B("new GenericStack( )"), C("new GenericStack<String>( )"), D("new GenericStack<Number>( )")], answer: "a",
      explanation: "实例化时不能使用类型参数 T；raw type 虽可编译但有警告，不属于“错误语句”的最直接答案。",
      source: "2023/24 Spring Mid-Term · Part B Q20（原卷图片）"
    },
    {
      id: "exam2324s-20", unitId: "set-map", category: "instructor",
      stem: "One of the following is used to create an ordered data structure.",
      options: [A("HashMap"), B("HashSet"), C("LinkedHashMap"), D("TreeMap")], answer: "d",
      explanation: "TreeMap 按键排序，是有序 Map。",
      source: "2023/24 Spring Mid-Term · Part B Q21（原卷图片）"
    },
    {
      id: "exam2324s-21", unitId: "set-map", category: "instructor",
      stem: "In the constructor statement LinkedHashMap(16, 0.75f), 16 and 0.75f are known as ________ and ________.",
      options: [A("Key and value pair"), B("InitialCapacity and loadfactor"), C("Data and operation"), D("Object and address")], answer: "b",
      explanation: "16 是初始容量，0.75f 是负载因子。",
      source: "2023/24 Spring Mid-Term · Part B Q22（原卷图片）"
    },
    {
      id: "exam2324s-22", unitId: "set-map", category: "instructor",
      stem: "Your company manager has asked you to generate a Map data structure in an increasing order of entries (k, v). Which of the following is most suitable?",
      options: [A("TreeMap"), B("LinkedHashMap"), C("HashMap"), D("TreeSet")], answer: "a",
      explanation: "TreeMap 按键升序输出，最符合按 entry 递增的要求。",
      source: "2023/24 Spring Mid-Term · Part B Q23（原卷图片）"
    }
  ];

  StudyHub.registerCourseData("cps2232", "questions",
    (StudyHub.courseData.cps2232.questions || []).concat(extra));
})();
