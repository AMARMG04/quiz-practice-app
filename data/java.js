export const questionBank = [
    {
        id: 1,
        question:
            "Given the variable List<String> strings, which of the following is valid?",
        options: [
            'strings.put("a");',
            'List.add(strings, "a");',
            'strings[0] = "a";',
            'strings.add("a");',
        ],
        answer: 'strings.add("a");',
    },
    {
        id: 2,
        question: "When is a method required to include a return statement?",
        options: [
            "When the method has a non-void return type",
            "When the method contains more than one statement",
            "Never",
            "Always",
        ],
        answer: "When the method has a non-void return type",
    },
    {
        id: 3,
        question: "What is the type of the class literal Foo.class?",
        options: ["Class<Foo>", "Class", "Class<?>", "Class<Class>"],
        answer: "Class<Foo>",
    },
    {
        id: 4,
        question:
            "How would you declare and instantiate a variable using generic class Bag<T>?",
        options: [
            "Bag bag = new Bag();",
            "Bag<T> bag = new Bag<T>();",
            "Bag bag<T> = new Bag<T>();",
            "Bag<T> bag = new Bag();",
        ],
        answer: "Bag<T> bag = new Bag<T>();",
    },
    {
        id: 5,
        question: "Which keyword is used to explicitly throw an exception?",
        options: ["catch", "throw", "try", "finally"],
        answer: "throw",
    },
    {
        id: 6,
        question: "What indicates the end of a Java statement?",
        options: [
            "A newline",
            "A semicolon (;)",
            "A double slash (//)",
            "Both semicolon and newline",
        ],
        answer: "A semicolon (;)",
    },
    {
        id: 7,
        question:
            "Which of the following initializes an array with values 1 and 2?",
        options: [
            "int[] arr = new int[2]{1,2};",
            "int[] arr = {1,2};",
            "int[2] arr = {1,2};",
            "int[] arr = [1,2];",
        ],
        answer: "int[] arr = {1,2};",
    },
    {
        id: 8,
        question:
            "Which statement is true for: float f = 7.0f/2.0f; long l = 7L/2L;",
        options: [
            "Values of f and l are equal",
            "Assignment to l causes error",
            "Value of f is less than l",
            "Value of f is greater than l",
        ],
        answer: "Value of f is greater than l",
    },
    {
        id: 9,
        question: "Which of these is a checked exception?",
        options: [
            "ClassNotFoundException",
            "NumberFormatException",
            "ThreadDeath",
            "NoClassDefFoundError",
        ],
        answer: "ClassNotFoundException",
    },
    {
        id: 10,
        question: "Which method checks if a thread is still running?",
        options: ["run()", "start()", "isAlive()", "join()"],
        answer: "isAlive()",
    },
    {
        id: 11,
        question:
            "Which of the following is the default value of an instance variable of type int?",
        options: ["0", "null", "undefined", "1"],
        answer: "0",
    },
    {
        id: 12,
        question:
            "Which access modifier makes a class member accessible only within the same package?",
        options: ["private", "protected", "public", "default (no modifier)"],
        answer: "default (no modifier)",
    },
    {
        id: 13,
        question: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "super"],
        answer: "extends",
    },
    {
        id: 14,
        question:
            "Which of the following is not allowed in a Java interface (before Java 8)?",
        options: [
            "Abstract methods",
            "Static methods",
            "Instance variables",
            "Constants",
        ],
        answer: "Instance variables",
    },
    {
        id: 15,
        question: "Which collection class allows duplicate elements?",
        options: ["Set", "HashSet", "List", "TreeSet"],
        answer: "List",
    },
    {
        id: 16,
        question:
            "Which method is used to compare two strings for content equality?",
        options: ["==", "compare()", "equals()", "match()"],
        answer: "equals()",
    },
    {
        id: 17,
        question: "Which keyword prevents a class from being inherited?",
        options: ["static", "final", "abstract", "private"],
        answer: "final",
    },
    {
        id: 18,
        question:
            "Which Java 8 feature allows passing behavior as a parameter?",
        options: [
            "Generics",
            "Lambda expressions",
            "Annotations",
            "Reflection",
        ],
        answer: "Lambda expressions",
    },
    {
        id: 19,
        question: "Which stream operation is terminal?",
        options: ["filter()", "map()", "sorted()", "collect()"],
        answer: "collect()",
    },
    {
        id: 20,
        question: "Which package contains the Stream API?",
        options: [
            "java.io",
            "java.util.stream",
            "java.lang.stream",
            "java.collections",
        ],
        answer: "java.util.stream",
    },
    {
        id: 21,
        question:
            "Which keyword is used to refer to the current object inside a class?",
        options: ["super", "this", "current", "self"],
        answer: "this",
    },
    {
        id: 22,
        question: "Which method is the entry point of a Java application?",
        options: ["start()", "run()", "main()", "init()"],
        answer: "main()",
    },
    {
        id: 23,
        question:
            "Which interface must be implemented to create a thread in Java?",
        options: ["Callable", "Runnable", "Threadable", "Executor"],
        answer: "Runnable",
    },
    {
        id: 24,
        question: "Which keyword is used to handle exceptions?",
        options: ["throws", "catch", "try", "Both try and catch"],
        answer: "Both try and catch",
    },
    {
        id: 25,
        question:
            "Which type of exception must be handled or declared in Java?",
        options: [
            "RuntimeException",
            "Checked exception",
            "Error",
            "NullPointerException",
        ],
        answer: "Checked exception",
    },
    {
        id: 26,
        question: "Which collection does not allow duplicate elements?",
        options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
        answer: "HashSet",
    },
    {
        id: 27,
        question: "Which keyword is used to call the parent class constructor?",
        options: ["this", "parent", "base", "super"],
        answer: "super",
    },
    {
        id: 28,
        question: "Which Java keyword is used to define a constant?",
        options: ["static", "final", "const", "constant"],
        answer: "final",
    },
    {
        id: 29,
        question: "Which of the following is used to achieve abstraction?",
        options: [
            "Interface",
            "Abstract class",
            "Both Interface and Abstract class",
            "Encapsulation",
        ],
        answer: "Both Interface and Abstract class",
    },
    {
        id: 30,
        question: "Which method is used to start a thread execution?",
        options: ["run()", "start()", "execute()", "begin()"],
        answer: "start()",
    },
    {
        id: 31,
        question: "Which keyword is used to define a subclass in Java?",
        options: ["implements", "inherits", "extends", "instanceof"],
        answer: "extends",
    },
    {
        id: 32,
        question:
            "Which method is called automatically when an object is created?",
        options: ["main()", "init()", "constructor", "start()"],
        answer: "constructor",
    },
    {
        id: 33,
        question: "Which keyword is used to prevent method overriding?",
        options: ["static", "final", "private", "abstract"],
        answer: "final",
    },
    {
        id: 34,
        question: "Which operator is used to compare object references?",
        options: ["equals()", "==", "compareTo()", "!="],
        answer: "==",
    },
    {
        id: 35,
        question:
            "Which interface represents a functional interface in Java 8?",
        options: ["Runnable", "Comparable", "Predicate", "All of the above"],
        answer: "All of the above",
    },
    {
        id: 36,
        question: "Which package contains JDBC classes?",
        options: ["java.sql", "java.jdbc", "javax.jdbc", "java.database"],
        answer: "java.sql",
    },
    {
        id: 37,
        question: "Which collection maintains insertion order?",
        options: ["HashSet", "TreeSet", "LinkedHashSet", "PriorityQueue"],
        answer: "LinkedHashSet",
    },
    {
        id: 38,
        question: "Which method is used to convert a String to an integer?",
        options: ["Integer.valueOf()", "parseInt()", "toInt()", "convertInt()"],
        answer: "parseInt()",
    },
    {
        id: 39,
        question: "Which keyword is used to define a package in Java?",
        options: ["package", "import", "namespace", "module"],
        answer: "package",
    },
    {
        id: 40,
        question: "Which class is the parent of all classes in Java?",
        options: ["Class", "Object", "Main", "System"],
        answer: "Object",
    },
    {
        id: 41,
        question:
            "Which method is used to stop a thread in modern Java applications?",
        options: ["stop()", "interrupt()", "destroy()", "halt()"],
        answer: "interrupt()",
    },
    {
        id: 42,
        question: "Which keyword is used to define an abstract class?",
        options: ["interface", "abstract", "virtual", "extends"],
        answer: "abstract",
    },
    {
        id: 43,
        question: "Which method is used to check equality of objects properly?",
        options: ["==", "equals()", "compare()", "hash()"],
        answer: "equals()",
    },
    {
        id: 44,
        question: "Which class is used to read input from the keyboard?",
        options: ["BufferedReader", "Scanner", "FileReader", "ConsoleReader"],
        answer: "Scanner",
    },
    {
        id: 45,
        question: "Which exception is thrown when dividing by zero?",
        options: [
            "NullPointerException",
            "ArithmeticException",
            "NumberFormatException",
            "IOException",
        ],
        answer: "ArithmeticException",
    },
    {
        id: 46,
        question: "Which keyword is used to implement an interface?",
        options: ["extends", "implements", "inherits", "instanceof"],
        answer: "implements",
    },
    {
        id: 47,
        question: "Which class is used for dynamic arrays in Java?",
        options: ["Array", "Vector", "ArrayList", "Stack"],
        answer: "ArrayList",
    },
    {
        id: 48,
        question:
            "Which feature was introduced in Java 8 for functional-style operations?",
        options: ["Streams API", "Applets", "Reflection", "RMI"],
        answer: "Streams API",
    },
    {
        id: 49,
        question: "Which method is used to pause a thread for a specific time?",
        options: ["wait()", "sleep()", "pause()", "delay()"],
        answer: "sleep()",
    },
    {
        id: 50,
        question: "Which keyword is used to create an object in Java?",
        options: ["class", "create", "new", "object"],
        answer: "new",
    },
];
