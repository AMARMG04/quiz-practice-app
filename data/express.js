export const questionBank = [
    {
        id: 1,
        question:
            "Which package is commonly used to create an Express application?",
        options: [
            "express()",
            "new Express()",
            "require('express')()",
            "express.create()",
        ],
        answer: "require('express')()",
    },
    {
        id: 2,
        question: "Which method is used to define a GET route in Express?",
        options: ["app.route()", "app.get()", "app.fetch()", "app.request()"],
        answer: "app.get()",
    },
    {
        id: 3,
        question: "Which object represents the HTTP request in Express?",
        options: ["request", "req", "res", "http"],
        answer: "req",
    },
    {
        id: 4,
        question: "Which object is used to send responses in Express?",
        options: ["response", "res", "req", "send"],
        answer: "res",
    },
    {
        id: 5,
        question: "Which method is used to send JSON responses in Express?",
        options: [
            "res.sendJSON()",
            "res.json()",
            "res.output()",
            "res.returnJSON()",
        ],
        answer: "res.json()",
    },
    {
        id: 6,
        question: "Which middleware is used to parse JSON request bodies?",
        options: [
            "express.json()",
            "bodyParser.json()",
            "jsonParser()",
            "app.parseJSON()",
        ],
        answer: "express.json()",
    },
    {
        id: 7,
        question: "Which method is used to serve static files in Express?",
        options: [
            "app.static()",
            "express.static()",
            "app.files()",
            "serve.static()",
        ],
        answer: "express.static()",
    },
    {
        id: 8,
        question: "Which HTTP verb is used to update a resource completely?",
        options: ["POST", "GET", "PUT", "PATCH"],
        answer: "PUT",
    },
    {
        id: 9,
        question: "Which HTTP verb is typically used for partial updates?",
        options: ["PUT", "POST", "PATCH", "GET"],
        answer: "PATCH",
    },
    {
        id: 10,
        question: "Which method starts an Express server?",
        options: ["app.run()", "app.listen()", "app.start()", "app.execute()"],
        answer: "app.listen()",
    },
    {
        id: 11,
        question: "Which method is used to define a POST route in Express?",
        options: ["app.post()", "app.send()", "app.create()", "app.push()"],
        answer: "app.post()",
    },
    {
        id: 12,
        question:
            "Which property is used to access query string parameters in Express?",
        options: ["req.params", "req.body", "req.query", "req.urlParams"],
        answer: "req.query",
    },
    {
        id: 13,
        question:
            "Which property is used to access route parameters in Express?",
        options: ["req.query", "req.params", "req.body", "req.routeParams"],
        answer: "req.params",
    },
    {
        id: 14,
        question: "Which middleware function signature is correct in Express?",
        options: [
            "(req, res)",
            "(req, res, next)",
            "(res, req, next)",
            "(request, response)",
        ],
        answer: "(req, res, next)",
    },
    {
        id: 15,
        question: "Which method passes control to the next middleware?",
        options: ["continue()", "next()", "pass()", "forward()"],
        answer: "next()",
    },
    {
        id: 16,
        question:
            "Which middleware is used for handling Cross-Origin Resource Sharing (CORS)?",
        options: ["express-cors", "cors", "cross-origin", "origin-middleware"],
        answer: "cors",
    },
    {
        id: 17,
        question:
            "Which method is used to send an HTTP status code with response?",
        options: [
            "res.code()",
            "res.status()",
            "res.setStatus()",
            "res.httpStatus()",
        ],
        answer: "res.status()",
    },
    {
        id: 18,
        question: "Which method is used to redirect a client to another URL?",
        options: [
            "res.move()",
            "res.redirect()",
            "res.forward()",
            "res.route()",
        ],
        answer: "res.redirect()",
    },
    {
        id: 19,
        question: "Which method ends the response process in Express?",
        options: ["res.end()", "res.close()", "res.finish()", "res.stop()"],
        answer: "res.end()",
    },
    {
        id: 20,
        question: "Which template engine is commonly used with Express?",
        options: ["EJS", "JSP", "Thymeleaf", "Blade"],
        answer: "EJS",
    },
    {
        id: 21,
        question:
            "Which method is used to handle all HTTP methods for a specific route in Express?",
        options: ["app.any()", "app.all()", "app.routeAll()", "app.method()"],
        answer: "app.all()",
    },
    {
        id: 22,
        question:
            "Which function is used to create a new Express Router instance?",
        options: [
            "express.createRouter()",
            "express.Router()",
            "new Router()",
            "app.Router()",
        ],
        answer: "express.Router()",
    },
    {
        id: 23,
        question: "Which middleware is used to parse URL-encoded bodies?",
        options: [
            "express.urlencoded()",
            "bodyParser.urlencoded()",
            "Both express.urlencoded() and bodyParser.urlencoded()",
            "urlParser()",
        ],
        answer: "express.urlencoded()",
    },
    {
        id: 24,
        question: "Which method sets HTTP response headers in Express?",
        options: [
            "res.set()",
            "res.header()",
            "Both res.set() and res.header()",
            "res.headers()",
        ],
        answer: "Both res.set() and res.header()",
    },
    {
        id: 25,
        question: "Which function handles errors in Express middleware?",
        options: [
            "(req, res, next)",
            "(err, req, res, next)",
            "(error, next)",
            "(req, error, res)",
        ],
        answer: "(err, req, res, next)",
    },
    {
        id: 26,
        question: "Which method chains route handlers for the same route?",
        options: ["app.chain()", "app.route()", "app.combine()", "app.link()"],
        answer: "app.route()",
    },
    {
        id: 27,
        question: "Which middleware helps log HTTP requests in Express?",
        options: ["logger", "morgan", "express-log", "debug"],
        answer: "morgan",
    },
    {
        id: 28,
        question: "Which method sends a file as response in Express?",
        options: [
            "res.sendFile()",
            "res.file()",
            "res.attach()",
            "res.downloadFile()",
        ],
        answer: "res.sendFile()",
    },
    {
        id: 29,
        question: "Which method is used to download a file in Express?",
        options: [
            "res.getFile()",
            "res.sendFile()",
            "res.download()",
            "res.export()",
        ],
        answer: "res.download()",
    },
    {
        id: 30,
        question: "Which method renders a template with dynamic data?",
        options: [
            "res.template()",
            "res.view()",
            "res.render()",
            "res.display()",
        ],
        answer: "res.render()",
    },
    {
        id: 31,
        question:
            "Which property is used to access the request body in Express?",
        options: ["req.data", "req.body", "req.payload", "req.content"],
        answer: "req.body",
    },
    {
        id: 32,
        question:
            "Which middleware is commonly used for session management in Express?",
        options: [
            "express-session",
            "cookie-session",
            "Both express-session and cookie-session",
            "session-handler",
        ],
        answer: "express-session",
    },
    {
        id: 33,
        question: "Which method is used to set cookies in Express?",
        options: [
            "res.setCookie()",
            "res.cookie()",
            "res.addCookie()",
            "res.sendCookie()",
        ],
        answer: "res.cookie()",
    },
    {
        id: 34,
        question: "Which middleware is used to parse cookies in Express?",
        options: [
            "cookie-handler",
            "express-cookie",
            "cookie-parser",
            "parse-cookie",
        ],
        answer: "cookie-parser",
    },
    {
        id: 35,
        question: "Which method removes a cookie in Express?",
        options: [
            "res.deleteCookie()",
            "res.removeCookie()",
            "res.clearCookie()",
            "res.destroyCookie()",
        ],
        answer: "res.clearCookie()",
    },
    {
        id: 36,
        question: "Which property contains the HTTP method of the request?",
        options: ["req.method", "req.type", "req.http", "req.requestType"],
        answer: "req.method",
    },
    {
        id: 37,
        question: "Which property contains the requested URL path?",
        options: ["req.path", "req.route", "req.urlPath", "req.pathname"],
        answer: "req.path",
    },
    {
        id: 38,
        question: "Which middleware is used to secure HTTP headers in Express?",
        options: ["secure", "helmet", "shield", "express-secure"],
        answer: "helmet",
    },
    {
        id: 39,
        question: "Which Express method defines middleware for all routes?",
        options: [
            "app.route()",
            "app.use()",
            "app.allRoutes()",
            "app.middleware()",
        ],
        answer: "app.use()",
    },
    {
        id: 40,
        question: "Which method sends a plain text response in Express?",
        options: [
            "res.text()",
            "res.send()",
            "res.writeText()",
            "res.output()",
        ],
        answer: "res.send()",
    },
    {
        id: 41,
        question: "Which method defines a DELETE route in Express?",
        options: [
            "app.remove()",
            "app.delete()",
            "app.destroy()",
            "app.delRoute()",
        ],
        answer: "app.delete()",
    },
    {
        id: 42,
        question: "Which HTTP status code represents 'Not Found'?",
        options: ["200", "301", "404", "500"],
        answer: "404",
    },
    {
        id: 43,
        question: "Which HTTP status code represents 'Internal Server Error'?",
        options: ["400", "403", "404", "500"],
        answer: "500",
    },
    {
        id: 44,
        question:
            "Which method is used to send a response with a specific status code and message?",
        options: [
            "res.status().send()",
            "res.code().send()",
            "res.http().send()",
            "res.response().send()",
        ],
        answer: "res.status().send()",
    },
    {
        id: 45,
        question:
            "Which middleware is commonly used to handle file uploads in Express?",
        options: ["multer", "file-upload", "express-upload", "upload-handler"],
        answer: "multer",
    },
    {
        id: 46,
        question:
            "Which method is used to create sub-applications or modular route handlers in Express?",
        options: [
            "express.module()",
            "express.Router()",
            "app.subApp()",
            "app.routerModule()",
        ],
        answer: "express.Router()",
    },
    {
        id: 47,
        question:
            "Which environment variable is commonly used to define the port number in Express applications?",
        options: ["APP_PORT", "PORT", "NODE_PORT", "SERVER_PORT"],
        answer: "PORT",
    },
    {
        id: 48,
        question: "Which method sets the view engine in Express?",
        options: [
            "app.engine()",
            "app.set('view engine', 'engineName')",
            "app.view()",
            "app.template()",
        ],
        answer: "app.set('view engine', 'engineName')",
    },
    {
        id: 49,
        question:
            "Which Express feature allows chaining multiple middleware functions for a single route?",
        options: [
            "Route chaining",
            "Middleware chaining",
            "Callback chaining",
            "Handler chaining",
        ],
        answer: "Middleware chaining",
    },
    {
        id: 50,
        question:
            "Which architectural style is commonly used when building APIs with Express?",
        options: ["SOAP", "REST", "RPC", "Graphical API"],
        answer: "REST",
    },
];
