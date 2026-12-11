(() => {
  const pathRows = [
    ["web-developer", "Web Developer", "Build accessible, responsive websites from the first HTML tag to a full-stack project.", "HTML, CSS, JavaScript", 42, "A responsive personal portfolio", [
      ["Beginner", ["HTML page structure", "Build a page with semantic elements, headings, lists, links, and accessible form labels."], ["CSS styling basics", "Use selectors, the box model, spacing, color, and readable type to style a page."]],
      ["Intermediate", ["Responsive layouts", "Combine flexible CSS layouts and media queries to support phone and desktop screens."], ["JavaScript interactions", "Select page elements, respond to events, and validate a simple form with JavaScript."]],
      ["Advanced", ["APIs and data", "Request JSON from an API and handle loading, success, and error states."], ["Production-ready web app", "Plan reusable components, test important behavior, and prepare a site for deployment."]]
    ]],
    ["app-developer", "App Developer", "Learn app fundamentals, mobile interfaces, device testing, and API integration.", "JavaScript, React Native", 48, "A mobile habit tracker", [
      ["Beginner", ["Programming for apps", "Use variables, conditions, arrays, and functions to describe app behavior."], ["Plan a mobile screen", "Sketch a clear screen and identify its controls, content, and navigation."]],
      ["Intermediate", ["Reusable app components", "Build reusable React Native components and pass them the data they need."], ["Navigation and state", "Move between screens and update app state after a user action."]],
      ["Advanced", ["Connect to an API", "Load remote data safely and show clear progress and error states."], ["Test and release", "Check different screen sizes, improve accessibility, and prepare a release build."]]
    ]],
    ["python-developer", "Python Developer", "Move from Python basics to a tested program that works with real data.", "Python", 36, "A command-line study planner", [
      ["Beginner", ["Python values and decisions", "Use variables, strings, numbers, and if statements to make a small program respond."], ["Loops and functions", "Repeat safe operations with loops and package reusable steps into functions."]],
      ["Intermediate", ["Collections and files", "Organize information with lists and dictionaries, then read and write a text file."], ["Errors and tests", "Handle expected input errors and write small tests for important behavior."]],
      ["Advanced", ["Modules and APIs", "Split code into modules and work with structured data returned by an API."], ["Build a Python tool", "Combine validation, tests, and clear responsibilities in a useful small application."]]
    ]],
    ["c-cpp-programmer", "C/C++ Programmer", "Understand memory, types, functions, and structured native programs.", "C and C++", 52, "A terminal-based inventory manager", [
      ["Beginner", ["C and C++ program structure", "Compile a small program and understand its entry point, statements, and output."], ["Types and control flow", "Choose simple types and use conditions and loops to control a program."]],
      ["Intermediate", ["Functions and arrays", "Split work into functions and process a bounded collection of values."], ["Structures and safe input", "Represent related data and validate input before using it."]],
      ["Advanced", ["Memory and ownership", "Understand object lifetime and use safer ownership patterns when managing resources."], ["Native project design", "Organize multiple source files and test core data operations."]]
    ]],
    ["java-developer", "Java Developer", "Learn object-oriented Java and build a maintainable application.", "Java", 46, "A library lending tracker", [
      ["Beginner", ["Java syntax and types", "Compile and run a Java program with variables, decisions, loops, and methods."], ["Methods and collections", "Use methods and standard collections to work with groups of values."]],
      ["Intermediate", ["Classes and objects", "Model real items with classes, fields, constructors, and methods."], ["Errors and file input", "Handle expected errors and read structured information from a file."]],
      ["Advanced", ["Interfaces and generics", "Use interfaces and generic types to create reusable, clear APIs."], ["Organize a Java application", "Separate responsibilities, test behavior, and build a maintainable application."]]
    ]],
    ["linux-administrator", "Linux Administrator", "Practice Linux navigation, permissions, packages, processes, and safe operations.", "Linux shell", 32, "A Linux workstation setup checklist", [
      ["Beginner", ["Files and directories", "Navigate the Linux file system and inspect files with safe read-only commands."], ["Users and permissions", "Understand ownership and permission bits before changing access."]],
      ["Intermediate", ["Packages and services", "Review package-manager and service-manager status before making changes."], ["Processes and logs", "Inspect running processes and logs to gather evidence when troubleshooting."]],
      ["Advanced", ["Network troubleshooting", "Check addresses, name resolution, and connectivity using an orderly checklist."], ["Safe administration routine", "Plan least-privilege maintenance, backups, and change verification."]]
    ]],
    ["ubuntu-server-beginner", "Ubuntu Server Beginner", "Learn server setup, remote access, services, and basic networking.", "Ubuntu Server", 30, "A documented static web server", [
      ["Beginner", ["Server roles and installation", "Understand server purpose and plan a careful Ubuntu Server installation."], ["Users and SSH access", "Use dedicated accounts and explain the purpose of secure remote access."]],
      ["Intermediate", ["Packages and services", "Review package sources and inspect service status before managing software."], ["IP addresses and firewall basics", "Understand addressing and plan only the network access a service needs."]],
      ["Advanced", ["Deploy a web server", "Plan a basic web-server setup and document the files and service involved."], ["Monitor and maintain", "Check service health, logs, backups, and update plans for a small server."]]
    ]]
  ];

  const answerSlots = [0, 1, 2, 3];
  const distractors = [
    "It replaces the operating system.",
    "It is only useful for changing screen colors.",
    "It runs automatically without any input or setup."
  ];

  const paths = pathRows.map(([id, name, description, technologies, hours, project, levels], pathIndex) => ({
    id, name, description, technologies, hours, project,
    levels: levels.map(([levelName, firstLesson, secondLesson], levelIndex) => ({
      name: levelName,
      lessons: [firstLesson, secondLesson].map(([title, summary], lessonIndex) => {
        const answer = (pathIndex + levelIndex + lessonIndex) % 4;
        let distractorIndex = 0;
        const options = answerSlots.map((slot, optionIndex) => optionIndex === answer
          ? summary
          : distractors[(pathIndex + levelIndex + lessonIndex + distractorIndex++) % distractors.length]);
        const key = `${id}-l${levelIndex + 1}-${lessonIndex}`;
        return {
          key, title, summary, minutes: 15 + levelIndex * 7 + lessonIndex * 5,
          question: `Which statement best describes ${title.toLowerCase()}?`,
          options, answer,
          example: `// ${title}\n// Focus: ${summary}\n// Next: make one small change and test it.`
        };
      })
    }))
  }));

  const projects = [
    { id: "html-profile", title: "Personal profile page", language: "HTML", difficulty: "Beginner", minutes: 35, instructions: ["Create an index.html document with a clear page title.", "Add a main heading, a short introduction, and a list of interests.", "Include a contact link and use meaningful HTML elements.", "Open the file in a browser and check that every link has a useful label."], code: "<main>\n  <h1>About me</h1>\n  <p>I am learning to build for the web.</p>\n  <ul><li>Design</li><li>Programming</li></ul>\n</main>", expected: "A readable single-page profile with a heading, introduction, list, and working link." },
    { id: "css-card", title: "Responsive course card", language: "CSS", difficulty: "Beginner", minutes: 40, instructions: ["Create a card with a title, description, and action link.", "Use spacing, readable colors, and rounded corners.", "Use a flexible width so the card fits narrow screens.", "Resize the browser and verify the card remains readable."], code: ".card {\n  width: min(100%, 28rem);\n  padding: 1.5rem;\n  border-radius: 1rem;\n  background: #171a2a;\n  color: white;\n}", expected: "A polished card that stays within its container on both mobile and desktop." },
    { id: "js-quiz", title: "Interactive quiz question", language: "JavaScript", difficulty: "Beginner", minutes: 50, instructions: ["Write one question and three answer choices.", "Store the correct answer and the learner's selection.", "Show clear feedback after checking the answer.", "Try correct and incorrect answers to test both states."], code: "const correctAnswer = 'HTML';\nfunction checkAnswer(answer) {\n  return answer === correctAnswer\n    ? 'Correct!'\n    : 'Try again.';\n}", expected: "A question that gives useful feedback for both correct and incorrect choices." },
    { id: "python-planner", title: "Study session planner", language: "Python", difficulty: "Beginner", minutes: 55, instructions: ["Ask for a study topic and a number of minutes.", "Reject blank topics and invalid or negative time values.", "Print a friendly summary of the planned session.", "Test normal input and at least two invalid inputs."], code: "topic = input('What will you study? ').strip()\nminutes = int(input('Minutes: '))\nif topic and minutes > 0:\n    print(f'Study {topic} for {minutes} minutes.')\nelse:\n    print('Enter a topic and a positive time.')", expected: "A small planner that validates its inputs and prints a helpful session summary." },
    { id: "c-counter", title: "C number counter", language: "C", difficulty: "Intermediate", minutes: 65, instructions: ["Read a positive whole number from the user.", "Use a loop to count from one up to that number.", "Check that input is valid before using it.", "Compile with warnings enabled and test small and invalid values."], code: "#include <stdio.h>\n\nint main(void) {\n    int limit = 5;\n    for (int i = 1; i <= limit; i++) {\n        printf(\"%d\\n\", i);\n    }\n    return 0;\n}", expected: "A compiled program that counts reliably and handles unexpected input safely." },
    { id: "cpp-inventory", title: "C++ inventory list", language: "C++", difficulty: "Intermediate", minutes: 75, instructions: ["Represent an item with a name and quantity.", "Store several items in a vector.", "Print a formatted inventory summary.", "Test empty inventory and more than one item."], code: "#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Item { std::string name; int quantity; };\nint main() {\n    std::vector<Item> items{{\"Notebook\", 3}};\n    for (const auto& item : items)\n        std::cout << item.name << \": \" << item.quantity << '\\n';\n}", expected: "A small inventory program that stores and displays multiple named items." },
    { id: "java-library", title: "Java library tracker", language: "Java", difficulty: "Intermediate", minutes: 75, instructions: ["Create a Book class with a title and borrowed state.", "Add a method to borrow and return a book.", "Create a few books and display their status.", "Test that a book cannot be borrowed twice without being returned."], code: "class Book {\n  private final String title;\n  private boolean borrowed;\n  Book(String title) { this.title = title; }\n  boolean borrow() {\n    if (borrowed) return false;\n    borrowed = true;\n    return true;\n  }\n}", expected: "A simple object-based library tracker with clear borrow-state behavior." },
    { id: "linux-checklist", title: "Linux workspace checklist", language: "Linux", difficulty: "Beginner", minutes: 30, instructions: ["Use the Study Easy simulated terminal only.", "Check your location and list the sample files.", "Create a MyProjects folder and a hello.txt file inside it.", "List the folder contents and confirm the result."], code: "pwd\nls\nmkdir MyProjects\ntouch MyProjects/hello.txt\nls MyProjects", expected: "A simulated MyProjects folder containing hello.txt. No real computer files are changed." }
  ];

  window.STUDY_EASY_ACADEMY = { paths, projects };
})();
