export const questionBank = [
    {
        id: 1,
        question: "What runtime engine does Node.js use to execute JavaScript?",
        options: ["SpiderMonkey", "V8 Engine", "Rhino", "Chakra"],
        answer: "V8 Engine",
    },
    {
        id: 2,
        question: "Which command initializes a new Node.js project?",
        options: ["node init", "npm init", "npm start", "node start"],
        answer: "npm init",
    },
    {
        id: 3,
        question:
            "Which built-in module is used to create a web server in Node.js?",
        options: ["fs", "http", "url", "path"],
        answer: "http",
    },
    {
        id: 4,
        question: "What does module.exports do in Node.js?",
        options: [
            "Exports values to npm registry",
            "Allows values to be imported into other files",
            "Stores data permanently",
            "Runs a module automatically",
        ],
        answer: "Allows values to be imported into other files",
    },
    {
        id: 5,
        question: "Which module is used to work with the file system?",
        options: ["fs", "file", "path", "io"],
        answer: "fs",
    },
    {
        id: 6,
        question: "Which method reads a file asynchronously in Node.js?",
        options: ["fs.read()", "fs.readFile()", "fs.open()", "fs.readSync()"],
        answer: "fs.readFile()",
    },
    {
        id: 7,
        question: "What is the default module system used in Node.js?",
        options: ["CommonJS", "ESModules only", "AMD", "UMD"],
        answer: "CommonJS",
    },
    {
        id: 8,
        question: "Which object contains information about the current module?",
        options: ["process", "module", "global", "exports"],
        answer: "module",
    },
    {
        id: 9,
        question:
            "Which global object provides information about the running Node.js process?",
        options: ["global", "window", "process", "runtime"],
        answer: "process",
    },
    {
        id: 10,
        question: "Which command installs a package locally?",
        options: [
            "npm add package",
            "npm install package",
            "node install package",
            "npm get package",
        ],
        answer: "npm install package",
    },
    {
        id: 11,
        question:
            "Which method is used to include external modules in Node.js?",
        options: ["import()", "include()", "require()", "use()"],
        answer: "require()",
    },
    {
        id: 12,
        question:
            "Which object is used to handle environment variables in Node.js?",
        options: ["env", "process.env", "global.env", "module.env"],
        answer: "process.env",
    },
    {
        id: 13,
        question:
            "Which method is used to write data to a file asynchronously?",
        options: ["fs.write()", "fs.writeFile()", "fs.save()", "fs.append()"],
        answer: "fs.writeFile()",
    },
    {
        id: 14,
        question: "Which command updates npm to the latest version globally?",
        options: [
            "npm update npm",
            "npm install -g npm@latest",
            "node update npm",
            "npm upgrade",
        ],
        answer: "npm install -g npm@latest",
    },
    {
        id: 15,
        question:
            "Which Node.js module helps work with file and directory paths?",
        options: ["fs", "path", "url", "dir"],
        answer: "path",
    },
    {
        id: 16,
        question: "Which function schedules execution after a specified delay?",
        options: ["setTimeout()", "setInterval()", "delay()", "wait()"],
        answer: "setTimeout()",
    },
    {
        id: 17,
        question:
            "Which method is used to execute code repeatedly at fixed intervals?",
        options: ["setTimeout()", "setLoop()", "setInterval()", "repeat()"],
        answer: "setInterval()",
    },
    {
        id: 18,
        question: "Which object is the global namespace in Node.js?",
        options: ["window", "global", "process", "root"],
        answer: "global",
    },
    {
        id: 19,
        question:
            "Which method stops a running timer created with setTimeout()?",
        options: [
            "clearTimeout()",
            "stopTimeout()",
            "cancelTimeout()",
            "endTimeout()",
        ],
        answer: "clearTimeout()",
    },
    {
        id: 20,
        question:
            "Which built-in module is used to work with operating system-related information?",
        options: ["os", "system", "process", "env"],
        answer: "os",
    },
    {
        id: 21,
        question:
            "Which method is used to append data to a file asynchronously?",
        options: [
            "fs.writeAppend()",
            "fs.appendFile()",
            "fs.addFile()",
            "fs.insertFile()",
        ],
        answer: "fs.appendFile()",
    },
    {
        id: 22,
        question:
            "Which object is used to handle incoming HTTP requests in Node.js?",
        options: ["req", "res", "httpRequest", "requestHandler"],
        answer: "req",
    },
    {
        id: 23,
        question:
            "Which object is used to send responses in a Node.js HTTP server?",
        options: ["req", "res", "responseHandler", "send"],
        answer: "res",
    },
    {
        id: 24,
        question: "Which command runs a Node.js application?",
        options: ["npm run app", "node filename.js", "node start", "run node"],
        answer: "node filename.js",
    },
    {
        id: 25,
        question:
            "Which module helps compress HTTP responses in Node.js applications?",
        options: ["compress", "zlib", "gzip", "crypto"],
        answer: "zlib",
    },
    {
        id: 26,
        question:
            "Which event is emitted when a readable stream has finished reading data?",
        options: ["finish", "end", "close", "done"],
        answer: "end",
    },
    {
        id: 27,
        question: "Which Node.js feature allows non-blocking I/O operations?",
        options: [
            "Synchronous execution",
            "Event-driven architecture",
            "Thread-based execution",
            "Blocking API",
        ],
        answer: "Event-driven architecture",
    },
    {
        id: 28,
        question:
            "Which object is used to access command-line arguments in Node.js?",
        options: ["process.argv", "global.args", "module.args", "node.args"],
        answer: "process.argv",
    },
    {
        id: 29,
        question:
            "Which method converts a JavaScript object into a JSON string?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.object()",
            "JSON.convert()",
        ],
        answer: "JSON.stringify()",
    },
    {
        id: 30,
        question: "Which method parses a JSON string into a JavaScript object?",
        options: [
            "JSON.parse()",
            "JSON.stringify()",
            "JSON.read()",
            "JSON.decode()",
        ],
        answer: "JSON.parse()",
    },
    {
        id: 31,
        question:
            "Which method is used to create a new Promise in JavaScript (Node.js)?",
        options: [
            "new Promise()",
            "Promise.create()",
            "Promise.new()",
            "createPromise()",
        ],
        answer: "new Promise()",
    },
    {
        id: 32,
        question:
            "Which keyword is used to handle asynchronous operations more cleanly in modern Node.js?",
        options: ["await", "defer", "yield", "pause"],
        answer: "await",
    },
    {
        id: 33,
        question:
            "Which function is used to handle errors in asynchronous callbacks?",
        options: ["try-catch", "Error-first callback", "throw", "rejectOnly"],
        answer: "Error-first callback",
    },
    {
        id: 34,
        question:
            "Which built-in Node.js module is used for cryptographic functionality?",
        options: ["secure", "crypto", "encrypt", "hash"],
        answer: "crypto",
    },
    {
        id: 35,
        question:
            "Which method is used to check if a file exists synchronously?",
        options: [
            "fs.existsSync()",
            "fs.check()",
            "fs.fileExists()",
            "fs.verify()",
        ],
        answer: "fs.existsSync()",
    },
    {
        id: 36,
        question:
            "Which object is used to create buffers for handling binary data?",
        options: ["Binary", "Buffer", "Data", "Blob"],
        answer: "Buffer",
    },
    {
        id: 37,
        question: "Which Node.js module helps work with URLs?",
        options: ["http", "url", "path", "router"],
        answer: "url",
    },
    {
        id: 38,
        question: "Which method is used to exit a Node.js process?",
        options: ["process.stop()", "process.exit()", "exit()", "stop()"],
        answer: "process.exit()",
    },
    {
        id: 39,
        question: "Which module is used to handle child processes in Node.js?",
        options: ["process", "child_process", "cluster", "worker"],
        answer: "child_process",
    },
    {
        id: 40,
        question: "Which module is used to create secure HTTPS servers?",
        options: ["http", "secure", "https", "tls"],
        answer: "https",
    },
    {
        id: 41,
        question:
            "Which Node.js module enables clustering to take advantage of multi-core systems?",
        options: ["worker", "cluster", "multi", "thread"],
        answer: "cluster",
    },
    {
        id: 42,
        question:
            "Which method is used to listen for incoming connections on a server?",
        options: [
            "server.start()",
            "server.listen()",
            "server.run()",
            "server.open()",
        ],
        answer: "server.listen()",
    },
    {
        id: 43,
        question:
            "Which event is emitted when a writable stream finishes writing data?",
        options: ["end", "finish", "close", "complete"],
        answer: "finish",
    },
    {
        id: 44,
        question: "Which Node.js API is used to handle DNS lookups?",
        options: ["net", "dns", "url", "lookup"],
        answer: "dns",
    },
    {
        id: 45,
        question:
            "Which file typically contains project metadata and dependencies in a Node.js project?",
        options: ["config.json", "package.json", "node.json", "app.json"],
        answer: "package.json",
    },
    {
        id: 46,
        question: "Which method is used to import ES Modules in Node.js?",
        options: ["require", "include", "import", "load"],
        answer: "import",
    },
    {
        id: 47,
        question: "Which command runs a script defined in package.json?",
        options: [
            "node run",
            "npm run scriptName",
            "npm execute",
            "node scriptName",
        ],
        answer: "npm run scriptName",
    },
    {
        id: 48,
        question:
            "Which method is used to resolve a file path to an absolute path?",
        options: [
            "path.resolve()",
            "path.join()",
            "path.absolute()",
            "fs.resolve()",
        ],
        answer: "path.resolve()",
    },
    {
        id: 49,
        question: "Which method creates a readable stream from a file?",
        options: [
            "fs.readStream()",
            "fs.createReadStream()",
            "fs.openStream()",
            "fs.streamRead()",
        ],
        answer: "fs.createReadStream()",
    },
    {
        id: 50,
        question:
            "Which Node.js feature enables asynchronous programming without blocking the main thread?",
        options: [
            "Event Loop",
            "Synchronous API",
            "Thread Pool Only",
            "Blocking IO",
        ],
        answer: "Event Loop",
    },
];
