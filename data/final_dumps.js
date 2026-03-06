export const questionBank = [
    {
        id: 1,
        question: "Does the 'let' keyword in JavaScript have block scope?",
        options: ["True", "False"],
        answer: "True",
    },
    {
        id: 2,
        question: "What does the <aside> tag in HTML represent?",
        options: [
            "Defines the main content of the page",
            "Defines content indirectly related to the main content",
            "Defines a footer section",
            "Defines navigation links",
        ],
        answer: "Defines content indirectly related to the main content",
    },
    {
        id: 3,
        question:
            "Which Bootstrap class provides a responsive fixed-width container?",
        options: [
            ".container",
            ".container-fluid",
            ".fixed-container",
            ".responsive-container",
        ],
        answer: ".container",
    },
    {
        id: 4,
        question:
            "Which of the following is the correct syntax for creating a standard Bootstrap navigation tab?",
        options: [
            '<ul class="nav nav-tabs">',
            '<nav class="tabs">',
            '<div class="nav-tabs">',
            '<ul class="tabs">',
        ],
        answer: '<ul class="nav nav-tabs">',
    },
    {
        id: 5,
        question:
            "In Bootstrap, the class .img-circle is used to turn an image into a circle.",
        options: ["True", "False"],
        answer: "False",
    },
    {
        id: 6,
        question:
            "In Java, which class type supports sequential and parallel processing of data?",
        options: ["Streams", "Collections", "Threads", "Executors"],
        answer: "Streams",
    },
    {
        id: 7,
        question: "What replaced PermGen space in Java 8?",
        options: ["Heap Space", "Metaspace", "Stack Memory", "Code Cache"],
        answer: "Metaspace",
    },
    {
        id: 8,
        question: "A Java Functional Interface is defined as:",
        options: [
            "An interface with multiple abstract methods",
            "An interface with a Single Abstract Method",
            "An abstract class",
            "An interface without methods",
        ],
        answer: "An interface with a Single Abstract Method",
    },
    {
        id: 9,
        question:
            "Where should an external stylesheet be referenced in an HTML document?",
        options: [
            "Head section",
            "Body section",
            "Footer section",
            "Before closing HTML tag",
        ],
        answer: "Head section",
    },
    {
        id: 10,
        question:
            "Which is the correct way to define a functional interface in Java?",
        options: [
            "interface MyFunctionalInterface { void method(); }",
            "class MyFunctionalInterface { }",
            "abstract class MyFunctionalInterface { }",
            "interface MyFunctionalInterface { void m1(); void m2(); }",
        ],
        answer: "interface MyFunctionalInterface { void method(); }",
    },
    {
        id: 11,
        question: "Does 'const' declare a block-scoped variable in JavaScript?",
        options: ["True", "False"],
        answer: "True",
    },
    {
        id: 12,
        question:
            "In MVC architecture, React primarily represents which layer?",
        options: ["Model", "View", "Controller", "Service"],
        answer: "View",
    },
    {
        id: 13,
        question:
            "How do you correctly access the state of a component inside a class component in React?",
        options: ["this.state", "this.getState()", "getState()", "state()"],
        answer: "this.state",
    },
    {
        id: 14,
        question: "Which API is mandatory for every React class component?",
        options: [
            "render()",
            "componentDidMount()",
            "setState()",
            "constructor()",
        ],
        answer: "render()",
    },
    {
        id: 15,
        question: "MongoDB databases can be accessed using Spring Data.",
        options: ["True", "False"],
        answer: "True",
    },
    {
        id: 16,
        question:
            "Which of the following statements are true about Spring Beans?",
        options: [
            "Spring beans are managed by the Spring IoC container",
            "Spring beans are instantiated and assembled by the Spring IoC container",
            "Spring beans are simple POJOs",
            "All of the above",
        ],
        answer: "All of the above",
    },
    {
        id: 17,
        question:
            "What is true about <list> collection configuration in Spring?",
        options: [
            "Allows wiring a list of values and supports duplicates",
            "Allows only unique values",
            "Does not allow dependency injection",
            "Used only for maps",
        ],
        answer: "Allows wiring a list of values and supports duplicates",
    },
    {
        id: 18,
        question:
            "What is the default scope of a bean in the Spring Framework?",
        options: ["Prototype", "Request", "Session", "Singleton"],
        answer: "Singleton",
    },
    {
        id: 19,
        question: "A REST service endpoint URL typically:",
        options: [
            "Starts with http:// or https://",
            "Must end with a question mark (?)",
            "Uses only FTP protocol",
            "Cannot contain query parameters",
        ],
        answer: "Starts with http:// or https://",
    },
    {
        id: 20,
        question: "Which HTML tag is used to create a bulleted list?",
        options: ["<ul>", "<ol>", "<li>", "<list>"],
        answer: "<ul>",
    },
    {
        id: 21,
        question: "Which HTML tag is used to create an ordered list?",
        options: ["<ol>", "<ul>", "<li>", "<order>"],
        answer: "<ol>",
    },
    {
        id: 22,
        question: "React supports server-side rendering by default.",
        options: ["True", "False"],
        answer: "False",
    },
    {
        id: 23,
        question: "What are the different types of autowiring in Spring?",
        options: [
            "byType, byName, constructor, autodetect",
            "manual, automatic",
            "static, dynamic",
            "singleton, prototype",
        ],
        answer: "byType, byName, constructor, autodetect",
    },
    {
        id: 24,
        question:
            "After initializing a new Git repository and creating a file git-quiz.html, which command will NOT work before staging the file?",
        options: [
            "git add git-quiz.html",
            "git status",
            "git add .",
            'git commit -m "git quiz web file added"',
        ],
        answer: 'git commit -m "git quiz web file added"',
    },
    {
        id: 25,
        question: "Which event occurs when the user clicks on an HTML element?",
        options: ["onmouseover", "onchange", "onmouseclick", "onclick"],
        answer: "onclick",
    },
    {
        id: 26,
        question:
            "Which HttpServletRequest methods provide security-related information?",
        options: [
            "Only isUserInRole()",
            "Only getUserPrincipal()",
            "Both isUserInRole() and getUserPrincipal()",
            "None of the above",
        ],
        answer: "Both isUserInRole() and getUserPrincipal()",
    },
    {
        id: 27,
        question:
            "What is used to dispatch requests to a web application in Spring MVC?",
        options: [
            "DispatcherServlet",
            "ViewHandler",
            "ViewResolver",
            "ControllerFactory",
        ],
        answer: "DispatcherServlet",
    },
    {
        id: 28,
        question: "By default, a Spring bean is lazily loaded.",
        options: ["True", "False"],
        answer: "False",
    },
    {
        id: 29,
        question:
            "Which of the following is NOT a Spring Data MongoDB annotation?",
        options: ["@Document", "@Field", "@Entity", "@Query"],
        answer: "@Entity",
    },
    {
        id: 30,
        question:
            "Service discovery tools reduce the problem of how services in a cluster find and communicate with each other.",
        options: ["True", "False"],
        answer: "True",
    },
    {
        id: 31,
        question:
            "In Angular, how do you create a local template reference variable in HTML?",
        options: [
            "Using @ symbol",
            "Using # symbol",
            "Using & symbol",
            "Using $ symbol",
        ],
        answer: "Using # symbol",
    },
    {
        id: 32,
        question: "How can you add a search bar with icon using Bootstrap?",
        options: [
            "Using .search-bar class",
            "Using input-group with glyphicon or icon classes",
            "Using .navbar-search class",
            "Using .form-search class",
        ],
        answer: "Using input-group with glyphicon or icon classes",
    },
    {
        id: 33,
        question: "Does React support two-way data binding by default?",
        options: ["True", "False"],
        answer: "False",
    },
    {
        id: 34,
        question: "Which HTML tag is used to insert a line break?",
        options: ["<br>", "<lb>", "<break>", "<newline>"],
        answer: "<br>",
    },
    {
        id: 35,
        question:
            "Method overriding in Java is an example of which OOP concept?",
        options: [
            "Encapsulation",
            "Inheritance",
            "Polymorphism",
            "Abstraction",
        ],
        answer: "Polymorphism",
    },
    {
        id: 36,
        question:
            "Which MongoDB collection type follows the capped collection principle?",
        options: [
            "Standard Collection",
            "Capped Collection",
            "Clustered Collection",
            "Indexed Collection",
        ],
        answer: "Capped Collection",
    },
    {
        id: 37,
        question:
            "Which MongoDB method is used to remove a single document from a collection?",
        options: ["removeOne()", "deleteOne()", "delete()", "remove()"],
        answer: "deleteOne()",
    },
    {
        id: 38,
        question:
            "Which Angular service is used for dynamic or programmatic navigation?",
        options: ["Routing", "RouterService", "RoutingService", "Router"],
        answer: "Router",
    },
    {
        id: 39,
        question:
            "Which JavaScript method is used to add or remove items from an array?",
        options: ["push()", "pop()", "splice()", "slice()"],
        answer: "splice()",
    },
    {
        id: 40,
        question:
            "Which JavaScript method works like the mathematical 'for all' quantifier?",
        options: ["every()", "some()", "all()", "forall()"],
        answer: "every()",
    },
    {
        id: 41,
        question:
            "What was the command-line tool introduced for the JavaScript engine in Java 8?",
        options: ["jjs", "jss", "jfs", "jbd"],
        answer: "jjs",
    },
    {
        id: 42,
        question:
            "In MongoDB, which method returns a single document from a collection?",
        options: ["findOne()", "findOne1()", "selectOne()", "getOne()"],
        answer: "findOne()",
    },
    {
        id: 43,
        question:
            "What is the output of StringJoiner with delimiter '-' and prefix '(' and suffix ')', adding A, B, C?",
        options: ["(A-B-C)", "(A)-(B)-(C)", "(-A-)(-B-)(-C-)", "A-B-C"],
        answer: "(A-B-C)",
    },
    {
        id: 44,
        question:
            "Which media query would apply to a tablet with screen width of 768px?",
        options: [
            "@media only screen and (min-width: 1140px){}",
            "@media only screen and (min-width: 641px){}",
            "@media only screen and (max-width: 500px){}",
            "@media only screen and (min-width: 1400px){}",
        ],
        answer: "@media only screen and (min-width: 641px){}",
    },
    {
        id: 45,
        question:
            "Which CSS rule allows importing style rules from other stylesheets?",
        options: ["@media", "@important", "@import", "@style"],
        answer: "@import",
    },
    {
        id: 46,
        question: "Which Bootstrap class indicates a dropdown menu?",
        options: [".dropdown-list", ".select", ".dropdown", ".menu-dropdown"],
        answer: ".dropdown",
    },
    {
        id: 47,
        question: "What is the relationship between JavaScript and ECMAScript?",
        options: [
            "ECMAScript is a standard that JavaScript implements.",
            "They are different terms for the same thing.",
            "JavaScript is a standard that ECMAScript implements.",
            "JavaScript is an old term for ECMAScript.",
        ],
        answer: "ECMAScript is a standard that JavaScript implements.",
    },
    {
        id: 48,
        question:
            "Which syntax allows a variable number of arguments to be passed to a JavaScript function as an array?",
        options: [
            "function([]numbers) {}",
            "function(*numbers) {}",
            "function(...numbers) {}",
            "function(numbers[]) {}",
        ],
        answer: "function(...numbers) {}",
    },
    {
        id: 49,
        question:
            "Which React form attribute is triggered when the main action button inside the form is pressed?",
        options: ["onSubmit", "onChange", "onComplete", "onClickForm"],
        answer: "onSubmit",
    },
    {
        id: 50,
        question: "Behavior is shared between React components using:",
        options: ["propTypes", "state", "mixins", "props"],
        answer: "mixins",
    },
    {
        id: 51,
        question:
            "Which function was used in older React versions to create components?",
        options: [
            "React.component.extend",
            "React.createComponent",
            "React.renderComponent",
            "React.createClass",
        ],
        answer: "React.createClass",
    },
    {
        id: 52,
        question:
            "Which is the correct Spring annotation for transaction management?",
        options: [
            "@transaction",
            "@transactions",
            "@transactional",
            "@Transactional",
        ],
        answer: "@Transactional",
    },
    {
        id: 53,
        question:
            "Which annotation ensures that a field must have a minimum of 2 characters?",
        options: ["@NotNull", "@Size", "@MaxSize", "@size"],
        answer: "@Size",
    },
    {
        id: 54,
        question:
            "Which views cannot be resolved by InternalResourceViewResolver in Spring MVC?",
        options: [
            "redirect",
            "redirect:prefix",
            "redirect:suffix",
            "All of the mentioned",
        ],
        answer: "redirect",
    },
    {
        id: 55,
        question:
            "Which is an alternative way to resolve locales in Spring MVC?",
        options: [
            "AcceptHeaderLocale",
            "AcceptHeader",
            "AcceptHeaderLocaleResolver",
            "SessionLocaleResolver",
        ],
        answer: "SessionLocaleResolver",
    },
    {
        id: 56,
        question:
            "Which class allows a response to be rendered using a marshaller in Spring?",
        options: [
            "MarshallingView",
            "Marshaling",
            "View",
            "All of the mentioned",
        ],
        answer: "MarshallingView",
    },
    {
        id: 57,
        question:
            "Using JdbcTemplate, which Spring class is used for result set parsing and merging rows into a single object?",
        options: [
            "ResultSetExtractor",
            "RowMapper",
            "RowCallbackHandler",
            "ResultSetMapper",
        ],
        answer: "RowMapper",
    },
    {
        id: 58,
        question: "Which Spring class is used to call stored procedures?",
        options: [
            "SPHelper",
            "JdbcTemplateCall",
            "JdbcTemplate",
            "SimpleJdbcCall",
        ],
        answer: "SimpleJdbcCall",
    },
    {
        id: 59,
        question:
            "How can you properly handle shutdown of Spring IoC containers?",
        options: [
            "Using shutdownHook()",
            "Using shutdownHandler()",
            "Using registerHook()",
            "Using registerShutdownHook()",
        ],
        answer: "Using registerShutdownHook()",
    },
    {
        id: 60,
        question:
            "Using JdbcTemplate, which interface processes each row of a ResultSet separately?",
        options: [
            "ResultSetExtractor",
            "RowMapper",
            "RowCallbackHandler",
            "ResultSetMapper",
        ],
        answer: "RowCallbackHandler",
    },
    {
        id: 61,
        question:
            "Which Spring bean scope creates a new instance every time the bean is requested?",
        options: ["Singleton", "Prototype", "Session", "Request"],
        answer: "Prototype",
    },
    {
        id: 62,
        question: "Which annotation marks a class as a Spring MVC controller?",
        options: ["@Controller", "@Component", "@Service", "@Repository"],
        answer: "@Controller",
    },
    {
        id: 63,
        question:
            "Which MongoDB method is used to retrieve multiple documents?",
        options: ["find()", "findOne()", "getAll()", "selectAll()"],
        answer: "find()",
    },
    {
        id: 64,
        question:
            "Which Git command is used to check the current repository status?",
        options: ["git check", "git status", "git log", "git show"],
        answer: "git status",
    },
    {
        id: 65,
        question:
            "Which Spring annotation is used to inject dependencies automatically?",
        options: ["@Injectable", "@Autowired", "@Bean", "@ComponentScan"],
        answer: "@Autowired",
    },
];
