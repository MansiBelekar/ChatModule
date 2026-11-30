document.addEventListener('DOMContentLoaded', function() {
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    // Array of Q&A pairs
    const qaPairs = [
        { question: "What is HTML?", answer: "HTML stands for HyperText Markup Language. It's the standard markup language for creating web pages." },
        { question: "What is CSS?", answer: "CSS stands for Cascading Style Sheets. It's used to describe the presentation of a document written in HTML." },
        { question: "What is JavaScript?", answer: "JavaScript is a programming language that enables interactive web pages and is an essential part of web applications." },
        { question: "What is a variable in programming?", answer: "A variable is a storage location paired with an associated symbolic name, which contains some known or unknown quantity of information referred to as a value." },
        { question: "What is a function?", answer: "A function is a block of code designed to perform a particular task. It's executed when 'called' or 'invoked'." },
        { question: "What is an array?", answer: "An array is a data structure that stores a collection of elements, typically of the same type, in a contiguous block of memory." },
        { question: "What is responsive design?", answer: "Responsive design is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes." },
        { question: "What is Git?", answer: "Git is a distributed version control system for tracking changes in source code during software development." },
        { question: "What is a database?", answer: "A database is an organized collection of data, generally stored and accessed electronically from a computer system." },
        { question: "What is an API?", answer: "API stands for Application Programming Interface. It's a set of rules and protocols for accessing a web-based software application or web tool." },
        { question: "What is debugging?", answer: "Debugging is the process of finding and resolving bugs (defects or problems) within computer programs, software, or systems." },
        { question: "What is a loop in programming?", answer: "A loop is a sequence of instructions that is continually repeated until a certain condition is reached." },
        { question: "What is object-oriented programming?", answer: "Object-oriented programming is a programming paradigm based on the concept of 'objects', which can contain data and code." },
        { question: "What is a framework?", answer: "A framework is a platform for developing software applications. It provides a foundation on which software developers can build programs." },
        { question: "What is version control?", answer: "Version control is a system that records changes to a file or set of files over time so that you can recall specific versions later." },
        // React Q&A
        { question: "What is React?", answer: "React is a JavaScript library for building user interfaces, particularly for web applications. It allows developers to create reusable UI components." },
        { question: "What are React components?", answer: "React components are the building blocks of a React application. They are reusable pieces of code that return JSX to render part of the UI." },
        { question: "What is JSX?", answer: "JSX is a syntax extension for JavaScript used in React. It allows you to write HTML-like code in your JavaScript files." },
        { question: "What are React hooks?", answer: "React hooks are functions that let you use state and other React features in functional components. Examples include useState, useEffect, and useContext." },
        { question: "What is the virtual DOM in React?", answer: "The virtual DOM is a lightweight representation of the actual DOM. React uses it to optimize updates by comparing changes and only updating what's necessary." },
        // JavaScript Q&A
        { question: "What is a closure in JavaScript?", answer: "A closure is a function that has access to its own scope, the outer function's scope, and the global scope. It allows for data privacy and function factories." },
        { question: "What are promises in JavaScript?", answer: "Promises are objects representing the eventual completion or failure of an asynchronous operation. They help handle asynchronous code more elegantly." },
        { question: "What is async/await?", answer: "Async/await is a syntax for handling asynchronous operations in JavaScript. It makes asynchronous code look synchronous and is built on top of promises." },
        { question: "What is the difference between let, const, and var?", answer: "Var is function-scoped, let and const are block-scoped. Const prevents reassignment of the variable, while let allows it." },
        { question: "What is hoisting in JavaScript?", answer: "Hoisting is JavaScript's behavior of moving declarations to the top of their scope. Variables declared with var are hoisted, but their initialization isn't." },
        // Node.js Q&A
        { question: "What is Node.js?", answer: "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server side." },
        { question: "What is NPM?", answer: "NPM stands for Node Package Manager. It's the default package manager for Node.js and is used to install, share, and manage JavaScript packages." },
        { question: "What are Node.js modules?", answer: "Modules in Node.js are reusable blocks of code whose existence doesn't accidentally impact other code. They help in organizing and structuring applications." },
        { question: "What is the event loop in Node.js?", answer: "The event loop is what allows Node.js to perform non-blocking I/O operations. It handles asynchronous operations by offloading them to the system kernel." },
        { question: "What is package.json?", answer: "Package.json is a file that contains metadata about the project and its dependencies. It's created when you initialize a Node.js project with npm init." },
        // Express.js Q&A
        { question: "What is Express.js?", answer: "Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications." },
        { question: "What is middleware in Express?", answer: "Middleware functions are functions that have access to the request object (req), the response object (res), and the next middleware function in the application's request-response cycle." },
        { question: "What is routing in Express?", answer: "Routing refers to determining how an application responds to a client request to a particular endpoint, which is a URI (or path) and a specific HTTP request method (GET, POST, etc.)." },
        { question: "What is app.use() in Express?", answer: "app.use() is used to mount middleware functions at a specified path. It's commonly used for setting up middleware like body parsers, CORS, etc." },
        { question: "What are Express route parameters?", answer: "Route parameters are named URL segments that are used to capture the values specified at their position in the URL. They are denoted by a colon (:) followed by the parameter name." },
        // More Web Development Q&A
        { question: "What is AJAX?", answer: "AJAX stands for Asynchronous JavaScript and XML. It's a technique for creating fast and dynamic web pages by exchanging data with a server behind the scenes." },
        { question: "What is JSON?", answer: "JSON stands for JavaScript Object Notation. It's a lightweight data-interchange format that's easy for humans to read and write, and easy for machines to parse and generate." },
        { question: "What is REST?", answer: "REST stands for Representational State Transfer. It's an architectural style for designing networked applications, often used for web services." },
        { question: "What is CORS?", answer: "CORS stands for Cross-Origin Resource Sharing. It's a mechanism that allows restricted resources on a web page to be requested from another domain outside the domain from which the first resource was served." },
        { question: "What is a web server?", answer: "A web server is software and hardware that uses HTTP and other protocols to respond to client requests made over the World Wide Web." },
        // Day-to-day Questions
        { question: "How do I center a div horizontally?", answer: "You can center a div horizontally using CSS by setting margin: 0 auto; on the div, and giving it a width." },
        { question: "How do I center a div vertically?", answer: "To center a div vertically, you can use flexbox: set display: flex; align-items: center; on the parent, or use CSS Grid." },
        { question: "What is the box model in CSS?", answer: "The CSS box model describes the rectangular boxes that are generated for elements in the document tree and laid out according to the visual formatting model." },
        { question: "How do I make a website responsive?", answer: "Use media queries in CSS to apply different styles for different screen sizes, and use flexible units like percentages or viewport units." },
        { question: "What is semantic HTML?", answer: "Semantic HTML uses HTML markup to reinforce the semantics, or meaning, of the information in webpages rather than merely to define its presentation." },
        { question: "How do I optimize website performance?", answer: "Optimize images, minify CSS/JS, use caching, reduce HTTP requests, and consider lazy loading for images and content." },
        { question: "What is a CSS preprocessor?", answer: "A CSS preprocessor is a program that lets you generate CSS from the preprocessor's own unique syntax. Examples include Sass, Less, and Stylus." },
        { question: "How do I handle form validation?", answer: "You can use HTML5 attributes like required, pattern, and JavaScript for custom validation, or libraries like Formik for React." },
        { question: "What is localStorage?", answer: "localStorage is a web storage object that allows you to store key-value pairs in the browser with no expiration date." },
        { question: "How do I make an HTTP request in JavaScript?", answer: "You can use the Fetch API or XMLHttpRequest. Modern code often uses fetch() for making HTTP requests." }
    ];

    // Function to add a message
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Load Q&A pairs as messages
    qaPairs.forEach(pair => {
        addMessage(pair.question, 'bot');
        addMessage(pair.answer, 'user');
    });

    // Handle send button click
    sendBtn.addEventListener('click', function() {
        const message = userInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            userInput.value = '';
            // Simple response (you can expand this)
            setTimeout(() => {
                addMessage("I'm a simple chatbot. Ask me about programming concepts!", 'bot');
            }, 1000);
        }
    });

    // Handle Enter key
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });
});