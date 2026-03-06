export const questionBank = [
    {
        id: 1,
        question: "What does IoC stand for in the Spring Framework?",
        options: [
            "Injection of Code",
            "Inversion of Control",
            "Instance of Class",
            "Interface of Components",
        ],
        answer: "Inversion of Control",
    },
    {
        id: 2,
        question: "Which are the IoC containers in Spring?",
        options: [
            "BeanFactory and ApplicationContext",
            "ApplicationContext and ServletContext",
            "BeanContext and IoCFactory",
            "DispatcherServlet and BeanFactory",
        ],
        answer: "BeanFactory and ApplicationContext",
    },
    {
        id: 3,
        question:
            "Which annotation is used to mark a class as a Spring component?",
        options: ["@Component", "@Service", "@Repository", "All of the above"],
        answer: "All of the above",
    },
    {
        id: 4,
        question:
            "Which annotation is used for Spring Java-based configuration?",
        options: [
            "@SpringConfig",
            "@Configuration",
            "@BeanConfig",
            "@ComponentScanConfig",
        ],
        answer: "@Configuration",
    },
    {
        id: 5,
        question:
            "What are the types of Dependency Injection supported by Spring?",
        options: [
            "Constructor-based and Setter-based",
            "Getter-based only",
            "Field-based only",
            "Method-based only",
        ],
        answer: "Constructor-based and Setter-based",
    },
    {
        id: 6,
        question:
            "Which annotation is used to inject dependencies automatically?",
        options: ["@Injectable", "@Autowired", "@ComponentScan", "@EnableDI"],
        answer: "@Autowired",
    },
    {
        id: 7,
        question:
            "Which bean scope creates a new bean instance every time it is requested?",
        options: ["Singleton", "Prototype", "Session", "Request"],
        answer: "Prototype",
    },
    {
        id: 8,
        question: "By default, Spring beans are:",
        options: [
            "Prototype scoped",
            "Session scoped",
            "Singleton scoped",
            "Request scoped",
        ],
        answer: "Singleton scoped",
    },
    {
        id: 9,
        question: "Which class is the main component in Spring Web MVC?",
        options: [
            "ServletContext",
            "DispatcherServlet",
            "ViewResolver",
            "ControllerFactory",
        ],
        answer: "DispatcherServlet",
    },
    {
        id: 10,
        question:
            "Which annotation is used to define a REST controller in Spring Boot?",
        options: ["@Controller", "@RestController", "@Service", "@Component"],
        answer: "@RestController",
    },
    {
        id: 11,
        question:
            "Which Spring module provides JDBC abstraction to reduce boilerplate code?",
        options: ["Spring ORM", "Spring JDBC", "Spring Web", "Spring AOP"],
        answer: "Spring JDBC",
    },
    {
        id: 12,
        question: "Which class is used to execute SQL queries in Spring?",
        options: ["DBTemplate", "JdbcTemplate", "JDBCHelper", "SqlExecutor"],
        answer: "JdbcTemplate",
    },
    {
        id: 13,
        question: "Which class is used to call stored procedures in Spring?",
        options: [
            "JdbcTemplate",
            "SimpleJdbcCall",
            "ProcedureExecutor",
            "SPHelper",
        ],
        answer: "SimpleJdbcCall",
    },
    {
        id: 14,
        question:
            "Which annotation is used to manage transactions declaratively?",
        options: [
            "@Transaction",
            "@Transactional",
            "@EnableTransaction",
            "@Tx",
        ],
        answer: "@Transactional",
    },
    {
        id: 15,
        question:
            "Which annotation is used to map HTTP requests to handler methods?",
        options: ["@Path", "@RequestMapping", "@Route", "@WebMapping"],
        answer: "@RequestMapping",
    },
    {
        id: 16,
        question:
            "Which annotation is used to bind URL template variables to method parameters?",
        options: [
            "@RequestParam",
            "@PathVariable",
            "@ModelAttribute",
            "@Variable",
        ],
        answer: "@PathVariable",
    },
    {
        id: 17,
        question:
            "Which element enables annotation-driven MVC configuration in XML?",
        options: [
            "<context:component-scan>",
            "<mvc:annotation-driven/>",
            "<aop:config/>",
            "<tx:annotation-driven/>",
        ],
        answer: "<mvc:annotation-driven/>",
    },
    {
        id: 18,
        question:
            "Which stereotype annotation is typically used for DAO classes?",
        options: ["@Service", "@Controller", "@Repository", "@Component"],
        answer: "@Repository",
    },
    {
        id: 19,
        question:
            "Which interface is used to customize bean initialization in Spring?",
        options: [
            "InitializingBean",
            "BeanFactoryAware",
            "ApplicationContextAware",
            "DisposableBean",
        ],
        answer: "InitializingBean",
    },
    {
        id: 20,
        question:
            "Which Spring Boot dependency enables automatic restart during development?",
        options: [
            "spring-boot-web",
            "spring-boot-devtools",
            "spring-boot-test",
            "spring-boot-actuator",
        ],
        answer: "spring-boot-devtools",
    },
    {
        id: 21,
        question:
            "Which annotation is used to scan packages for Spring components?",
        options: [
            "@ComponentScan",
            "@ScanPackages",
            "@SpringScan",
            "@EnableScan",
        ],
        answer: "@ComponentScan",
    },
    {
        id: 22,
        question:
            "Which bean scope is valid only in a web-aware Spring ApplicationContext?",
        options: ["Singleton", "Prototype", "Session", "Global-session"],
        answer: "Session",
    },
    {
        id: 23,
        question: "Which interface makes a bean aware of the Spring container?",
        options: [
            "BeanAware",
            "ApplicationContextAware",
            "ContextAware",
            "ContainerAware",
        ],
        answer: "ApplicationContextAware",
    },
    {
        id: 24,
        question:
            "Which annotation is used to enable Spring Security configuration?",
        options: [
            "@EnableSecurity",
            "@EnableWebSecurity",
            "@SecurityConfig",
            "@EnableSpringSecurity",
        ],
        answer: "@EnableWebSecurity",
    },
    {
        id: 25,
        question: "Which Spring module supports Aspect-Oriented Programming?",
        options: ["Spring AOP", "Spring Core", "Spring ORM", "Spring MVC"],
        answer: "Spring AOP",
    },
    {
        id: 26,
        question: "What does AOP stand for?",
        options: [
            "Application Oriented Programming",
            "Aspect Oriented Programming",
            "Advanced Object Programming",
            "Action Oriented Programming",
        ],
        answer: "Aspect Oriented Programming",
    },
    {
        id: 27,
        question:
            "Which annotation is used to define a bean inside a @Configuration class?",
        options: ["@Bean", "@Component", "@Service", "@Inject"],
        answer: "@Bean",
    },
    {
        id: 28,
        question:
            "Which annotation is used to validate request body objects in Spring MVC?",
        options: ["@Valid", "@Validate", "@Checked", "@Verified"],
        answer: "@Valid",
    },
    {
        id: 29,
        question:
            "Which annotation is used to handle exceptions globally in Spring MVC?",
        options: [
            "@ExceptionHandler",
            "@ControllerAdvice",
            "@RestAdvice",
            "Both @ExceptionHandler and @ControllerAdvice",
        ],
        answer: "Both @ExceptionHandler and @ControllerAdvice",
    },
    {
        id: 30,
        question:
            "Which Spring annotation is used to inject a specific bean by name?",
        options: ["@Qualifier", "@Named", "@BeanName", "@InjectName"],
        answer: "@Qualifier",
    },
    {
        id: 31,
        question:
            "If a bean can be created multiple times in the Spring container, which scope is used?",
        options: ["Singleton", "Prototype", "Session", "Request"],
        answer: "Prototype",
    },
    {
        id: 32,
        question: "What is the default scope of a stateless bean in Spring?",
        options: ["Prototype", "Singleton", "Session", "Request"],
        answer: "Singleton",
    },
    {
        id: 33,
        question: "Which scope is typically used for stateful beans in Spring?",
        options: ["Singleton", "Prototype", "Global-session", "Request"],
        answer: "Prototype",
    },
    {
        id: 34,
        question:
            "If a bean is scoped to an HTTP session, which scope is used?",
        options: ["Session", "Prototype", "Singleton", "Request"],
        answer: "Session",
    },
    {
        id: 35,
        question:
            "Which class can be extended to create custom events in Spring?",
        options: ["SpringEvent", "Event", "ApplicationEvent", "CustomEvent"],
        answer: "ApplicationEvent",
    },
    {
        id: 36,
        question:
            "Which element is used to define a collection of key-value pairs in Spring XML configuration?",
        options: ["<list>", "<set>", "<map>", "<props>"],
        answer: "<map>",
    },
    {
        id: 37,
        question:
            "Which annotation is used to enable transaction management in Spring?",
        options: [
            "@EnableTransactionManagement",
            "@TransactionalConfig",
            "@TransactionSupport",
            "@EnableTx",
        ],
        answer: "@EnableTransactionManagement",
    },
    {
        id: 38,
        question:
            "Which module provides integration with ORM frameworks like Hibernate and JPA?",
        options: ["Spring JDBC", "Spring ORM", "Spring AOP", "Spring Web"],
        answer: "Spring ORM",
    },
    {
        id: 39,
        question:
            "Which annotation is used to mark a method as a request handler in Spring MVC?",
        options: ["@Controller", "@RequestMapping", "@Service", "@Bean"],
        answer: "@RequestMapping",
    },
    {
        id: 40,
        question: "Which principle is Dependency Injection based on?",
        options: [
            "Hollywood Principle",
            "Factory Pattern",
            "Singleton Pattern",
            "Observer Pattern",
        ],
        answer: "Hollywood Principle",
    },
    {
        id: 41,
        question:
            "Which Spring Expression Language (SpEL) symbol is used to reference a bean property?",
        options: ["#", "@", "$", "%"],
        answer: "@",
    },
    {
        id: 42,
        question:
            "Which annotation is used to expose REST endpoints in Spring MVC?",
        options: ["@Controller", "@RestController", "@Service", "@Component"],
        answer: "@RestController",
    },
    {
        id: 43,
        question:
            "Which interface is used to customize bean destruction callbacks?",
        options: [
            "InitializingBean",
            "DisposableBean",
            "BeanFactoryAware",
            "ApplicationContextAware",
        ],
        answer: "DisposableBean",
    },
    {
        id: 44,
        question: "Which configuration style avoids XML completely in Spring?",
        options: [
            "Java-based configuration",
            "Annotation-based configuration",
            "Both Java-based and Annotation-based",
            "XML configuration",
        ],
        answer: "Both Java-based and Annotation-based",
    },
    {
        id: 45,
        question:
            "Which annotation is used to inject configuration values from properties files?",
        options: ["@Value", "@Property", "@Config", "@InjectValue"],
        answer: "@Value",
    },
    {
        id: 46,
        question:
            "Which Spring Boot annotation marks the main application class?",
        options: [
            "@SpringApplication",
            "@SpringBootApplication",
            "@EnableBoot",
            "@Application",
        ],
        answer: "@SpringBootApplication",
    },
    {
        id: 47,
        question:
            "Which file typically contains externalized configuration in Spring Boot?",
        options: [
            "config.xml",
            "application.properties",
            "settings.xml",
            "spring.config",
        ],
        answer: "application.properties",
    },
    {
        id: 48,
        question: "Which Spring annotation is used for method-level security?",
        options: ["@Secured", "@SecureMethod", "@Protected", "@Auth"],
        answer: "@Secured",
    },
    {
        id: 49,
        question:
            "Which Spring Boot feature provides production-ready metrics and monitoring?",
        options: [
            "Spring Data",
            "Spring Actuator",
            "Spring Monitor",
            "Spring Metrics",
        ],
        answer: "Spring Actuator",
    },
    {
        id: 50,
        question:
            "Which Spring profile annotation is used to activate beans for specific environments?",
        options: ["@Env", "@Profile", "@Environment", "@Conditional"],
        answer: "@Profile",
    },
];
