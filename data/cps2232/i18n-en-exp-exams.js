(function () {
  "use strict";

  const pack = {
    /* ==================== 2025/26 Fall Mid-Term ==================== */
    "exam2526f-01": {
      en: {
        explanation: "False. LinkedHashMap keeps entries in insertion order by default, so its output is not a random order different from how the keys were inserted."
      }
    },
    "exam2526f-02": {
      en: {
        explanation: "True. A Map requires unique keys, but different keys may map to the same value, so duplicate values are allowed."
      }
    },
    "exam2526f-03": {
      en: {
        explanation: "False. This constructor only sets the initial capacity and load factor and still iterates in insertion order; last-access order requires constructing the map with accessOrder = true."
      }
    },
    "exam2526f-04": {
      en: {
        explanation: "False. A larger load factor makes the table more crowded, which causes more hash collisions and slower lookups rather than better search efficiency."
      }
    },
    "exam2526f-05": {
      en: {
        explanation: "True. Since Java 8 an interface may declare default methods with a body, and implementing classes can inherit or override them."
      }
    },
    "exam2526f-06": {
      en: {
        explanation: "False. HashSet gives no ordering guarantee; use LinkedHashSet when insertion order matters."
      }
    },
    "exam2526f-07": {
      en: {
        explanation: "False. HashSet follows Set semantics, so duplicate elements are rejected and a repeated add() leaves the set unchanged."
      }
    },
    "exam2526f-08": {
      en: {
        explanation: "True. A lambda expression supplies the implementation of the single abstract method of a functional interface."
      }
    },
    "exam2526f-09": {
      en: {
        explanation: "False. It is true that a set is unordered, but a Set does not allow duplicate elements."
      }
    },
    "exam2526f-10": {
      en: {
        explanation: "False. An interface can extend multiple interfaces, but a Java class, including an abstract class, can extend only one superclass."
      }
    },
    "exam2526f-11": {
      en: {
        explanation: "A Queue ADT conventionally provides enqueue to add and dequeue to remove; push() and pop() belong to the Stack ADT."
      }
    },
    "exam2526f-12": {
      en: {
        explanation: "LinkedList only maintains positional order and does not sort its elements, whereas TreeSet and TreeMap are backed by sorted trees."
      }
    },
    "exam2526f-13": {
      en: {
        explanation: "A type parameter T cannot be used in an instantiation expression; you must give a concrete type or use the diamond operator, so new GenericStack<T>() is the incorrect statement."
      }
    },
    "exam2526f-14": {
      en: {
        explanation: "A node of a singly linked list consists of a data field and a next reference that points to the following node."
      }
    },
    "exam2526f-15": {
      en: {
        explanation: "TreeMap iterates entries in the natural ordering of keys, or by a supplied Comparator, while LinkedHashMap only preserves insertion order."
      }
    },
    "exam2526f-16": {
      en: {
        explanation: "The Collection interface provides iterator(), which returns an Iterator over the elements of the set."
      }
    },
    "exam2526f-17": {
      en: {
        explanation: "By the Java contract, objects that are equal must produce the same hash code, so both o1.equals(o2) and o1.hashCode() == o2.hashCode() are true."
      }
    },
    "exam2526f-18": {
      en: {
        explanation: "addAll merges the elements of s2 into s1, and a Set removes duplicates, so the shared element 2 appears only once and the result is [1, 2, 3, 5, 6]."
      }
    },

    /* ==================== 2023/24 Spring Mid-Term ==================== */
    "exam2324s-01": {
      en: {
        explanation: "False. A class is a type or template; it does not reference an object. Objects are created with new, and only variables or fields hold references to them."
      }
    },
    "exam2324s-02": {
      en: {
        explanation: "False. Methods declared in an interface normally consist of a signature only; only default and static methods carry an implementation body."
      }
    },
    "exam2324s-03": {
      en: {
        explanation: "False. The statement is reversed: interfaces support multiple inheritance, while abstract classes support only single inheritance."
      }
    },
    "exam2324s-04": {
      en: {
        explanation: "False. A constructor's first statement may be a call to this(...) or super(...), and a default constructor is simply an implicit no-argument constructor; there is no rule that it must be the first statement of a method body."
      }
    },
    "exam2324s-05": {
      en: {
        explanation: "True. Generics add compile-time type checking, so elements taken from a generic collection need no explicit cast."
      }
    },
    "exam2324s-06": {
      en: {
        explanation: "False. Type arguments must be reference types; primitives such as int must be replaced by wrapper classes like Integer."
      }
    },
    "exam2324s-07": {
      en: {
        explanation: "True. The default keyword is used on interface methods so they can provide a body that implementing classes inherit."
      }
    },
    "exam2324s-08": {
      en: {
        explanation: "False. The raw type GenericStack drops compile-time type checking and triggers warnings, so the generic form GenericStack<T> is safer rather than less flexible."
      }
    },
    "exam2324s-09": {
      en: {
        explanation: "False. After an element is deleted from the middle of a list, the later elements shift toward the head to fill the gap, not toward the tail."
      }
    },
    "exam2324s-10": {
      en: {
        explanation: "False. map.size() only returns the number of entries; it never inserts an object into the map."
      }
    },
    "exam2324s-11": {
      en: {
        explanation: "False. HashMap does not guarantee any ordering of its entries; use LinkedHashMap for insertion order or TreeMap for sorted order."
      }
    },
    "exam2324s-12": {
      en: {
        explanation: "True. LinkedHashMap maintains its entries in insertion order by default."
      }
    },
    "exam2324s-13": {
      en: {
        explanation: "True. TreeMap keeps its keys sorted and iterates entries in ascending key order by default."
      }
    },
    "exam2324s-14": {
      en: {
        explanation: "False. LinkedHashSet is still a Set, so duplicate elements are rejected."
      }
    },
    "exam2324s-15": {
      en: {
        explanation: "True. LinkedHashSet maintains insertion order through a linked list of its entries."
      }
    },
    "exam2324s-16": {
      en: {
        explanation: "False. Keys in a Map must be unique; putting an existing key overwrites its old value."
      }
    },
    "exam2324s-17": {
      en: {
        explanation: "True. Different keys may map to the same value, so duplicate values are allowed in a Map."
      }
    },
    "exam2324s-18": {
      en: {
        explanation: "Option c is the odd one: an Object[] can only hold reference types, so passing an int[] does not work, while the other statements correctly describe the drawbacks of using Object[]."
      }
    },
    "exam2324s-19": {
      en: {
        explanation: "A type parameter T cannot be used in an instantiation expression, so new GenericStack<T>() is invalid; a raw new GenericStack() compiles with a warning, and the other options use concrete types."
      }
    },
    "exam2324s-20": {
      en: {
        explanation: "TreeMap sorts entries by key, so it is the ordered data structure among these options."
      }
    },
    "exam2324s-21": {
      en: {
        explanation: "16 is the initial capacity and 0.75f is the load factor; together they determine when the table resizes."
      }
    },
    "exam2324s-22": {
      en: {
        explanation: "TreeMap outputs entries in ascending key order, which best matches the requirement of increasing order of entries."
      }
    }
  };

  const d = StudyHub.courseData.cps2232;
  d.i18n = d.i18n || {};
  Object.keys(pack).forEach((id) => {
    d.i18n[id] = d.i18n[id] || {};
    d.i18n[id].en = Object.assign({}, d.i18n[id].en, pack[id].en);
  });
})();
