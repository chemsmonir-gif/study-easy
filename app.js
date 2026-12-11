const courses = {
  web: {
    name: "Web Development",
    short: "Web development",
    description: "Learn how to build beautiful, useful websites from the ground up.",
    icon: "⌘",
    lessons: [
      { title: "Introduction to Web Development", time: "8 min", intro: "Web development is the process of creating websites and web apps that run in a browser. You can start with just a text editor and a browser.", explain: "A website is made from files that a browser reads. HTML gives it structure, CSS makes it look good, and JavaScript adds behavior. These three skills are the foundation of the web.", example: ["html", "<h1>Hello, web!</h1>\n<p>I made my first webpage.</p>"], steps: ["Open a text editor and create a file named index.html.", "Add a heading and a paragraph using the example.", "Save the file, then open it in your browser."], exercise: "Change the heading to your name and add a sentence about what you want to build.", question: "Which three technologies are the usual foundation of the web?", options: ["HTML, CSS, and JavaScript", "Python, SQL, and Java", "React, Figma, and Git", "Wi-Fi, HTTP, and DNS"], answer: 0 },
      { title: "How Websites Work", time: "10 min", intro: "When you visit a website, your browser asks another computer for the files it needs. That computer is called a server.", explain: "Your browser (the client) sends a request using a web address. A server responds with files such as HTML, CSS, images, and JavaScript. The browser puts those files together so you can see and use the page.", example: ["text", "You type a web address\n        ↓\nBrowser asks the server for a page\n        ↓\nServer sends website files\n        ↓\nBrowser displays the page"], steps: ["Enter a web address in your browser.", "The browser looks up the server for that address.", "The server returns the page, and the browser displays it."], exercise: "Describe the journey of a web page in your own words. Which part is the client?", question: "What does a web server do?", options: ["Designs the page colors", "Stores and sends website files when requested", "Runs your keyboard", "Chooses your browser"], answer: 1 },
      { title: "HTML – Build Your First Website", time: "15 min", intro: "HTML (HyperText Markup Language) gives a webpage its structure. It tells the browser which parts are headings, paragraphs, links, and more.", explain: "HTML uses elements written with tags. Most elements have an opening tag and a closing tag. Nest them to show which content belongs together.", example: ["html", "<!doctype html>\n<html>\n  <h1>My first website</h1>\n  <p>I am learning HTML.</p>\n  <a href=\"https://example.com\">A helpful link</a>\n</html>"], steps: ["Create index.html and add the basic HTML structure.", "Put your page title inside an <h1> element.", "Add a paragraph and try a link with an href attribute."], exercise: "Create a page with a heading, two paragraphs, and a link to a website you like.", question: "Which HTML tag creates the largest, main heading?", options: ["<head>", "<h1>", "<p>", "<title>"], answer: 1 },
      { title: "CSS – Design Beautiful Websites", time: "15 min", intro: "CSS (Cascading Style Sheets) controls how your HTML looks. Use it to add colors, spacing, fonts, and layouts.", explain: "A CSS rule has a selector and declarations. The selector chooses an element; declarations set its styles. A class lets you style selected elements with a reusable name.", example: ["css", "body {\n  background: #101426;\n  color: white;\n  font-family: sans-serif;\n}\n\nh1 {\n  color: #91a8ff;\n}"], steps: ["Add a <style> block inside the page's <head>.", "Choose an element, such as body, as your selector.", "Change a property and refresh the browser to see the result."], exercise: "Give your page a background color, choose a readable font, and style its heading.", question: "In a CSS rule, what does the selector choose?", options: ["The file name", "The HTML elements to style", "The page URL", "The browser window size"], answer: 1 },
      { title: "JavaScript – Make Websites Interactive", time: "18 min", intro: "JavaScript is a programming language that makes websites respond to people. It can update content, react to clicks, and work with data.", explain: "You can select an HTML element and listen for events like a button click. A function is a reusable set of instructions that runs when you call it.", example: ["javascript", "const button = document.querySelector(\"button\");\n\nbutton.addEventListener(\"click\", () => {\n  document.querySelector(\"h1\").textContent = \"You did it!\";\n});"], steps: ["Add a button to your HTML.", "Select it in JavaScript with querySelector.", "Listen for a click and change some text."], exercise: "Make a button that changes a paragraph when someone clicks it.", question: "What is an event listener commonly used for?", options: ["Listening for actions such as a click", "Changing a file extension", "Drawing an HTML tag", "Installing a browser"], answer: 0 },
      { title: "Responsive Web Design", time: "12 min", intro: "Responsive design helps a website work well on phones, tablets, and computers. The layout adapts to the space available.", explain: "Start with a flexible layout and use a viewport meta tag. CSS media queries let you adjust styles at certain screen widths. Test by resizing your browser.", example: ["css", "/* Stack cards on smaller screens */\n@media (max-width: 600px) {\n  .cards {\n    grid-template-columns: 1fr;\n  }\n}"], steps: ["Add the viewport meta tag to your HTML head.", "Use flexible widths instead of fixed page widths.", "Add a media query for small screens and test it."], exercise: "Make a two-column layout become one column when the screen is narrow.", question: "What is a CSS media query useful for?", options: ["Saving a webpage", "Applying styles based on screen conditions", "Adding a database", "Connecting to Wi-Fi"], answer: 1 },
      { title: "TypeScript", time: "14 min", intro: "TypeScript adds optional types to JavaScript. Types help you catch some mistakes while you write code.", explain: "A type describes what kind of value a variable should hold. TypeScript checks your code and then can be compiled into JavaScript that browsers understand.", example: ["typescript", "const greeting: string = \"Hello!\";\nconst lessons: number = 10;\n\nfunction welcome(name: string): string {\n  return `Welcome, ${name}!`;\n}"], steps: ["Choose a value such as a name or lesson count.", "Add a type after the variable name using a colon.", "Try changing the value to the wrong type and notice the warning."], exercise: "Write a typed function that takes a person's name and returns a greeting.", question: "What is one benefit of TypeScript?", options: ["It replaces the browser", "It can catch type-related mistakes as you write code", "It makes HTML optional", "It automatically designs your page"], answer: 1 },
      { title: "React.js", time: "16 min", intro: "React is a JavaScript library for building user interfaces from reusable pieces called components.", explain: "A component is a function that returns UI. Components can accept props (input values) and display them. Breaking an interface into components makes larger apps easier to organize.", example: ["jsx", "function Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n\nfunction App() {\n  return <Welcome name=\"Sam\" />;\n}"], steps: ["Think of a small part of a page, such as a greeting.", "Create a component function for that part.", "Use the component in another component and pass it a prop."], exercise: "Imagine a reusable course card. What information would you pass to it as props?", question: "In React, what is a component?", options: ["A reusable piece of user interface", "A database password", "A type of CSS color", "A browser extension"], answer: 0 },
      { title: "Backend Development", time: "14 min", intro: "The backend is the behind-the-scenes part of an app. It handles requests, applies rules, and works with data.", explain: "A backend often exposes an API. The frontend sends a request, the backend processes it, and then returns a response. Backend code can also check permissions and talk to a database.", example: ["javascript", "// A simple example of an API response\nconst course = {\n  title: \"Learn JavaScript\",\n  lessons: 12,\n  published: true\n};\n\n// A server might send this data as JSON."], steps: ["Identify what information a page needs.", "Imagine a request asking the server for that information.", "The backend returns a response, often in JSON."], exercise: "Write down two pieces of data a course page might ask its backend to provide.", question: "What is a typical backend responsibility?", options: ["Styling a button", "Processing requests and returning data", "Choosing a font in the browser", "Drawing a phone screen"], answer: 1 },
      { title: "Database Fundamentals", time: "13 min", intro: "A database stores information so an app can find and use it later. For example, a learning app can store students and their completed lessons.", explain: "Many databases organize information in tables. A table has columns for kinds of information and rows for individual records. Each record should have a way to identify it.", example: ["text", "Students\n+----+----------+------------------+\n| id | name     | email            |\n+----+----------+------------------+\n|  1 | Alex     | alex@example.com |\n+----+----------+------------------+"], steps: ["Pick an object to store, such as a student.", "List the information you need as columns.", "Add a sample row and give it a unique ID."], exercise: "Sketch a table for courses with columns for an ID, title, and lesson count.", question: "In a database table, what does a row usually represent?", options: ["One individual record", "A font style", "A website link", "A programming language"], answer: 0 }
    ]
  },
  app: {
    name: "App Development",
    short: "App development",
    description: "Discover how to plan, build, and launch apps for phones and tablets.",
    icon: "▣",
    lessons: [
      { title: "Introduction to App Development", time: "8 min", intro: "App development is the process of creating software for devices like phones and tablets. Apps help people solve problems, learn, communicate, and have fun.", explain: "An app has an interface people use and logic that makes it work. Some apps run on one platform, while cross-platform tools let you build for more than one from shared code.", example: ["text", "A simple study app might have:\n• A screen for course lessons\n• Buttons to mark lessons complete\n• A place to save your progress"], steps: ["Think of a small problem you would like an app to solve.", "List the screens your app might need.", "Describe what a person can do on each screen."], exercise: "Sketch three screens for an app that helps someone build a daily study habit.", question: "What is an app interface?", options: ["The parts people see and interact with", "A phone's charging port", "A type of database only", "The internet connection"], answer: 0 },
      { title: "Programming Fundamentals", time: "13 min", intro: "Programming means writing clear instructions that a computer can follow. The same basic ideas show up in many programming languages.", explain: "Variables store values, conditionals choose what to do, and loops repeat instructions. A function groups steps so you can reuse them.", example: ["javascript", "const studyMinutes = 20;\n\nif (studyMinutes >= 15) {\n  console.log(\"Great study session!\");\n}"], steps: ["Store a value in a variable.", "Use an if statement to make a decision.", "Change the value and see how the result changes."], exercise: "Write a condition that prints a message when a score is at least 70.", question: "What does a loop help you do?", options: ["Repeat instructions", "Rename a phone", "Style a heading", "Create a screen by itself"], answer: 0 },
      { title: "JavaScript for App Development", time: "14 min", intro: "JavaScript can be used to build the logic and screens of mobile apps, too. Its fundamentals—variables, functions, and events—are useful everywhere.", explain: "Mobile app frameworks connect JavaScript with native phone features. Keep your app's data and actions organized in small, understandable functions.", example: ["javascript", "function addItem(items, newItem) {\n  return [...items, newItem];\n}\n\nconst tasks = [\"Read lesson\"];\nconst updatedTasks = addItem(tasks, \"Try exercise\");"], steps: ["Create a small list of app data.", "Write a function that makes a new copy with an added item.", "Call the function and inspect the updated list."], exercise: "Write a function that adds a new study topic to an array.", question: "Why are small functions useful in an app?", options: ["They group reusable steps", "They turn a phone off", "They replace every screen", "They prevent all bugs automatically"], answer: 0 },
      { title: "React Native", time: "16 min", intro: "React Native lets you build mobile apps for iOS and Android using JavaScript and React ideas.", explain: "Instead of HTML elements, React Native uses components such as View and Text. Your components describe the screen, and React Native renders native interface elements on the device.", example: ["jsx", "import { View, Text } from \"react-native\";\n\nfunction WelcomeScreen() {\n  return (\n    <View>\n      <Text>Welcome to my app!</Text>\n    </View>\n  );\n}"], steps: ["Recognize the screen's containers and text.", "Use View to group content and Text to show words.", "Build the screen from small reusable components."], exercise: "Describe how you would arrange a title and two buttons using nested View components.", question: "Which component displays text in React Native?", options: ["<p>", "<Text>", "<h1>", "<span>"], answer: 1 },
      { title: "Building Your First Mobile App", time: "18 min", intro: "A first app is a chance to practice planning, building a screen, and making an interaction work. Start small and improve one piece at a time.", explain: "Choose one clear goal for the app. Make the main screen first, connect the controls to simple actions, then test on different screen sizes and fix confusing parts.", example: ["text", "Study Buddy: a tiny first-app plan\n1. Show today's study goal.\n2. Add a button to mark it done.\n3. Display a friendly completion message."], steps: ["Write one sentence describing the app's purpose.", "Sketch its main screen and its primary action.", "Build the simplest version, then test the action."], exercise: "Plan a tiny app that helps remember something. Name its one key screen and action.", question: "What is a good way to start a first app?", options: ["Build every feature at once", "Start with one clear goal and a small screen", "Skip testing", "Copy a complicated app exactly"], answer: 1 },
      { title: "Kotlin for Android", time: "15 min", intro: "Kotlin is a modern programming language commonly used to build Android apps. It is designed to be concise and readable.", explain: "Kotlin uses val for values you do not plan to reassign and var for values that can change. Functions use fun, and types can be written after a colon.", example: ["kotlin", "val learner = \"Jordan\"\nvar lessonsDone = 0\n\nfun greeting(name: String): String {\n    return \"Hello, $name!\"\n}"], steps: ["Create a value with val.", "Create a changing count with var.", "Write a function with a name parameter and return value."], exercise: "Add one to lessonsDone and create a function that returns a course title.", question: "In Kotlin, which keyword declares a value that should not be reassigned?", options: ["var", "val", "fun", "let"], answer: 1 },
      { title: "Introduction to Swift for iOS", time: "15 min", intro: "Swift is Apple's programming language for building apps for iPhone, iPad, Mac, and other Apple platforms.", explain: "Swift uses let for constants and var for values that can change. SwiftUI is a framework for describing app interfaces with readable Swift code.", example: ["swift", "let course = \"Swift basics\"\nvar completed = false\n\n// A simple SwiftUI-style view:\nText(\"Hello, learner!\")"], steps: ["Use let for a value that stays the same.", "Use var for a value that can change.", "Think of a screen as a description of the interface to show."], exercise: "Choose whether a user's display name should be a let or a var, and explain why.", question: "Which keyword creates a constant in Swift?", options: ["var", "let", "const", "fixed"], answer: 1 },
      { title: "Connecting Apps to APIs", time: "14 min", intro: "An API is a way for software to request information or actions from another service. Apps use APIs to load things like weather, maps, and course data.", explain: "An app sends a request to an API endpoint. The service sends back a response, often as JSON. Apps should also handle waiting, errors, and missing data.", example: ["javascript", "async function loadGreeting() {\n  const response = await fetch(\"/api/greeting\");\n  const data = await response.json();\n  return data.message;\n}"], steps: ["Identify the information your app needs.", "Send a request to an API endpoint.", "Read the response and show a useful loading or error message."], exercise: "Imagine a book API. What might a search request send, and what information might come back?", question: "What format is often used for API data?", options: ["JSON", "JPEG only", "CSS selectors", "Audio waves"], answer: 0 },
      { title: "App Design and User Experience", time: "12 min", intro: "User experience (UX) is how an app feels to use. Clear screens and predictable actions help people get things done without confusion.", explain: "Good design makes important actions easy to find, uses readable text, and gives feedback when something happens. A quick sketch can reveal problems before you code.", example: ["text", "A friendly submit button:\n• Uses a clear action: “Save lesson”\n• Looks clickable\n• Confirms when saving is complete"], steps: ["Choose the most important action on a screen.", "Make its label clear and its button easy to find.", "Test the screen with someone and ask what they would do next."], exercise: "Improve the wording of a vague button label such as “Go” for a lesson-saving action.", question: "What is a useful UX principle for a primary action?", options: ["Make it hard to find", "Use a clear label and helpful feedback", "Use only tiny text", "Hide whether it worked"], answer: 1 },
      { title: "Publishing an App", time: "13 min", intro: "Publishing makes an app available to other people. Before release, prepare the app, test it, and provide clear information about what it does.", explain: "A release usually includes a tested build, an app name, screenshots, and a description. App stores review submissions, and developers may need to fix issues before approval.", example: ["text", "Before sharing your app:\n✓ Test the main features\n✓ Check text and layouts on devices\n✓ Prepare a clear name and description\n✓ Ask a few people to try it"], steps: ["Test the important flows from beginning to end.", "Prepare a helpful description and screenshots.", "Follow the publishing checklist for your chosen platform."], exercise: "Write a one-sentence app description that tells a new user what it helps them do.", question: "What should you do before publishing an app?", options: ["Skip testing to save time", "Test the main features and prepare clear app details", "Remove all help text", "Publish without checking the screens"], answer: 1 }
    ]
  }
};

function makeLinuxLesson(title, time, intro, explain, example, steps, exercise, question, options, answer) {
  return { title, time, intro, explain, example: ["bash", example], steps, exercise, question, options, answer };
}
courses.linux = {
  name: "Linux & Ubuntu",
  short: "Linux & Ubuntu",
  description: "Learn Linux and Ubuntu from zero to advanced, with simple lessons and practical exercises.",
  icon: "🐧",
  lessons: [
    makeLinuxLesson("What is Linux?", "8 min", "Linux is a family of free, open-source operating systems used on computers, phones, servers, and many other devices.", "Linux is the core part of an operating system. People often say “Linux” to mean a complete system built with the Linux kernel and useful tools. You can learn and explore it without changing your computer by using this website's safe simulator.", "Linux powers laptops, websites, cloud services, and small devices.", ["Read the short description of Linux.", "Notice that Linux is used on many kinds of devices.", "Explore commands in the safe simulator before changing a real system."], "Name one device or service that could use Linux.", "What is Linux best described as?", ["A family of operating systems built around the Linux kernel", "A single brand of laptop", "A web browser", "A kind of internet cable"], 0),
    makeLinuxLesson("What is an Operating System?", "8 min", "An operating system (OS) is the main software that helps people and apps use a computer's hardware.", "The OS manages memory, files, devices, and running apps. Ubuntu, Windows, macOS, and Android are examples of operating systems. Apps ask the OS for services instead of controlling hardware directly.", "Computer hardware ↔ operating system ↔ apps and people", ["Identify the hardware, OS, and apps in a device you use.", "Think of the OS as a helpful manager between apps and hardware.", "Compare two familiar operating systems."], "Write down one job an operating system performs.", "What is a main job of an operating system?", ["Manage hardware and provide services to apps", "Create every website", "Replace the computer's memory", "Connect only to printers"], 0),
    makeLinuxLesson("Linux Distributions Explained", "10 min", "A Linux distribution, or distro, combines the Linux kernel with tools, apps, and a way to install updates.", "Different distros make different choices. Ubuntu focuses on an approachable desktop and regular releases. Debian, Fedora, and Linux Mint are other examples. The underlying Linux ideas are shared, even when the look and included tools differ.", "Linux kernel + system tools + apps + package manager = a distribution", ["Learn the word distribution (often shortened to distro).", "Compare what a desktop-focused distro includes.", "Choose one distro to explore in a virtual machine or simulator."], "Name one reason two distros might look or feel different.", "What does a Linux distribution include?", ["The Linux kernel plus selected tools and software", "Only a computer screen", "A type of keyboard", "One required brand of hardware"], 0),
    makeLinuxLesson("Introduction to Ubuntu", "10 min", "Ubuntu is a popular Linux distribution known for its friendly desktop, helpful documentation, and regular updates.", "Ubuntu is developed by Canonical and a global community. Ubuntu Desktop is designed for personal computers; Ubuntu Server is designed for server tasks. Both use the same broad Ubuntu family and package ecosystem.", "Ubuntu Desktop → everyday computer use\nUbuntu Server → services and server tasks", ["Learn the Ubuntu name and its Linux connection.", "Notice the difference between Desktop and Server editions.", "Use the simulator to explore Linux ideas safely."], "Which Ubuntu edition sounds most useful for a personal laptop?", "Ubuntu is best described as…", ["A Linux distribution", "A computer processor", "A file format", "A web browser"], 0),
    makeLinuxLesson("Linux vs Windows", "10 min", "Linux and Windows are both operating systems. They have different interfaces, software choices, and ways to manage the system.", "Windows is a commercial desktop OS with broad commercial software support. Linux has many distributions, open-source tools, and flexible configuration. Neither choice is best for every person; choose based on your needs, apps, and comfort.", "Both can run apps and manage files.\nLinux commonly uses shells and package managers.\nWindows commonly uses its familiar desktop and settings.", ["Compare how you install apps on each system.", "List the programs you need for school or work.", "Try Ubuntu in a virtual machine before replacing an OS."], "Name one practical factor to check before choosing an operating system.", "Which statement is fair?", ["Linux and Windows are both operating systems with different strengths", "Linux always runs every Windows app", "Windows cannot connect to a network", "All Linux distributions look identical"], 0),
    makeLinuxLesson("Installing Ubuntu", "12 min", "Ubuntu can be installed on a computer or explored in a virtual machine. A virtual machine is a safer way to practice without changing your main system.", "A normal installation may change disk partitions and erase data if the wrong options are selected. Back up files first, follow official Ubuntu documentation, and ask an experienced person for help. For beginners, start with a virtual machine or live USB.", "Beginner practice: use a virtual machine\nBefore a real install: backup → check requirements → read official instructions", ["Choose a virtual machine for a first experiment.", "Back up important data before any real installation.", "Follow the official guide for your device and release."], "Why is trying Ubuntu in a virtual machine a good first step?", "What should you do before a real OS installation?", ["Back up important files and follow trusted instructions", "Delete your backups", "Skip reading the installation steps", "Run random commands as administrator"], 0),
    makeLinuxLesson("Understanding the Ubuntu Desktop", "10 min", "The Ubuntu desktop gives you a visual way to open apps, manage windows, and find files.", "The desktop includes an app launcher, a top bar with system status, and a file manager. You can use the desktop for everyday tasks and open Terminal when you want to learn command-line tools.", "App launcher → open an app\nFiles → browse folders\nTerminal → enter a text command", ["Find the app launcher and open an app.", "Open the file manager and look at your home folder.", "Open Terminal only to practice safe, understood commands."], "Name one task you can do with Ubuntu's file manager.", "What is the Ubuntu file manager for?", ["Browsing and organizing files and folders", "Replacing the operating system", "Sending every file to the internet", "Changing a router's password"], 0),
    makeLinuxLesson("Linux File System", "12 min", "Linux organizes files in one tree that begins at `/`, called the root directory. Folders use forward slashes in their paths.", "Your home folder stores personal files. Paths like `/home/student/notes.txt` describe where a file lives. Linux distinguishes uppercase from lowercase, so `Notes.txt` and `notes.txt` can be different files.", " /              root of the file tree\n /home/student   a user's home folder\n /etc            system configuration files", ["Read a path from left to right, starting at `/`.", "Find your own home folder in the safe terminal.", "Remember that names can be case-sensitive."], "Write an example path to a file inside your home folder.", "What does `/` represent in a Linux path?", ["The root of the file system", "A user's password", "The downloads folder only", "The end of a file name"], 0),
    makeLinuxLesson("Users and Groups", "11 min", "Linux can have multiple user accounts. Groups make it easier to give several users the same access to files or resources.", "A normal user account is safer for everyday work. An administrator can make system-wide changes. Use sudo only for a specific trusted task you understand, and never share passwords.", "whoami  → see the current account\nGroups can organize shared access to files.", ["Use whoami in the safe simulator to see its sample user.", "Learn why everyday work should use a normal account.", "Only grant access to people who need it."], "Why is it safer to use a normal account for everyday work?", "What is a Linux group useful for?", ["Organizing shared access for multiple users", "Making a password visible", "Replacing all user accounts", "Connecting to Wi-Fi automatically"], 0),
    makeLinuxLesson("File Permissions", "12 min", "File permissions control who can read, change, or run a file. Linux shows permissions for the owner, group, and everyone else.", "Read (r) lets someone view a file, write (w) lets them change it, and execute (x) lets them run it. Give only the access that is needed. Avoid broad permission changes, especially on system files.", "r = read   w = write   x = execute\nOwner | Group | Other users", ["Identify the owner, group, and other-user sections.", "Learn what read, write, and execute allow.", "Practice understanding permissions before changing anything."], "Which permission lets a user view a file?", "What does the write permission allow?", ["Changing the file's contents", "Only viewing the file", "Running the file as a program", "Changing the computer's screen"], 0)
  ]
};
courses.server = {
  name: "Ubuntu Server",
  short: "Ubuntu Server",
  description: "Learn the basics of Ubuntu Server, remote access, services, and networking.",
  icon: "▣",
  lessons: [
    makeLinuxLesson("What is Ubuntu Server?", "8 min", "Ubuntu Server is an Ubuntu edition designed to run services for other computers, often without a graphical desktop.", "Servers can host websites, share files, or provide other services. An administrator maintains the system, updates it, and limits access. Our simulator demonstrates concepts only; it is not connected to a real server.", "A server computer → runs a service → answers a network request", ["Choose one service you use online.", "Imagine a server providing that service.", "List one way an administrator keeps it reliable."], "Name one type of service a server could provide.", "What is Ubuntu Server mainly used for?", ["Running services for other computers", "Editing photos only", "Replacing every home computer", "Browsing websites only"], 0),
    makeLinuxLesson("Ubuntu Server Installation", "11 min", "Installing server software requires careful planning. Practice with a virtual machine before using hardware or cloud resources.", "Prepare a backup and follow official documentation. Plan storage, network access, and a strong administrator account. Do not expose a server to the internet until updates, authentication, and firewall rules are understood.", "Safe first practice: create a local virtual machine and use sample data.", ["Read the installation guide for the correct release.", "Practice in a virtual machine, not a production server.", "Make a checklist for updates, accounts, and network access."], "Why should a beginner practice in a virtual machine?", "What is a safe way to learn server installation?", ["Use a local virtual machine and trusted instructions", "Install on a production server without a backup", "Disable all account protections", "Expose a new server before updating it"], 0),
    makeLinuxLesson("Connecting to a Server", "9 min", "A server can be reached over a network using its address and an approved account.", "Before connecting, confirm the server name or IP address and that you are authorized. Remote access should use secure authentication. This lesson explains the idea; it does not connect to any server.", "A computer + network address + approved account + secure connection", ["Confirm that you have permission to access the server.", "Find the correct server address from its administrator.", "Use secure connection guidance provided by your organization."], "What should you confirm before attempting a server connection?", "What is important before connecting to a server?", ["Authorization and the correct server address", "A stranger's password", "The server's private key copied from someone else", "Turning off all security"], 0),
    makeLinuxLesson("Introduction to SSH", "10 min", "SSH is a secure way to connect to and manage a remote computer over a network.", "SSH encrypts a remote session so other people on the network cannot casually read it. Only connect to systems you own or are authorized to use. Check the server identity and use approved keys or account methods.", "ssh username@server-address\n(Use only with a server you are authorized to access.)", ["Learn that SSH is remote and encrypted.", "Use an authorized practice server or a classroom lab.", "Never accept unknown credentials or server identity prompts blindly."], "What does SSH help you do?", "What is SSH designed to provide?", ["A secure remote login to an authorized computer", "A way to make every file public", "An automatic software update", "A type of folder"], 0),
    makeLinuxLesson("Server Users and Permissions", "10 min", "Server accounts should have only the permissions needed for their work. Separate accounts make actions easier to manage and review.", "Use individual accounts, strong authentication, and the least privilege needed. Avoid routine administrator login. Remove access when it is no longer needed, and keep credentials private.", "User → belongs to a group → receives only needed access", ["Give each person their own account.", "Use administrator permissions only for a specific need.", "Review access when responsibilities change."], "What does the principle of least privilege mean?", "Why should server users have only needed permissions?", ["It reduces the impact of mistakes or account misuse", "It makes all accounts administrators", "It shares passwords more easily", "It removes the need for updates"], 0),
    makeLinuxLesson("Installing Software", "10 min", "Ubuntu uses a package manager to find and install software from configured sources.", "APT is Ubuntu's package-management tool. Refreshing package information and installing software are different actions. Read what a package does, use trusted repositories, and understand that system changes can affect other services.", "apt update  → refresh package information\napt install <package>  → request a package installation", ["Learn what a package manager does.", "Use trusted software sources.", "Review a package and its changes before approving an installation."], "Why should software come from trusted sources?", "What does a package manager help with?", ["Finding and managing software packages", "Drawing desktop icons", "Changing a monitor cable", "Sending passwords by email"], 0),
    makeLinuxLesson("Managing Services with systemctl", "11 min", "A service is a background program, such as a web server. systemctl is a tool administrators use to inspect and manage system services.", "Changing services can affect a real machine, so learn the idea in a lab and read documentation first. This course does not run systemctl on your computer. Inspect a service's purpose before making changes.", "systemctl status <service>\nThis is an example of a status check, not run by this lesson.", ["Learn the difference between an app and a background service.", "Look up a service in a safe classroom lab.", "Read the documentation before starting or stopping anything."], "What kind of program is a service?", "What is systemctl commonly used to manage?", ["Background services on a Linux system", "Images in a photo editor", "Browser bookmarks", "A phone's battery"], 0),
    makeLinuxLesson("Understanding IP Addresses", "9 min", "An IP address is a number that helps identify a device or network interface so data can be delivered across a network.", "Private addresses are commonly used inside homes and offices. Public addresses help networks communicate over the internet. An address can change, and it does not by itself reveal a person's exact identity.", "Example documentation address: 192.0.2.10\n(Reserved for examples; not a real service to connect to.)", ["Recognize that an IP address is used for network delivery.", "Learn the difference between private and public addresses.", "Treat addresses as information, not permission to connect."], "What is an IP address used for?", "What does an IP address help identify?", ["A device or interface on a network", "A person's password", "A file's contents", "A programming language"], 0),
    makeLinuxLesson("Basic Network Configuration", "12 min", "Network configuration tells a computer how to communicate, including its address and how to find other networks.", "Home devices often receive settings automatically from DHCP. A network administrator may configure special systems differently. Change settings only when you understand the network and have permission.", "Device → IP address\n        → gateway/router\n        → DNS resolver", ["Identify the device, router, and DNS roles.", "Check whether settings are automatic or managed.", "Ask the network owner before changing configuration."], "Who should you ask before changing a managed network's settings?", "What is a safe first step when learning network configuration?", ["Understand the current setup and get permission", "Change random settings until it works", "Disable security for everyone", "Use an unknown public server"], 0),
    makeLinuxLesson("Introduction to Web Servers", "10 min", "A web server is software that responds to requests for web pages and other web resources.", "A web server listens for allowed requests and returns content. Before publishing a site, learn about updates, access controls, secure connections, and what information is exposed. Start with a local lab.", "Browser request → web server → page response", ["Trace a request from a browser to a web server.", "Explore a local learning lab before publishing anything.", "Review updates and access controls before going public."], "Why is it useful to test a web server in a local lab first?", "What does web-server software do?", ["Responds to requests for web content", "Creates a computer's keyboard", "Assigns a user's password", "Replaces DNS on the internet"], 0)
  ]
};
const linuxCommands = [
  { command:"pwd", title:"Show current directory", syntax:"pwd", example:"pwd", output:"/home/student", exercise:"Run pwd and note the folder the simulator is currently in." },
  { command:"ls", title:"List files and folders", syntax:"ls [folder]", example:"ls", output:"Documents  Downloads  welcome.txt", exercise:"Run ls to see the items in your current folder." },
  { command:"cd", title:"Navigate between folders", syntax:"cd <folder>", example:"cd Documents", output:"(directory changed)", exercise:"Try cd Documents, then run pwd to check where you are." },
  { command:"mkdir", title:"Create a folder", syntax:"mkdir <folder>", example:"mkdir MyProjects", output:"(folder created)", exercise:"Create a folder named MyProjects." },
  { command:"touch", title:"Create an empty file", syntax:"touch <file>", example:"touch hello.txt", output:"(file created)", exercise:"Create a file named hello.txt." },
  { command:"cp", title:"Copy a file or folder", syntax:"cp <source> <destination>", example:"cp hello.txt hello-copy.txt", output:"(copy created)", exercise:"Create hello.txt, then copy it to hello-copy.txt." },
  { command:"mv", title:"Move or rename an item", syntax:"mv <source> <destination>", example:"mv hello.txt Documents/hello.txt", output:"(item moved or renamed)", exercise:"Move a sample file into Documents." },
  { command:"rm", title:"Remove a simulated file", syntax:"rm <file>", example:"rm hello-copy.txt", output:"(simulated file removed)", exercise:"Create a practice file, then remove only that file in the simulator. No real files are touched." },
  { command:"chmod", title:"Change simulated permissions", syntax:"chmod <mode> <file>", example:"chmod 755 hello.txt", output:"(simulated permissions changed)", exercise:"Create hello.txt and try chmod 600 hello.txt, then use ls -l to inspect its simulated permissions." },
  { command:"chown", title:"Change simulated file owner", syntax:"chown <owner[:group]> <file>", example:"chown student:student hello.txt", output:"(simulated owner changed)", exercise:"Create hello.txt, run chown student:student hello.txt, then inspect the simulated owner with ls -l." },
  { command:"ln", title:"Create a simulated file link", syntax:"ln [-s] <target> <link>", example:"ln -s hello.txt hello-link.txt", output:"(simulated symbolic link created)", exercise:"Create hello.txt, link it with ln -s hello.txt hello-link.txt, then run ls and cat hello-link.txt." },
  { command:"cat", title:"Display file contents", syntax:"cat <file>", example:"cat welcome.txt", output:"Welcome to the safe Linux simulator!", exercise:"Run cat welcome.txt to display the sample file." },
  { command:"clear", title:"Clear the terminal", syntax:"clear", example:"clear", output:"(terminal display cleared)", exercise:"Run clear, then try another command." },
  { command:"whoami", title:"Show current user", syntax:"whoami", example:"whoami", output:"student", exercise:"Run whoami to display the simulator's sample username." },
  { command:"uname", title:"Show system information", syntax:"uname [-a]", example:"uname -a", output:"Linux study-easy 6.8.0 x86_64 GNU/Linux (simulated)", exercise:"Run uname -a to see sample system information." },
  { command:"sudo", title:"Request an authorized admin action", syntax:"sudo <supported command>", example:"sudo apt update", output:"This simulator can explain sudo, but does not grant real administrator access.", exercise:"Try sudo apt update. The simulator will show an educational example only." },
  { command:"apt update", title:"Refresh package information", syntax:"sudo apt update", example:"sudo apt update", output:"Package lists refreshed (simulated; nothing was downloaded).", exercise:"Run sudo apt update and read the simulator's safety note." },
  { command:"apt upgrade", title:"Preview installed package upgrades", syntax:"sudo apt upgrade", example:"sudo apt upgrade", output:"Upgrade preview complete (simulated; no packages were changed).", exercise:"Run sudo apt upgrade to see the safe preview. No software is installed." }
];
const networkTopics = [
  ["What is an IP address?","An IP address is a network address used to deliver data to the right device or interface. It can be private inside a local network or public on the internet."],
  ["What is DNS?","DNS is like a contacts list for the internet: it helps find the IP address associated with a domain name such as example.com."],
  ["What is DHCP?","DHCP automatically gives network settings, such as an IP address, to devices joining a network."],
  ["What is a MAC address?","A MAC address is an identifier assigned to a network interface. It is used on a local network and is different from an IP address."],
  ["What is a router?","A router connects networks and helps direct data between your home network and other networks."],
  ["What is a port?","A port is a numbered endpoint that helps a device deliver network traffic to the right service. An open port should have a clear purpose."],
  ["What is a firewall?","A firewall applies rules to network traffic. It can help block unwanted connections while allowing approved communication."],
  ["What is SSH?","SSH is an encrypted protocol for remote login and administration. Only use it with systems you own or are authorized to access."],
  ["Basic network troubleshooting","Start with simple checks: confirm Wi-Fi or cable, check whether other devices connect, review the address and gateway, and ask the network administrator before changing settings."]
];
const linuxChallenges = [
  { id:"directory", title:"Find your current directory", hint:"Use the command that prints the present working directory.", solution:"pwd", check:fs=>fs.cwd==="/home/student" },
  { id:"list", title:"List all files", hint:"The short command ls lists the current folder's contents.", solution:"ls", check:fs=>fs.lastCommand==="ls" },
  { id:"folder", title:"Create MyProjects", hint:"Use mkdir followed by the exact folder name.", solution:"mkdir MyProjects", check:fs=>Boolean(fs.nodes["/home/student/MyProjects"]?.directory) },
  { id:"file", title:"Create hello.txt", hint:"touch creates an empty file. Make sure you are in your home folder.", solution:"touch hello.txt", check:fs=>Boolean(fs.nodes["/home/student/hello.txt"]&&!fs.nodes["/home/student/hello.txt"].directory) },
  { id:"user", title:"Display your username", hint:"Use the command that prints the current user name.", solution:"whoami", check:fs=>fs.lastCommand==="whoami" },
  { id:"navigate", title:"Navigate into Documents", hint:"Use cd Documents, then check your location with pwd.", solution:"cd Documents", check:fs=>fs.cwd==="/home/student/Documents" }
];
const STORAGE_KEY = "studyEasyState";
const defaultState = { completed: [], completedCodingChallenges: [], theme: "light", last: { course: "web", lesson: 0 }, quizScores: {}, challenges: [] };
const courseCatalogMeta = {
  web: { level: "Beginner", categories: ["web", "languages", "computer-science"], tag: "Popular path", featured: true },
  app: { level: "Beginner", categories: ["app", "languages", "computer-science"], tag: "Mobile path" },
  linux: { level: "Beginner", categories: ["linux", "computer-science"], tag: "New learning path", recentlyAdded: true },
  server: { level: "Beginner", categories: ["linux", "computer-science"], tag: "Server essentials" }
};
let state = loadState();
let activePage = "home";
let activeCourse = "web";
let courseCatalogFilter = "all";
let courseCatalogCategory = "all";
let activeLesson = 0;
let quizSelection = null;
let quickChallenge = null;
const academyPaths = window.STUDY_EASY_ACADEMY?.paths || [];
const academyProjects = window.STUDY_EASY_ACADEMY?.projects || [];
let academySummary = null;
let academyRewards = [];
let academyAchievements = [];
let academyNotifications = [];
let activePathLesson = null;
let pathQuizSelection = null;
let selectedProjectId = null;
let leaderboardPeriod = "weekly";
let editorTab = "html";
let activeCodingChallenge = 0;
let codingCheckRequest = 0;
let terminalHistory = [];
let terminalHistoryIndex = 0;
let terminalOutput = ["Welcome to the Study Easy Linux terminal simulator.", "This is a practice sandbox. Commands never run on your computer or a server.", "Try `pwd`, `ls`, or a beginner challenge below."];
let currentChallenge = 0;
let challengeAttempts = 0;
let authClient = null;
let authUser = null;
let authProfile = null;
let authSubscription = null;
let rememberSession = true;
let progressSyncTimer = null;
let progressUpdatedAt = {};
let recoveringPassword = false;
let simulator = {
  cwd: "/home/student",
  lastCommand: "",
  nodes: {
    "/": { directory: true },
    "/home": { directory: true },
    "/home/student": { directory: true },
    "/home/student/Documents": { directory: true },
    "/home/student/Downloads": { directory: true },
    "/home/student/welcome.txt": { directory: false, content: "Welcome to the safe Linux simulator!" }
  }
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return { ...defaultState, ...saved, completed: Array.isArray(saved.completed) ? saved.completed : [], completedCodingChallenges: Array.isArray(saved.completedCodingChallenges) ? saved.completedCodingChallenges : [], challenges: Array.isArray(saved.challenges) ? saved.challenges : [], quizScores: saved.quizScores && typeof saved.quizScores === "object" ? saved.quizScores : {}, last: { ...defaultState.last, ...(saved.last || {}) } };
  } catch (error) {
    console.error("Could not load saved learning progress:", error);
    return { ...defaultState, completed: [] };
  }
}
function saveState() {
  try {
    localStorage.setItem(authUser ? `${STORAGE_KEY}:${authUser.id}` : STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save learning progress:", error);
    setAppStatus("Your progress could not be cached in this browser.", "error");
  }
  if (authUser) scheduleProgressSync();
}
function applyTheme() {
  const isLight = state.theme === "light";
  document.body.classList.toggle("light-mode", isLight);
  document.getElementById("theme-label").textContent = isLight ? "Dark mode" : "Light mode";
  document.getElementById("theme-icon").textContent = isLight ? "☾" : "☼";
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#F5F8FF" : "#0B1220";
}
function lessonKey(courseId, index) { return `${courseId}-${index}`; }
function isComplete(courseId, index) { return state.completed.includes(lessonKey(courseId, index)); }
function courseDone(courseId) { return courses[courseId].lessons.filter((_, i) => isComplete(courseId, i)).length; }
function linuxCategoryDone() { return courseDone("linux") + courseDone("server"); }
function linuxCategoryTotal() { return courses.linux.lessons.length + courses.server.lessons.length; }
function totalDone() { return Object.keys(courses).reduce((sum, id) => sum + courseDone(id), 0); }
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char])); }
function academyAvatar(name, avatarUrl = "") {
  const initial=escapeHtml(String(name||"L").slice(0,1).toUpperCase());
  try{
    const url=new URL(avatarUrl);
    if(url.protocol==="https:")return `<span class="community-avatar"><img src="${escapeHtml(url.href)}" alt="" loading="lazy"></span>`;
  }catch(error){if(avatarUrl)console.warn("Ignoring an invalid avatar URL.");}
  return `<span class="community-avatar">${initial}</span>`;
}
function progressPercent(id) {
  if (id === "linux") return Math.round(linuxCategoryDone() / linuxCategoryTotal() * 100);
  return Math.round(courseDone(id) / courses[id].lessons.length * 100);
}

const pageContent = document.getElementById("page-content");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("mobile-backdrop");

function setAppStatus(message, type = "info") {
  const status = document.getElementById("app-status");
  if (!status) return;
  status.hidden = !message;
  status.textContent = message || "";
  status.className = `app-status ${type}`;
}
function supabaseConfigured() {
  const config = window.STUDY_EASY_SUPABASE_CONFIG;
  return Boolean(config?.url && config?.anonKey &&
    !config.url.includes("YOUR_PROJECT_ID") &&
    !config.anonKey.includes("YOUR_SUPABASE"));
}
function createAuthStorage() {
  return {
    getItem(key) {
      try { return localStorage.getItem(key) ?? sessionStorage.getItem(key); }
      catch (error) { console.error("Could not read the authentication session:", error); return null; }
    },
    setItem(key, value) {
      try {
        const preferred = rememberSession ? localStorage : sessionStorage;
        const other = rememberSession ? sessionStorage : localStorage;
        preferred.setItem(key, value);
        other.removeItem(key);
      } catch (error) {
        console.error("Could not persist the authentication session:", error);
        setAppStatus("Your browser could not save the sign-in session. Check its storage/privacy settings.", "error");
      }
    },
    removeItem(key) {
      try { localStorage.removeItem(key); sessionStorage.removeItem(key); }
      catch (error) { console.error("Could not clear the authentication session:", error); }
    }
  };
}
function initializeSupabase() {
  if (!supabaseConfigured()) return false;
  if (!window.supabase?.createClient) {
    setAppStatus("The Supabase client could not load. Check your internet connection and reload the page.", "error");
    return false;
  }
  const { url, anonKey } = window.STUDY_EASY_SUPABASE_CONFIG;
  authClient = window.supabase.createClient(url, anonKey, {
    auth: { storage: createAuthStorage(), persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  return true;
}
function renderAccountNavigation() {
  const actions = document.getElementById("account-actions");
  const sessionLinks = document.getElementById("session-links");
  const topAvatar = document.getElementById("top-avatar");
  if (authUser) {
    const username = authProfile?.username || authUser.user_metadata?.username || "student";
    const fullName = authProfile?.full_name || authUser.user_metadata?.full_name || username;
    const initials = fullName.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase() || "S";
    actions.innerHTML = `<button class="account-user" data-page="profile"><span class="top-avatar">${escapeHtml(initials)}</span><span class="account-user-name">${escapeHtml(username)}</span></button><button class="account-nav-button" data-page="dashboard">My Dashboard</button><button class="account-nav-button" data-auth-action="logout">Log out</button>`;
    sessionLinks.innerHTML = `<div class="sidebar-label account-section-label">YOUR ACCOUNT</div><button class="nav-link" data-page="dashboard"><span class="nav-icon">▦</span>My Dashboard</button><button class="nav-link" data-page="profile"><span class="nav-icon">◉</span>My Profile</button><button class="nav-link" data-auth-action="logout"><span class="nav-icon">↪</span>Log out</button>`;
    document.getElementById("sidebar-user-name").textContent = fullName;
    document.getElementById("sidebar-user-handle").textContent = `@${username}`;
    document.getElementById("sidebar-avatar").textContent = initials;
    return;
  }
  actions.innerHTML = `<button class="account-nav-button" data-page="login">Log in</button><button class="account-nav-button account-register" data-page="register">Register</button>`;
  sessionLinks.innerHTML = "";
  document.getElementById("sidebar-user-name").textContent = "Student";
  document.getElementById("sidebar-user-handle").textContent = "Learning explorer";
  document.getElementById("sidebar-avatar").textContent = "S";
}
function authConfigNotice() {
  return supabaseConfigured() ? "" : `<div class="auth-config-warning" role="status"><strong>Authentication needs configuration.</strong><p>Add your Supabase project URL and publishable/anon key to <code>supabase-config.js</code>, run <code>supabase/schema.sql</code>, then serve this site over HTTP(S). See <a href="SUPABASE_SETUP.md" target="_blank" rel="noopener">the setup guide</a>.</p></div>`;
}
function renderOAuthButtons() {
  return `<div class="auth-social"><div class="auth-divider"><span>or continue with</span></div><div class="auth-provider-buttons"><button class="auth-provider-button" type="button" data-oauth-provider="google"><span class="auth-google-mark" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><path fill="#4285F4" d="M43.6 24.5c0-1.6-.1-3.1-.4-4.6H24v8.7h11c-.5 2.8-2.1 5.2-4.5 6.8v5.6h7.3c4.3-4 6.8-9.9 6.8-16.5z"/><path fill="#34A853" d="M24 44c5.9 0 10.8-2 14.4-5.3L31.1 33c-2 1.3-4.5 2.1-7.1 2.1-5.4 0-10-3.6-11.6-8.5H4.9v5.8C8.5 39.3 15.7 44 24 44z"/><path fill="#FBBC05" d="M12.4 26.6c-.5-1.3-.8-2.7-.8-4.2s.3-2.9.8-4.2v-5.8H4.9C3.4 15.3 2.5 18.7 2.5 22.4s.9 7.1 2.4 10.1l7.5-5.8z"/><path fill="#EA4335" d="M24 9.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.8 3.3 29.9 1.2 24 1.2 15.7 1.2 8.5 5.9 4.9 12.5l7.5 5.8C14 13.3 18.6 9.7 24 9.7z"/></svg></span><span class="auth-provider-label">Continue with Google</span></button></div><p class="form-message" id="oauth-message" role="status"></p></div>`;
}
function renderLogin(message = "") {
  activePage = "login"; setHeader("Log in");
  pageContent.innerHTML = `<section class="auth-layout"><div class="auth-card"><div class="auth-brand-mark">✦</div><div class="eyebrow">WELCOME BACK</div><h1>Log in to Study Easy</h1><p class="auth-description">Pick up where you left off and keep learning.</p>${authConfigNotice()}
    ${renderOAuthButtons()}
    <form id="login-form" class="auth-form" novalidate>
      <label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label>
      <label>Password<span class="password-field"><input name="password" type="password" autocomplete="current-password" placeholder="Your password" required><button type="button" class="password-toggle" data-toggle-password>Show</button></span></label>
      <div class="auth-options"><label class="checkbox-label"><input name="remember" type="checkbox" checked>Remember me</label><button class="inline-link" type="button" data-page="forgot-password">Forgot password?</button></div>
      <p class="form-message" id="login-message" role="status">${escapeHtml(message)}</p>
      <button class="button button-primary auth-submit" type="submit">Log in</button>
    </form><p class="auth-switch">New to Study Easy? <button class="inline-link" data-page="register">Create an account</button></p></div></section>`;
}
function renderRegister(message = "") {
  activePage = "register"; setHeader("Create account");
  pageContent.innerHTML = `<section class="auth-layout"><div class="auth-card"><div class="auth-brand-mark">✦</div><div class="eyebrow">START YOUR JOURNEY</div><h1>Create your account</h1><p class="auth-description">Your courses and progress, all in one place.</p>${authConfigNotice()}
    ${renderOAuthButtons()}
    <form id="register-form" class="auth-form" novalidate>
      <label>Full name<input name="fullName" type="text" autocomplete="name" maxlength="80" placeholder="Your full name" required></label>
      <label>Username<input name="username" type="text" autocomplete="username" minlength="3" maxlength="24" pattern="[A-Za-z0-9_]{3,24}" placeholder="Choose a username" required><small>3–24 letters, numbers, or underscores.</small></label>
      <label>Email address<input name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" required></label>
      <label>Password<span class="password-field"><input name="password" type="password" autocomplete="new-password" placeholder="At least 12 characters" required><button type="button" class="password-toggle" data-toggle-password>Show</button></span><small>Use 12+ characters with uppercase, lowercase, a number, and a symbol.</small></label>
      <label>Confirm password<input name="confirmPassword" type="password" autocomplete="new-password" placeholder="Enter your password again" required></label>
      <label class="checkbox-label terms-label"><input name="terms" type="checkbox" required>I agree to the <a href="terms.html" target="_blank" rel="noopener noreferrer">Terms of Service (draft)</a> and have read the <a href="privacy.html" target="_blank" rel="noopener noreferrer">Privacy Policy (draft)</a>.</label>
      <p class="form-message" id="register-message" role="status">${escapeHtml(message)}</p>
      <button class="button button-primary auth-submit" type="submit">Create account</button>
    </form><p class="auth-switch">Already have an account? <button class="inline-link" data-page="login">Log in</button></p></div></section>`;
}
function renderForgotPassword(message = "") {
  activePage = "forgot-password"; setHeader("Reset password");
  pageContent.innerHTML = `<section class="auth-layout"><div class="auth-card"><div class="auth-brand-mark">✦</div><div class="eyebrow">ACCOUNT RECOVERY</div><h1>Forgot your password?</h1><p class="auth-description">Enter your account email. Supabase will send a time-limited password recovery link.</p>${authConfigNotice()}
    <form id="forgot-form" class="auth-form" novalidate><label>Email address<input name="email" type="email" autocomplete="email" placeholder="you@example.com" required></label><p class="form-message" id="forgot-message" role="status">${escapeHtml(message)}</p><button class="button button-primary auth-submit" type="submit">Send recovery email</button></form>
    <p class="auth-switch"><button class="inline-link" data-page="login">← Back to log in</button></p></div></section>`;
}
function renderResetPassword(message = "") {
  activePage = "reset-password"; recoveringPassword = true; setHeader("Choose a new password");
  pageContent.innerHTML = `<section class="auth-layout"><div class="auth-card"><div class="auth-brand-mark">✦</div><div class="eyebrow">SECURE ACCOUNT RECOVERY</div><h1>Choose a new password</h1><p class="auth-description">Use at least 12 characters, including uppercase, lowercase, a number, and a symbol.</p>
    <form id="reset-form" class="auth-form" novalidate><label>New password<span class="password-field"><input name="password" type="password" autocomplete="new-password" required><button type="button" class="password-toggle" data-toggle-password>Show</button></span></label><label>Confirm new password<input name="confirmPassword" type="password" autocomplete="new-password" required></label><p class="form-message" id="reset-message" role="status">${escapeHtml(message)}</p><button class="button button-primary auth-submit" type="submit">Update password</button></form></div></section>`;
}
function authMessage(formId, message, type = "error") {
  const element = document.getElementById(formId);
  if (!element) return;
  element.textContent = message;
  element.className = `form-message ${type}`;
}
async function startOAuthSignIn(provider) {
  const providerLabels = { google: "Google" };
  const providerLabel = providerLabels[provider];
  if (!providerLabel) return;
  if (!authClient) {
    authMessage("oauth-message", "Authentication is not connected yet. Configure Supabase using SUPABASE_SETUP.md; no sign-in was attempted.");
    return;
  }
  const rememberInput = document.querySelector('#login-form input[name="remember"]');
  if (rememberInput) rememberSession = rememberInput.checked;
  const buttons = [...document.querySelectorAll("[data-oauth-provider]")];
  buttons.forEach(button => {
    button.disabled = true;
    button.querySelector(".auth-provider-label").textContent = `Connecting to ${providerLabels[button.dataset.oauthProvider]}…`;
  });
  try {
    const { error } = await authClient.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${location.origin}${location.pathname}` }
    });
    if (error) throw error;
  } catch (error) {
    console.error(`${providerLabel} sign-in failed:`, error);
    authMessage("oauth-message", `${providerLabel} sign-in could not start: ${error.message}`);
    buttons.forEach(button => {
      button.disabled = false;
      button.querySelector(".auth-provider-label").textContent = `Continue with ${providerLabels[button.dataset.oauthProvider]}`;
    });
  }
}
function validStrongPassword(password) {
  return password.length >= 12 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password) && /[^A-Za-z0-9]/.test(password);
}
function setFormBusy(form, busy, label) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;
  if (busy) {
    if (!button.disabled) button.dataset.originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = label;
  } else {
    button.disabled = false;
    button.textContent = button.dataset.originalLabel || label;
  }
}
function usernameValid(username) { return /^[A-Za-z0-9_]{3,24}$/.test(username); }
async function checkUsernameAvailable(username) {
  const { data, error } = await authClient.rpc("is_study_easy_username_available", { candidate: username });
  if (error) throw error;
  return data === true;
}
function cachedAccountState(userId) {
  try {
    const cached = JSON.parse(localStorage.getItem(`${STORAGE_KEY}:${userId}`) || "null");
    if (!cached) return { ...defaultState, completed: [], completedCodingChallenges: [], quizScores: {}, challenges: [] };
    return { ...defaultState, ...cached, completed: Array.isArray(cached.completed) ? cached.completed : [], completedCodingChallenges: Array.isArray(cached.completedCodingChallenges) ? cached.completedCodingChallenges : [], quizScores: cached.quizScores || {}, challenges: Array.isArray(cached.challenges) ? cached.challenges : [] };
  } catch (error) {
    console.error("Could not load this account's cached progress:", error);
    return { ...defaultState, completed: [], quizScores: {}, challenges: [] };
  }
}
function storeAccountState(userId) {
  try { localStorage.setItem(`${STORAGE_KEY}:${userId}`, JSON.stringify(state)); }
  catch (error) { console.error("Could not cache this account's progress:", error); }
}
async function loadAuthenticatedAccount(user) {
  if (!authClient || !user) return;
  if (authUser?.id !== user.id) progressUpdatedAt = {};
  authUser = user;
  state = cachedAccountState(user.id);
  renderAccountNavigation();
  renderHome();
  const [profileResult, progressResult, quizResult, achievementResult] = await Promise.all([
    authClient.from("profiles").select("id,full_name,username,email,avatar_url,created_at").eq("id", user.id).maybeSingle(),
    authClient.from("user_progress").select("course_name,completed_lessons,progress_percentage,updated_at").eq("user_id", user.id),
    authClient.from("quiz_results").select("quiz_name,score,attempts,completed_at").eq("user_id", user.id),
    authClient.from("achievements").select("achievement_name,earned_at").eq("user_id", user.id)
  ]);
  const failed = [profileResult, progressResult, quizResult, achievementResult].find(result => result.error);
  if (failed?.error) throw failed.error;
  authProfile = profileResult.data;
  if (!authProfile) throw new Error("Your profile was not found. Run supabase/schema.sql and check the profile trigger.");
  const completed = [];
  for (const row of progressResult.data || []) {
    if (!courses[row.course_name] || !Array.isArray(row.completed_lessons)) continue;
    row.completed_lessons.forEach(index => {
      if (Number.isInteger(index) && index >= 0 && index < courses[row.course_name].lessons.length) completed.push(lessonKey(row.course_name, index));
    });
  }
  state.completed = completed;
  progressUpdatedAt = Object.fromEntries((progressResult.data || []).filter(row => row.updated_at).map(row => [row.course_name, row.updated_at]));
  const recentProgress = (progressResult.data || []).filter(row => courses[row.course_name] && row.updated_at).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  if (recentProgress.length > 1 && new Date(recentProgress[0].updated_at).getTime() > new Date(recentProgress[1].updated_at).getTime()) {
    const mostRecentCourse = recentProgress[0].course_name;
    state.last = { course: mostRecentCourse, lesson: state.last.course === mostRecentCourse ? state.last.lesson : nextCourseLesson(mostRecentCourse), activeAt: recentProgress[0].updated_at };
  }
  state.quizScores = Object.fromEntries((quizResult.data || []).map(result => [result.quiz_name, { score: result.score, attempts: result.attempts, completedAt: result.completed_at }]));
  state.challenges = [];
  state.last = { ...defaultState.last, ...(state.last || {}) };
  storeAccountState(user.id);
  try { await loadAcademyAccount(user.id); }
  catch (error) {
    academySummary = null;
    academyRewards = [];
    academyAchievements = [];
    academyNotifications = [];
    console.error("Could not load academy data:", error);
    setAppStatus(`Your account is connected, but academy data could not be loaded. Run supabase/academy.sql: ${error.message}`, "error");
  }
  renderAccountNavigation();
  renderSidebar();
  if (activePage === "dashboard") renderPersonalDashboard();
  if (activePage === "learning-paths") renderLearningPaths();
  if (activePage === "projects") renderProjects(selectedProjectId);
  if (activePage === "community") renderCommunity();
  if (activePage === "leaderboard") renderLeaderboard();
  if (activePage === "profile") renderProfile();
  if (activePage === "ai-tutor") renderAITutorPage();
  if (activePage === "course" || activePage === "lesson") activePage === "lesson" ? renderLesson(activeCourse, activeLesson) : renderCourse(activeCourse);
}
async function loadAcademyAccount(userId = authUser?.id) {
  if (!authClient || !userId) return false;
  const [summaryResult, rewardsResult, achievementResult, notificationsResult] = await Promise.all([
    authClient.from("academy_student_summary").select("total_xp,today_xp,daily_goal,reminders_enabled,public_leaderboard,level_name").eq("user_id", userId).maybeSingle(),
    authClient.from("academy_reward_events").select("activity_type,activity_key,xp_awarded,created_at").eq("user_id", userId).order("created_at", { ascending: false }),
    authClient.from("academy_achievements").select("achievement_name,earned_at").eq("user_id", userId),
    authClient.from("academy_notifications").select("id,notification_type,title,body,link_key,created_at,read_at").eq("user_id", userId).order("created_at", { ascending: false }).limit(25)
  ]);
  const failed = [summaryResult, rewardsResult, achievementResult, notificationsResult].find(result => result.error);
  if (failed?.error) throw failed.error;
  academySummary = summaryResult.data;
  academyRewards = rewardsResult.data || [];
  academyAchievements = achievementResult.data || [];
  academyNotifications = notificationsResult.data || [];
  return true;
}
function academyEarned(type, key) {
  return academyRewards.some(reward => reward.activity_type === type && reward.activity_key === key);
}
function academyLevel(xp = Number(academySummary?.total_xp) || 0) {
  if (xp >= 1400) return { name: "Expert", next: null, start: 1400 };
  if (xp >= 700) return { name: "Mentor", next: 1400, start: 700 };
  if (xp >= 300) return { name: "Creator", next: 700, start: 300 };
  if (xp >= 100) return { name: "Builder", next: 300, start: 100 };
  return { name: "Beginner", next: 100, start: 0 };
}
function academyStreak() {
  const days = new Set(academyRewards.map(reward => new Date(reward.created_at).toISOString().slice(0, 10)));
  let date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  if (!days.has(date.toISOString().slice(0, 10))) date.setUTCDate(date.getUTCDate() - 1);
  let streak = 0;
  while (days.has(date.toISOString().slice(0, 10))) { streak++; date.setUTCDate(date.getUTCDate() - 1); }
  return streak;
}
function academyWeeklyActivity() {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCDate(date.getUTCDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    const rewards = academyRewards.filter(reward => new Date(reward.created_at).toISOString().slice(0, 10) === key);
    const xp = rewards.reduce((sum, reward) => sum + Number(reward.xp_awarded || 0), 0);
    const lessons = rewards.filter(reward => reward.activity_type === "path_lesson").length;
    return { key, label: date.toLocaleDateString(undefined, { weekday: "short", timeZone: "UTC" }), xp, lessons };
  });
  return days;
}
async function handleAuthChange(event, session) {
  if (event === "PASSWORD_RECOVERY") {
    recoveringPassword = true;
    renderResetPassword();
    return;
  }
  if (session?.user) {
    if (authUser?.id !== session.user.id || !authProfile) {
      try { await loadAuthenticatedAccount(session.user); }
      catch (error) { console.error("Could not load account data:", error); setAppStatus(`Signed in, but account data could not be loaded: ${error.message}`, "error"); }
    }
    return;
  }
  if (authUser) {
    authUser = null;
    authProfile = null;
    progressUpdatedAt = {};
    academySummary = null;
    academyRewards = [];
    academyAchievements = [];
    academyNotifications = [];
    state = loadState();
    renderAccountNavigation();
    renderSidebar();
    renderHome();
  }
}
async function initializeAuth() {
  renderAccountNavigation();
  if (!initializeSupabase()) return;
  let data;
  try {
    const response = await authClient.auth.getSession();
    data = response.data;
    if (response.error) {
      console.error("Could not restore the authentication session:", response.error);
      setAppStatus(`Could not restore your sign-in session: ${response.error.message}`, "error");
    }
  } catch (error) {
    console.error("Could not restore the authentication session:", error);
    setAppStatus(`Could not restore your sign-in session: ${error.message}`, "error");
    return;
  }
  authSubscription = authClient.auth.onAuthStateChange((event, session) => {
    setTimeout(() => handleAuthChange(event, session), 0);
  }).data.subscription;
  if (data.session?.user) {
    try { await loadAuthenticatedAccount(data.session.user); }
    catch (loadError) { console.error("Could not load account data:", loadError); setAppStatus(`Signed in, but account data could not be loaded: ${loadError.message}`, "error"); }
  }
  if (new URLSearchParams(location.search).get("auth") === "reset" || location.hash.includes("type=recovery")) renderResetPassword();
}
function scheduleProgressSync() {
  if (!authClient || !authUser) return;
  clearTimeout(progressSyncTimer);
  progressSyncTimer = setTimeout(() => {
    syncAuthenticatedProgress().catch(error => {
      console.error("Could not sync learning progress:", error);
      setAppStatus(`Progress is saved on this device but could not sync to your account: ${error.message}`, "error");
    });
  }, 450);
}
async function syncAuthenticatedProgress() {
  if (!authClient || !authUser) return;
  const userId = authUser.id;
  const latestProgressTime = Math.max(0, ...Object.values(progressUpdatedAt).map(value => new Date(value).getTime()).filter(Number.isFinite));
  const syncTime = new Date(Math.max(Date.now(), latestProgressTime + 1)).toISOString();
  const completed = [...state.completed];
  const progressRows = Object.entries(courses).map(([courseName, course]) => {
    const indices = course.lessons.map((_, index) => index).filter(index => completed.includes(lessonKey(courseName, index)));
    return { user_id: userId, course_name: courseName, completed_lessons: indices, progress_percentage: Math.round(indices.length / course.lessons.length * 100), updated_at: courseName === state.last.course ? syncTime : progressUpdatedAt[courseName] || syncTime };
  });
  const rowsToSync = progressRows.filter(row => row.completed_lessons.length > 0 || row.course_name === state.last.course || Object.prototype.hasOwnProperty.call(progressUpdatedAt, row.course_name));
  const progressResult = await authClient.from("user_progress").upsert(rowsToSync, { onConflict: "user_id,course_name" });
  if (progressResult.error) throw progressResult.error;
  progressUpdatedAt = { ...progressUpdatedAt, ...Object.fromEntries(rowsToSync.map(row => [row.course_name, row.updated_at])) };
  const quizRows = Object.entries(state.quizScores || {}).map(([quizName, result]) => ({
    user_id: userId, quiz_name: quizName, score: Number(result.score) || 0, attempts: Math.max(1, Number(result.attempts) || 1), completed_at: result.completedAt || new Date().toISOString()
  }));
  if (quizRows.length) {
    const quizResult = await authClient.from("quiz_results").upsert(quizRows, { onConflict: "user_id,quiz_name" });
    if (quizResult.error) throw quizResult.error;
  }
  const achievementRows = earnedBadges().map(name => ({ user_id: userId, achievement_name: name }));
  if (achievementRows.length) {
    const achievementResult = await authClient.from("achievements").upsert(achievementRows, { onConflict: "user_id,achievement_name", ignoreDuplicates: true });
    if (achievementResult.error) throw achievementResult.error;
  }
}
function renderPersonalDashboard() {
  if (!requireAuthentication("dashboard")) return;
  activePage = "dashboard"; setHeader("My Dashboard");
  const name = authProfile?.full_name || authUser?.user_metadata?.full_name || "Learner";
  const firstName = name.trim().split(/\s+/)[0] || "Learner";
  const date = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const unreadCount = academySummary ? academyNotifications.filter(item => !item.read_at).length : null;
  const xp = academySummary ? Number(academySummary.total_xp) || 0 : null;
  const streak = academySummary ? academyStreak() : null;
  const activeCourseId = state.last?.activeAt && state.last.course in courses ? state.last.course : null;
  const inProgress = Object.keys(courses).filter(id => (courseDone(id) > 0 || id === activeCourseId) && courseDone(id) < courses[id].lessons.length);
  const myCourses = Object.keys(courses).filter(id => courseDone(id) > 0 || id === activeCourseId);
  const recentCourse = activeCourseId;
  const recentCategories = recentCourse ? courseCatalogMeta[recentCourse].categories : [];
  const recentLevel = recentCourse ? courseCatalogMeta[recentCourse].level : null;
  const recommendations = Object.keys(courses)
    .filter(id => courseDone(id) === 0 && id !== recentCourse)
    .sort((a, b) =>
      Number(courseCatalogMeta[b].categories.some(category => recentCategories.includes(category))) - Number(courseCatalogMeta[a].categories.some(category => recentCategories.includes(category))) ||
      Number(courseCatalogMeta[b].level === recentLevel) - Number(courseCatalogMeta[a].level === recentLevel))
    .slice(0, 3);
  const currentId = state.last.course in courses ? state.last.course : "web";
  const currentIndex = Math.min(Math.max(0, Number(state.last.lesson) || 0), courses[currentId].lessons.length - 1);
  const currentCourse = courses[currentId];
  const currentLesson = currentCourse.lessons[currentIndex];
  const currentDone = currentId === "linux" ? linuxCategoryDone() : courseDone(currentId);
  const currentTotal = currentId === "linux" ? linuxCategoryTotal() : currentCourse.lessons.length;
  const currentProgress = Math.round(currentDone / currentTotal * 100);
  const avatar = academyAvatar(firstName, authProfile?.avatar_url || "");
  const courseTile = id => {
    const course = courses[id];
    const done = courseDone(id);
    const total = course.lessons.length;
    const percent = Math.round(done / total * 100);
    const lessonIndex = nextCourseLesson(id);
    return `<article class="dashboard-course-card course-thumb-${id}">
      <div class="dashboard-course-thumb"><span>${course.icon}</span><small>${escapeHtml(courseCatalogMeta[id].level)}</small></div>
      <div class="dashboard-course-body"><div class="dashboard-course-top"><span class="course-tag">${done === total ? "COMPLETED" : done ? "IN PROGRESS" : "RECOMMENDED"}</span><span>${percent}%</span></div>
        <h3><button data-course="${id}">${escapeHtml(course.name)}</button></h3><p>${escapeHtml(course.description)}</p>
        <div class="course-card-meta"><span>${done} of ${total} lessons</span><span>${formatCourseDuration(course)}</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
        <button class="dashboard-course-cta" data-open-lesson="${id}:${lessonIndex}">${done === total ? "Review course" : done ? "Continue learning" : "Start learning"} <b>→</b></button>
      </div>
    </article>`;
  };
  pageContent.innerHTML = `<section class="dashboard-welcome">
      <div class="dashboard-welcome-copy"><div class="eyebrow">YOUR PERSONAL LEARNING SPACE</div>
        <h1>Welcome back, <span>${escapeHtml(firstName)}</span>!</h1>
        <p>Every lesson is a step forward. Keep building your skills at your own pace.</p>
        <div class="dashboard-welcome-actions"><button class="button button-primary" data-continue>Continue learning <span>→</span></button><span class="dashboard-date">${escapeHtml(date)}</span></div>
      </div>
      <div class="dashboard-welcome-profile">${avatar}<strong>${escapeHtml(firstName)}</strong><small>Learning explorer</small>
        <button class="dashboard-notice" data-dashboard-scroll="academy-notifications" aria-label="${unreadCount === null ? "View notifications" : `${unreadCount} unread notifications`}">♧<span>${unreadCount === null ? "—" : unreadCount}</span></button>
      </div>
      <div class="dashboard-welcome-glow" aria-hidden="true"></div>
    </section>
    <section class="dashboard-stats" aria-label="Learning statistics">
      <article class="dashboard-stat"><span class="dashboard-stat-icon xp">✦</span><div><small>Total XP earned</small><strong>${xp === null ? "—" : xp.toLocaleString()}</strong><span>${xp === null ? "Set up academy rewards to see XP" : `${escapeHtml(academySummary.level_name || academyLevel(xp).name)} level`}</span></div></article>
      <article class="dashboard-stat"><span class="dashboard-stat-icon lessons">▤</span><div><small>Completed lessons</small><strong>${totalDone()}</strong><span>Across your learning courses</span></div></article>
      <article class="dashboard-stat"><span class="dashboard-stat-icon courses">⌘</span><div><small>Courses in progress</small><strong>${inProgress.length}</strong><span>${inProgress.length ? "Keep your momentum going" : "Choose a course to get started"}</span></div></article>
      <article class="dashboard-stat"><span class="dashboard-stat-icon streak">↗</span><div><small>Learning streak</small><strong>${streak === null ? "—" : `${streak} day${streak === 1 ? "" : "s"}`}</strong><span>${streak === null ? "Set up academy rewards to see your streak" : streak ? "Consistency adds up" : "Start a lesson to begin a streak"}</span></div></article>
    </section>
    <section class="dashboard-featured">
      <div class="dashboard-featured-art course-thumb-${currentId}"><span class="featured-orbit"></span><strong>${currentCourse.icon}</strong><small>YOUR LEARNING JOURNEY</small></div>
      <div class="dashboard-featured-content"><div class="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>${escapeHtml(currentCourse.name)}</h2><p class="dashboard-current-lesson">${escapeHtml(currentLesson.title)}</p>
        <div class="dashboard-progress-label"><span>${currentDone} of ${currentTotal} lessons complete</span><strong>${currentProgress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${currentProgress}%"></div></div>
        <button class="button button-primary" data-continue>Continue learning <span>→</span></button>
      </div>
    </section>
    ${renderQuickChallenge()}
    <section class="dashboard-section"><div class="section-heading"><div><h2>My learning</h2><p>Courses you’ve started or made progress in.</p></div><button class="text-button" data-page="courses">Explore courses →</button></div>
      ${myCourses.length ? `<div class="dashboard-course-grid">${myCourses.map(courseTile).join("")}</div>` : `<div class="dashboard-empty"><span>✦</span><div><strong>Your learning journey starts here</strong><p>Choose a course and your progress will appear here as you complete lessons.</p></div><button class="button button-primary" data-page="courses">Explore courses →</button></div>`}
    </section>
    <section class="dashboard-section"><div class="section-heading"><div><h2>Recommended for you</h2><p>${recentCourse ? `Based on your recent ${escapeHtml(courses[recentCourse].name)} activity and current level.` : "Explore a course from the Study Easy catalogue."}</p></div></div>
      <div class="dashboard-course-grid">${recommendations.length ? recommendations.map(courseTile).join("") : `<div class="dashboard-empty"><span>✓</span><div><strong>You have explored every course</strong><p>Revisit a course to review a lesson or try one of the guided learning paths.</p></div><button class="button button-quiet" data-page="learning-paths">View learning paths →</button></div>`}</div>
    </section>
    <div class="section-heading"><div><h2>Quiz results</h2><p>Your latest saved score for each quiz.</p></div></div>${renderQuizResults()}
    <div class="section-heading"><div><h2>Achievements</h2><p>Earned badges and milestones from your learning journey.</p></div></div><div class="achievement-row">${badgeMarkup()}</div>
    ${renderAcademyDashboard()}`;
}
function nextCourseLesson(id) {
  const lessons = courses[id].lessons;
  const last = state.last?.course === id ? Number(state.last.lesson) : -1;
  if (last >= 0 && last < lessons.length && !isComplete(id, last)) return last;
  const next = lessons.findIndex((_, index) => !isComplete(id, index));
  return next >= 0 ? next : Math.max(0, last < 0 ? 0 : last);
}
function formatCourseDuration(course) {
  const minutes = course.lessons.reduce((total, lesson) => total + (Number.parseInt(lesson.time, 10) || 0), 0);
  return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60 ? `${minutes % 60}m` : ""}`.trim() : `${minutes} min`;
}
function renderAcademyDashboard() {
  if (!authUser) return "";
  if (!academySummary) return `<section class="academy-setup-note"><strong>Rewards and goals are waiting for database setup.</strong><p>Run <code>supabase/academy.sql</code> after the existing schema to enable verified XP, achievements, activity, and notifications. No sample account totals are shown.</p></section>`;
  const xp = Number(academySummary.total_xp) || 0;
  const level = academyLevel(xp);
  const nextProgress = level.next ? Math.min(100, Math.round((xp - level.start) / (level.next - level.start) * 100)) : 100;
  const goal = Number(academySummary.daily_goal) || 30;
  const todayXp = Number(academySummary.today_xp) || 0;
  const activity = academyWeeklyActivity();
  const maxActivity = Math.max(1, ...activity.map(day => day.lessons));
  const badges = ["First Lesson","First Quiz","HTML Beginner","Python Beginner","Linux Explorer","Ubuntu Master","10 Lessons Completed","Programming Expert"]
    .map(name=>[name,academyAchievements.some(item=>item.achievement_name===name)]);
  const unread = academyNotifications.filter(item => !item.read_at);
  return `<section class="academy-overview">
    <div class="academy-xp-card"><div class="academy-xp-orb">✦</div><div><div class="eyebrow">YOUR ACADEMY REWARDS</div><strong class="academy-xp-total">${xp.toLocaleString()} XP</strong><p>${escapeHtml(level.name)} level · ${academyStreak()} day learning streak</p><div class="progress-track"><div class="progress-fill" style="width:${nextProgress}%"></div></div><small>${level.next ? `${xp} / ${level.next} XP toward ${level.next === 100 ? "Builder" : level.next === 300 ? "Creator" : level.next === 700 ? "Mentor" : "Expert"}` : "Highest level reached"}</small></div></div>
    <div class="academy-goal-card"><div><div class="eyebrow">DAILY LEARNING GOAL</div><strong>${todayXp} / ${goal} XP today</strong><p>${todayXp >= goal ? "Goal complete — great work!" : `${Math.max(0, goal - todayXp)} XP to reach today's goal.`}</p>${academySummary.reminders_enabled&&todayXp<goal?'<p class="daily-reminder">A quick reminder: complete a short quiz or project to keep your momentum.</p>':""}</div><div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, Math.round(todayXp / goal * 100))}%"></div></div>
      <form class="goal-form" id="academy-goal-form"><label>Daily XP goal <select name="daily_goal">${[10,20,30,40,50,75,100,150,200].map(value=>`<option value="${value}" ${goal===value?"selected":""}>${value} XP</option>`).join("")}</select></label><label class="checkbox-label"><input type="checkbox" name="reminders_enabled" ${academySummary.reminders_enabled?"checked":""}> Remind me in the dashboard</label><label class="checkbox-label"><input type="checkbox" name="public_leaderboard" ${academySummary.public_leaderboard?"checked":""}> Show me on the leaderboard</label><button class="button button-quiet" type="submit">Save goals</button></form>
    </div>
  </section>
  <div class="academy-section-grid"><section class="academy-panel"><div class="section-heading"><div><h2>This week</h2><p>Guided lessons completed each day · ${academyStreak()} day streak</p></div></div><div class="weekly-activity">${activity.map(day=>`<div class="activity-day" title="${day.lessons} guided lessons · ${day.xp} XP"><span>${day.lessons||""}</span><i style="height:${Math.max(4,Math.round(day.lessons/maxActivity*100))}%"></i><small>${day.label}</small></div>`).join("")}</div></section>
    <section class="academy-panel"><div class="section-heading"><div><h2>Achievements</h2><p>${badges.filter(([,earned])=>earned).length} of ${badges.length} unlocked</p></div></div><div class="academy-badges">${badges.map(([name,earned])=>`<span class="academy-badge ${earned?"earned":""}" title="${earned?"Earned":"Locked"}">${earned?"✦":"◇"} ${name}</span>`).join("")}</div></section></div>
  <section class="academy-panel academy-notifications" id="academy-notifications"><div class="section-heading"><div><h2>Notifications</h2><p>${unread.length ? `${unread.length} unread` : "You're all caught up."}</p></div></div>${academyNotifications.length ? academyNotifications.slice(0,6).map(item=>`<article class="notification-row ${item.read_at?"":"unread"}"><span class="notification-dot"></span><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.body)}</p><small>${new Date(item.created_at).toLocaleString()}</small></div>${item.read_at?"":`<button class="text-button" data-mark-notification="${item.id}">Mark read</button>`}</article>`).join("") : `<div class="empty-state">New quiz results, project rewards, and community replies will appear here.</div>`}</section>`;
}
function pathLessonCount(pathId) {
  return academyRewards.filter(item => item.activity_type === "path_lesson" && item.activity_key.startsWith(`${pathId}-`)).length;
}
function renderLearningPaths() {
  activePage = "learning-paths";
  setHeader("Learning paths");
  if (!academyPaths.length) { pageContent.innerHTML = `<div class="empty-state">Learning path content could not be loaded. Refresh the page to try again.</div>`; return; }
  pageContent.innerHTML = `<div class="eyebrow">YOUR NEXT STEP, CLEARLY MAPPED</div><h1 class="page-title">Learning paths</h1><p class="page-intro">Follow a guided route from beginner to advanced. Each step includes a short lesson and a knowledge check. Sign in to save progress and earn verified XP.</p>
    <section class="path-grid">${academyPaths.map(path=>{
      const completed=pathLessonCount(path.id);
      const total=path.levels.reduce((sum,level)=>sum+level.lessons.length,0);
      return `<article class="path-card"><div class="path-card-top"><span class="path-icon">⌘</span><span class="course-tag">${path.hours} HOURS</span></div><h2>${escapeHtml(path.name)}</h2><p>${escapeHtml(path.description)}</p><div class="path-meta"><span>${completed} / ${total} lessons</span><span>${escapeHtml(path.technologies)}</span></div><div class="progress-track"><div class="progress-fill" style="width:${Math.round(completed/total*100)}%"></div></div><details class="path-details"><summary>View beginner · intermediate · advanced</summary>${path.levels.map((level,levelIndex)=>`<section class="path-level"><h3>${escapeHtml(level.name)} <small>· ${level.lessons.reduce((sum,lesson)=>sum+lesson.minutes,0)} min</small></h3>${level.lessons.map((lesson,lessonIndex)=>`<button class="path-lesson-link ${academyEarned("path_lesson",lesson.key)?"complete":""}" data-path-lesson="${lesson.key}" data-path-id="${path.id}" data-path-level="${levelIndex}" data-path-index="${lessonIndex}"><span>${academyEarned("path_lesson",lesson.key)?"✓":"▶"}</span><span>${escapeHtml(lesson.title)}<small>${lesson.minutes} min · quiz included</small></span><b>→</b></button>`).join("")}</section>`).join("")}<div class="path-project-callout"><strong>Capstone project</strong><p>${escapeHtml(path.project)}</p><button class="text-button" data-page="projects">Explore project library →</button></div></details></article>`;
    }).join("")}</section>`;
}
function renderPathLesson(pathId, levelIndex, lessonIndex, message = "", serverCompleted = false) {
  const path = academyPaths.find(item => item.id === pathId);
  const lesson = path?.levels[levelIndex]?.lessons[lessonIndex];
  if (!path || !lesson) { renderLearningPaths(); return; }
  activePage = "path-lesson"; activePathLesson = { pathId, levelIndex, lessonIndex }; pathQuizSelection = null;
  setHeader(lesson.title);
  const complete = serverCompleted || academyEarned("path_lesson", lesson.key);
  const pathLessons = path.levels.flatMap((level, currentLevel) => level.lessons.map((item, currentIndex) => ({
    levelIndex: currentLevel, lessonIndex: currentIndex, item
  })));
  const lessonPosition = pathLessons.findIndex(item => item.levelIndex === levelIndex && item.lessonIndex === lessonIndex);
  pageContent.innerHTML = `<button class="back-link" data-page="learning-paths">← All learning paths</button><div class="path-lesson-layout"><article class="lesson-main"><div class="eyebrow">${escapeHtml(path.name)} · ${escapeHtml(path.levels[levelIndex].name)}</div><h1 class="lesson-title">${escapeHtml(lesson.title)}</h1><p class="lesson-lede">${escapeHtml(lesson.summary)}</p><div class="lesson-meta"><span>◷ ${lesson.minutes} min</span><span>✦ Quiz reward: 15 XP</span><span>✓ Completion: 10 XP</span></div><section class="lesson-section"><h3>Learn the idea</h3><p>${escapeHtml(lesson.summary)} Work through the example, try changing it, and explain what you observed in your own words.</p><div class="code-example"><div class="code-topline"><span>STARTER EXAMPLE</span><button class="copy-button" data-copy="${encodeURIComponent(lesson.example)}">Copy code</button></div><pre><code>${escapeHtml(lesson.example)}</code></pre></div></section><section class="quiz-card path-quiz-card"><div class="quiz-kicker">Knowledge check · ${complete?"Completed":"25 XP available"}</div><h3>${escapeHtml(lesson.question)}</h3><div class="quiz-options">${lesson.options.map((option,index)=>`<button class="quiz-option" data-path-answer="${index}" ${complete?"disabled":""}>${String.fromCharCode(65+index)}. ${escapeHtml(option)}</button>`).join("")}</div><p class="quiz-feedback" id="path-quiz-feedback">${escapeHtml(message || (complete?"Quiz passed and lesson saved to your account.": ""))}</p></section><div class="lesson-nav"><button class="button button-quiet" data-path-nav="-1" ${lessonPosition<=0?"disabled":""}>← Previous lesson</button><button class="button button-primary" data-path-nav="1" ${lessonPosition<0||lessonPosition>=pathLessons.length-1?"disabled":""}>Next lesson →</button></div><div class="lesson-nav"><button class="button button-quiet" data-page="learning-paths">Back to path</button><button class="button button-primary" data-page="projects">Choose a project →</button></div></article><aside class="lesson-aside"><h3>Your path</h3><p>${escapeHtml(path.name)}</p><div class="progress-track"><div class="progress-fill" style="width:${Math.round(pathLessonCount(pathId)/6*100)}%"></div></div><p>${pathLessonCount(pathId)} of 6 lessons completed</p><p class="aside-progress">XP is granted once by Supabase after a correct answer; refreshing cannot award it again.</p></aside></div>`;
}
function navigatePathLesson(offset) {
  if (!activePathLesson) return;
  const path = academyPaths.find(item => item.id === activePathLesson.pathId);
  if (!path) { renderLearningPaths(); return; }
  const lessons = path.levels.flatMap((level, levelIndex) => level.lessons.map((_, lessonIndex) => ({ levelIndex, lessonIndex })));
  const position = lessons.findIndex(lesson => lesson.levelIndex === activePathLesson.levelIndex && lesson.lessonIndex === activePathLesson.lessonIndex);
  const destination = lessons[position + offset];
  if (destination) renderPathLesson(activePathLesson.pathId, destination.levelIndex, destination.lessonIndex);
}
async function submitPathQuiz(answer) {
  if (!activePathLesson) return;
  const { pathId, levelIndex, lessonIndex } = activePathLesson;
  const lesson = academyPaths.find(path=>path.id===pathId)?.levels[levelIndex]?.lessons[lessonIndex];
  if (!lesson) return;
  const isCorrect=answer===lesson.answer;
  if(authUser){
    const previous=state.quizScores[lesson.key];
    state.quizScores[lesson.key]={score:isCorrect?1:0,attempts:(previous?.attempts||0)+1,completedAt:new Date().toISOString()};
    saveState();
  }
  if (!isCorrect) {
    document.getElementById("path-quiz-feedback").textContent = "Not quite. Review the lesson and try another answer.";
    document.getElementById("path-quiz-feedback").className = "quiz-feedback incorrect";
    return;
  }
  if(!authUser){
    document.getElementById("path-quiz-feedback").textContent="Correct! Sign in to save this lesson and earn XP.";
    document.getElementById("path-quiz-feedback").className="quiz-feedback";
    return;
  }
  const buttons = document.querySelectorAll("[data-path-answer]");
  buttons.forEach(button=>button.disabled=true);
  document.getElementById("path-quiz-feedback").textContent = "Checking your answer with the academy...";
  try {
    const { data, error } = await authClient.rpc("submit_academy_activity", {
      p_activity_type: "path_quiz", p_activity_key: lesson.key, p_answer: answer, p_submission: null
    });
    if (error) throw error;
    let refreshError = null;
    try { await loadAcademyAccount(); }
    catch (error) { refreshError = error; console.error("Quiz reward was recorded, but academy data could not refresh:",error); }
    const awarded = Array.isArray(data) && data[0]?.awarded;
    const message = awarded ? `Correct! ${data[0].xp_awarded + 10} XP earned and lesson saved.` : "You already earned the reward for this lesson. Your saved progress is up to date.";
    renderPathLesson(pathId, levelIndex, lessonIndex, message, true);
    if(refreshError)setAppStatus(`The server recorded this reward, but the account display could not refresh: ${refreshError.message}`,"error");
  } catch (error) {
    console.error("Could not save the path quiz:", error);
    document.getElementById("path-quiz-feedback").textContent = `The answer could not be saved: ${error.message}. Check that the academy database is configured.`;
    buttons.forEach(button=>button.disabled=false);
  }
}
function renderProjects(projectId = null) {
  activePage = "projects"; selectedProjectId = projectId; setHeader(projectId ? "Project details" : "Projects");
  const selected = academyProjects.find(project=>project.id===projectId);
  if (selected) {
    const completed=academyEarned("project", selected.id);
    pageContent.innerHTML = `<button class="back-link" data-project-library>← Project library</button><div class="eyebrow">${escapeHtml(selected.language)} · ${escapeHtml(selected.difficulty)}</div><h1 class="page-title">${escapeHtml(selected.title)}</h1><p class="page-intro">${selected.minutes} minute project · ${completed?"Completed":"Earn 40–70 XP when you submit your work."}</p><div class="project-detail-grid"><article class="academy-panel"><h2>Build it step by step</h2><ol class="project-steps">${selected.instructions.map(step=>`<li>${escapeHtml(step)}</li>`).join("")}</ol><h3>Example code</h3><div class="code-example"><div class="code-topline"><span>${escapeHtml(selected.language.toUpperCase())} EXAMPLE</span><button class="copy-button" data-copy="${encodeURIComponent(selected.code)}">Copy code</button></div><pre><code>${escapeHtml(selected.code)}</code></pre></div><div class="project-result"><strong>Expected result</strong><p>${escapeHtml(selected.expected)}</p></div></article><section class="academy-panel"><h2>Submit your project</h2><p>Paste your project code (at least 40 characters). Supabase checks for project-specific evidence and awards XP once per account.</p>${completed?'<div class="safety-note"><strong>Project reward already earned.</strong> Your saved reward cannot be claimed again.</div>':`<form id="project-submission-form" data-project-id="${selected.id}"><label class="project-submit-label" for="project-submission">Your project code</label><textarea id="project-submission" name="submission" minlength="40" maxlength="10000" required placeholder="Paste the code you built and tested..."></textarea><button class="button button-primary" type="submit">Submit project for XP</button><p class="form-message" id="project-message"></p></form>`}</section></div>`;
    return;
  }
  pageContent.innerHTML = `<div class="eyebrow">LEARN BY BUILDING</div><h1 class="page-title">Project library</h1><p class="page-intro">Choose a small project, follow the steps, test your result, and submit your work for a one-time database-verified reward.</p><section class="project-library-grid">${academyProjects.map(project=>`<article class="project-library-card"><div class="course-card-top"><span class="course-tag">${escapeHtml(project.difficulty)}</span><span class="project-language">${escapeHtml(project.language)}</span></div><h2>${escapeHtml(project.title)}</h2><p>${project.minutes} min · ${academyEarned("project",project.id)?"Reward earned":"40–70 XP available"}</p><button class="button ${academyEarned("project",project.id)?"button-quiet":"button-primary"}" data-open-project="${project.id}">${academyEarned("project",project.id)?"Review project":"View project →"}</button></article>`).join("")}</section>`;
}
function renderCommunity() {
  activePage = "community"; setHeader("Student community");
  if (!requireAuthentication("community")) return;
  const moderationLink=authUser.app_metadata?.role==="moderator"?`<button class="button button-quiet" data-page="community-moderation">Moderation tools</button>`:"";
  pageContent.innerHTML = `<div class="community-header"><div><div class="eyebrow">LEARN TOGETHER</div><h1 class="page-title">Student community</h1><p class="page-intro">Ask questions, share a project, and help each other learn. Your private email is never shown.</p></div>${moderationLink}</div><section class="academy-panel community-compose"><h2>Start a conversation</h2><form id="community-post-form" class="community-form"><div class="community-form-row"><label>Post type<select name="post_type"><option value="discussion">Discussion</option><option value="question">Question</option><option value="project">Project share</option></select></label><label>Title<input name="title" minlength="4" maxlength="120" required placeholder="What are you learning?"></label></div><label>Message<textarea name="body" minlength="10" maxlength="5000" required placeholder="Share your question, idea, or project..."></textarea></label><button class="button button-primary" type="submit">Publish post</button><p class="form-message" id="community-post-message"></p></form></section><div class="section-heading"><div><h2>Recent posts</h2><p>Be kind, share context, and report anything unsafe.</p></div></div><section id="community-feed" class="community-feed"><div class="empty-state">Loading community posts…</div></section>`;
  loadCommunityFeed().catch(error=>{
    console.error("Could not load community feed:",error);
    const feed=document.getElementById("community-feed");
    if(feed) feed.innerHTML=`<div class="empty-state">Community posts could not be loaded: ${escapeHtml(error.message)}. Confirm that supabase/academy.sql is installed.</div>`;
  });
}
async function renderModerationQueue() {
  activePage="community-moderation";setHeader("Moderation");
  if(!requireAuthentication("community-moderation"))return;
  if(authUser.app_metadata?.role!=="moderator"){renderCommunity();setAppStatus("Moderator access is required.","error");return;}
  pageContent.innerHTML=`<button class="back-link" data-page="community">← Community</button><div class="eyebrow">COMMUNITY CARE</div><h1 class="page-title">Moderation queue</h1><p class="page-intro">Review user reports and keep the learning space respectful.</p><section id="moderation-queue" class="community-feed"><div class="empty-state">Loading moderation queue…</div></section><section class="academy-panel moderation-announcement"><h2>Announce a new course</h2><p>Only moderators can send an in-app course announcement to registered learners.</p><form id="course-announcement-form" class="community-form"><div class="community-form-row"><label>Course key<input name="course_key" minlength="2" maxlength="80" required placeholder="python-data-tools"></label><label>Title<input name="title" minlength="4" maxlength="100" required placeholder="New learning path available"></label></div><label>Announcement<textarea name="body" minlength="10" maxlength="500" required></textarea></label><button class="button button-primary" type="submit">Publish announcement</button></form></section>`;
  try{
    const {data:reports,error}=await authClient.from("community_reports").select("id,post_id,reason,created_at,report_status").eq("report_status","open").order("created_at",{ascending:true}).limit(100);
    if(error)throw error;
    const postIds=[...new Set((reports||[]).map(report=>report.post_id))];
    let posts=[];
    if(postIds.length){const result=await authClient.from("community_posts").select("id,title,body,moderation_status").in("id",postIds);if(result.error)throw result.error;posts=result.data||[];}
    const queue=document.getElementById("moderation-queue");
    if(!queue)return;
    if(!reports?.length){queue.innerHTML=`<div class="empty-state">No open reports. Thanks for keeping the community welcoming.</div>`;return;}
    queue.innerHTML=reports.map(report=>{
      const post=posts.find(item=>item.id===report.post_id);
      return `<article class="community-post moderation-item"><div class="community-post-head"><strong>Report #${report.id}</strong><small>${new Date(report.created_at).toLocaleString()}</small></div><p><strong>Reason:</strong> ${escapeHtml(report.reason)}</p>${post?`<h2>${escapeHtml(post.title)}</h2><p class="community-post-body">${escapeHtml(post.body)}</p><small>Current status: ${escapeHtml(post.moderation_status)}</small><div class="moderation-actions"><button class="button button-quiet" data-moderate-post="${post.id}" data-moderation-status="${post.moderation_status==="published"?"hidden":"published"}">${post.moderation_status==="published"?"Hide post":"Restore post"}</button><button class="button button-quiet" data-moderate-post="${post.id}" data-moderation-status="removed">Remove post</button></div>`:`<p class="community-post-body">The reported post is no longer available.</p>`}<button class="text-button" data-close-report="${report.id}" data-report-status="reviewed">Mark report reviewed</button></article>`;
    }).join("");
  }catch(error){console.error("Could not load moderation queue:",error);const queue=document.getElementById("moderation-queue");if(queue)queue.innerHTML=`<div class="empty-state">Moderation queue could not be loaded: ${escapeHtml(error.message)}</div>`;}
}
async function loadCommunityFeed() {
  if (!authClient || !authUser) throw new Error("Sign in to load the community.");
  const {data:posts,error}=await authClient.from("community_feed").select("id,author_id,username,avatar_url,post_type,title,body,created_at,like_count,liked_by_me,comment_count").order("created_at",{ascending:false}).limit(30);
  if(error)throw error;
  const ids=(posts||[]).map(post=>post.id);
  let comments=[];
  if(ids.length){
    const result=await authClient.from("community_comment_feed").select("id,post_id,author_id,username,body,created_at").in("post_id",ids).order("created_at",{ascending:true});
    if(result.error)throw result.error;
    comments=result.data||[];
  }
  const feed=document.getElementById("community-feed");
  if(!feed||activePage!=="community")return;
  if(!posts?.length){feed.innerHTML=`<div class="empty-state">No posts yet. Start the first discussion or share a project you're building.</div>`;return;}
  feed.innerHTML=posts.map(post=>{
    const replies=comments.filter(comment=>comment.post_id===post.id);
    return `<article class="community-post"><div class="community-post-head">${academyAvatar(post.username,post.avatar_url)}<div><strong>${escapeHtml(post.username||"Learner")}</strong><small>${escapeHtml(post.post_type)} · ${new Date(post.created_at).toLocaleString()}</small></div><button class="text-button" data-report-post="${post.id}" aria-label="Report this post">Report</button></div><h2>${escapeHtml(post.title)}</h2><p class="community-post-body">${escapeHtml(post.body).replace(/\n/g,"<br>")}</p><div class="community-post-actions"><button class="community-action ${post.liked_by_me?"liked":""}" data-like-post="${post.id}">♥ ${post.like_count} · ${post.liked_by_me?"Liked":"Like"}</button><span>${post.comment_count} replies</span></div><div class="community-comments">${replies.map(comment=>`<div class="community-comment"><strong>${escapeHtml(comment.username||"Learner")}</strong><p>${escapeHtml(comment.body)}</p><small>${new Date(comment.created_at).toLocaleString()}</small></div>`).join("")}<form class="community-comment-form" data-comment-post="${post.id}"><input name="body" maxlength="2000" required placeholder="Write a helpful reply…"><button class="button button-quiet" type="submit">Reply</button></form></div></article>`;
  }).join("");
}
async function renderLeaderboard() {
  activePage="leaderboard";setHeader("Leaderboard");
  if(!requireAuthentication("leaderboard"))return;
  const view=leaderboardPeriod==="all-time"?"academy_leaderboard_all_time":"academy_leaderboard_weekly";
  pageContent.innerHTML=`<div class="eyebrow">CELEBRATE CONSISTENCY</div><h1 class="page-title">Leaderboard</h1><p class="page-intro">Only learners who opt in appear here. Private email addresses are never displayed.</p><div class="leaderboard-tabs"><button class="button ${leaderboardPeriod==="weekly"?"button-primary":"button-quiet"}" data-leaderboard-period="weekly">This week</button><button class="button ${leaderboardPeriod==="all-time"?"button-primary":"button-quiet"}" data-leaderboard-period="all-time">All time</button></div><section id="leaderboard-results" class="leaderboard-results"><div class="empty-state">Loading rankings…</div></section>`;
  const {data,error}=await authClient.from(view).select("user_id,username,avatar_url,xp,level_name,rank").order("rank",{ascending:true}).limit(100);
  if(error){console.error("Could not load leaderboard:",error);const results=document.getElementById("leaderboard-results");if(results)results.innerHTML=`<div class="empty-state">Leaderboard could not be loaded: ${escapeHtml(error.message)}. Confirm that supabase/academy.sql is installed.</div>`;return;}
  const results=document.getElementById("leaderboard-results");
  if(!results||activePage!=="leaderboard")return;
  if(!data?.length){results.innerHTML=`<div class="empty-state">No opted-in learners have earned XP ${leaderboardPeriod==="weekly"?"this week":"yet"}. Complete a path quiz or project to get started.</div>`;return;}
  results.innerHTML=`<div class="leaderboard-table">${data.map(item=>`<article class="leaderboard-row ${item.user_id===authUser.id?"is-you":""}"><span class="leaderboard-rank">${item.rank<=3?["🥇","🥈","🥉"][item.rank-1]:`#${item.rank}`}</span>${academyAvatar(item.username,item.avatar_url)}<span class="leaderboard-name"><strong>${escapeHtml(item.username||"Learner")}${item.user_id===authUser.id?" · You":""}</strong><small>${escapeHtml(item.level_name)}</small></span><strong class="leaderboard-xp">${Number(item.xp).toLocaleString()} XP</strong></article>`).join("")}</div>`;
}
async function submitProject(form) {
  const projectId=form.dataset.projectId;
  const message=form.querySelector(".form-message");
  const button=form.querySelector('[type="submit"]');
  if(!requireAuthentication("projects"))return;
  const submission=new FormData(form).get("submission")?.toString()||"";
  if(submission.trim().length<40){message.textContent="Add at least 40 characters of work or reflection.";return;}
  button.disabled=true;button.textContent="Verifying project…";
  try{
    const {data,error}=await authClient.rpc("submit_academy_activity",{p_activity_type:"project",p_activity_key:projectId,p_answer:null,p_submission:submission});
    if(error)throw error;
    const xp=Array.isArray(data)?data[0]?.xp_awarded:0;
    try { await loadAcademyAccount(); }
    catch(refreshError){
      console.error("Project reward was recorded, but academy data could not refresh:",refreshError);
      message.textContent=`The server accepted the project and recorded ${xp} XP, but your account display could not refresh. Reload to see the saved reward.`;
      button.disabled=true;button.textContent="Reward saved";
      setAppStatus(`Project reward saved, but account display refresh failed: ${refreshError.message}`,"error");
      return;
    }
    renderProjects(projectId);
    setAppStatus(xp?`Project submitted. ${xp} XP has been added to your account.`:"This project reward was already earned.","success");
  }catch(error){
    console.error("Project submission failed:",error);
    message.textContent=`Project reward could not be saved: ${error.message}`;
    button.disabled=false;button.textContent="Submit project for XP";
  }
}
async function saveAcademyGoal(form) {
  if(!requireAuthentication("dashboard"))return;
  const button=form.querySelector('[type="submit"]');button.disabled=true;button.textContent="Saving…";
  try{
    const values=new FormData(form);
    const result=await authClient.from("gamification_settings").upsert({
      user_id:authUser.id,daily_goal:Number(values.get("daily_goal")),
      reminders_enabled:values.get("reminders_enabled")==="on",
      public_leaderboard:values.get("public_leaderboard")==="on",
      updated_at:new Date().toISOString()
    },{onConflict:"user_id"});
    if(result.error)throw result.error;
    try { await loadAcademyAccount(); }
    catch(refreshError){
      console.error("Academy preferences were saved, but display refresh failed:",refreshError);
      setAppStatus(`Your goal settings were saved, but the dashboard could not refresh: ${refreshError.message}`,"error");
      button.textContent="Saved";
      return;
    }
    renderPersonalDashboard();
    setAppStatus("Your learning goal and privacy settings are saved.","success");
  }catch(error){
    console.error("Could not save academy goal:",error);
    button.disabled=false;button.textContent="Save goals";
    setAppStatus(`Your goal could not be saved: ${error.message}`,"error");
  }
}
async function markAcademyNotification(notificationId) {
  try{
    const {error}=await authClient.rpc("set_academy_notification_read",{p_notification_id:Number(notificationId)});
    if(error)throw error;
    let refreshError=null;
    try{await loadAcademyAccount();}catch(error){refreshError=error;console.error("Notification was marked read, but display refresh failed:",error);}
    if(activePage==="dashboard")renderPersonalDashboard();else setAppStatus("Notification marked as read.","success");
    if(refreshError)setAppStatus(`Notification was marked read, but the display could not refresh: ${refreshError.message}`,"error");
  }catch(error){console.error("Could not update notification:",error);setAppStatus(`Notification could not be updated: ${error.message}`,"error");}
}
async function submitCommunityPost(form) {
  const message=document.getElementById("community-post-message");
  const button=form.querySelector('[type="submit"]');button.disabled=true;button.textContent="Publishing…";
  const values=new FormData(form);
  const {error}=await authClient.from("community_posts").insert({post_type:values.get("post_type"),title:values.get("title"),body:values.get("body")});
  if(error){console.error("Could not publish community post:",error);message.textContent=`Post could not be published: ${error.message}`;button.disabled=false;button.textContent="Publish post";return;}
  renderCommunity();setAppStatus("Your post was published.","success");
}
async function submitCommunityComment(form) {
  const button=form.querySelector('[type="submit"]');button.disabled=true;
  const values=new FormData(form);
  const {error}=await authClient.from("community_comments").insert({post_id:Number(form.dataset.commentPost),body:values.get("body")});
  if(error){console.error("Could not publish community reply:",error);button.disabled=false;setAppStatus(`Reply could not be published: ${error.message}`,"error");return;}
  try { await loadCommunityFeed(); }
  catch(error) { console.error("Reply was saved, but community feed refresh failed:",error);setAppStatus(`Your reply was saved, but the feed could not refresh: ${error.message}`,"error"); }
}
async function toggleCommunityLike(postId) {
  const {data:existing,error:lookupError}=await authClient.from("community_likes").select("post_id").eq("post_id",Number(postId)).eq("user_id",authUser.id).maybeSingle();
  if(lookupError){setAppStatus(`Like could not be updated: ${lookupError.message}`,"error");return;}
  const result=existing
    ? await authClient.from("community_likes").delete().eq("post_id",Number(postId)).eq("user_id",authUser.id)
    : await authClient.from("community_likes").insert({post_id:Number(postId),user_id:authUser.id});
  if(result.error){console.error("Community like failed:",result.error);setAppStatus(`Like could not be updated: ${result.error.message}`,"error");return;}
  await loadCommunityFeed();
}
async function reportCommunityPost(postId) {
  const {error}=await authClient.from("community_reports").insert({post_id:Number(postId),reason:"Please review this post for potentially inappropriate content."});
  if(error){console.error("Could not report community post:",error);setAppStatus(`Report could not be sent: ${error.message}`,"error");return;}
  setAppStatus("Thank you. Your report was sent to the moderation queue.","success");
}
async function moderateCommunityPost(postId,status) {
  try{
    const {error}=await authClient.rpc("moderate_community_content",{p_content_type:"post",p_content_id:Number(postId),p_status:status});
    if(error)throw error;
    await renderModerationQueue();setAppStatus(`Post marked ${status}.`,"success");
  }catch(error){console.error("Community moderation failed:",error);setAppStatus(`Post moderation failed: ${error.message}`,"error");}
}
async function closeCommunityReport(reportId,status) {
  try{
    const {error}=await authClient.rpc("moderate_community_report",{p_report_id:Number(reportId),p_status:status});
    if(error)throw error;
    await renderModerationQueue();setAppStatus("Report reviewed.","success");
  }catch(error){console.error("Could not update community report:",error);setAppStatus(`Report could not be updated: ${error.message}`,"error");}
}
async function announceAcademyCourse(form) {
  const values=new FormData(form);const button=form.querySelector('[type="submit"]');button.disabled=true;
  try{
    const {data,error}=await authClient.rpc("announce_academy_course",{p_course_key:values.get("course_key"),p_title:values.get("title"),p_body:values.get("body")});
    if(error)throw error;
    if(!data)throw new Error("An announcement already exists for that course key.");
    form.reset();setAppStatus("Course announcement sent to registered learners.","success");
  }catch(error){console.error("Could not announce course:",error);setAppStatus(`Announcement failed: ${error.message}`,"error");}
  finally{if(button.isConnected)button.disabled=false;}
}
function renderQuizResults() {
  const rewardedQuizKeys=new Set(academyRewards.filter(item=>item.activity_type==="path_quiz").map(item=>item.activity_key));
  const entries = [
    ...Object.entries(state.quizScores || {}).filter(([key])=>!rewardedQuizKeys.has(key)).map(([key,result])=>({key,result,passed:Number(result.score)>0})),
    ...academyRewards.filter(item=>item.activity_type==="path_quiz").map(item=>({
      key:item.activity_key,
      result:{score:1,attempts:1,completedAt:item.created_at},
      passed:true
    }))
  ];
  if (!entries.length) return `<div class="empty-state">Complete a lesson quiz to see your results here.</div>`;
  return `<div class="recent-list">${entries.map(({key,result,passed})=>`<div class="recent-row"><div class="recent-icon">✦</div><div><strong>${escapeHtml(key.replace(/-/g," ").replace(/\b\w/g,char=>char.toUpperCase()))}</strong><small>${passed ? "1 of 1 correct" : "0 of 1 correct"} · ${Number(result.attempts)||1} attempt${Number(result.attempts)===1?"":"s"}</small></div></div>`).join("")}</div>`;
}
function requireAuthentication(page) {
  if (authUser) return true;
  renderLogin("Please log in to view your account.");
  return false;
}
function renderProfile(editing = false) {
  if (!requireAuthentication("profile")) return;
  activePage = "profile"; setHeader("My Profile");
  const profile = authProfile || {};
  const displayName = profile.full_name || authUser.user_metadata?.full_name || "Learner";
  const username = profile.username || authUser.user_metadata?.username || "";
  const initials = displayName.trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase();
  const created = profile.created_at ? new Date(profile.created_at).toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}) : "Account date unavailable";
  pageContent.innerHTML = `<div class="eyebrow">YOUR ACCOUNT</div><h1 class="page-title">My Profile</h1><p class="page-intro">Manage the personal details connected to your learning account.</p><section class="profile-card"><div class="profile-hero"><div class="profile-large-avatar">${escapeHtml(initials||"S")}</div><div><h2>${escapeHtml(displayName)}</h2><p>@${escapeHtml(username)}</p></div><button class="button button-quiet" data-edit-profile>${editing?"Cancel":"Edit profile"}</button></div>
    ${editing?`<form id="profile-form" class="auth-form profile-edit-form" novalidate><label>Full name<input name="fullName" value="${escapeHtml(profile.full_name||"")}" maxlength="80" required></label><label>Username<input name="username" value="${escapeHtml(username)}" minlength="3" maxlength="24" required></label><label>Email address<input name="email" type="email" value="${escapeHtml(profile.email||authUser.email||"")}" autocomplete="email" required><small>Email changes require confirmation from your inbox.</small></label><p class="form-message" id="profile-message" role="status"></p><button class="button button-primary" type="submit">Save changes</button></form>`:`<div class="profile-details"><div><small>Full name</small><strong>${escapeHtml(displayName)}</strong></div><div><small>Username</small><strong>@${escapeHtml(username)}</strong></div><div><small>Email address</small><strong>${escapeHtml(profile.email||authUser.email||"")}</strong></div><div><small>Account created</small><strong>${escapeHtml(created)}</strong></div></div>`}
    <div class="profile-security"><h3>Change password</h3><form id="change-password-form" class="auth-form" novalidate><label>New password<span class="password-field"><input name="password" type="password" autocomplete="new-password" required><button type="button" class="password-toggle" data-toggle-password>Show</button></span><small>12+ characters with uppercase, lowercase, a number, and a symbol.</small></label><label>Confirm new password<input name="confirmPassword" type="password" autocomplete="new-password" required></label><p class="form-message" id="password-message" role="status"></p><button class="button button-quiet" type="submit">Update password</button></form></div></section>`;
}
function renderSignupSuccess(email) {
  activePage = "register"; setHeader("Check your email");
  pageContent.innerHTML = `<section class="auth-layout"><div class="auth-card"><div class="auth-brand-mark">✓</div><div class="eyebrow">CHECK YOUR INBOX</div><h1>Confirm your email</h1><p class="auth-description">Supabase accepted the registration request for <strong>${escapeHtml(email)}</strong>. If email confirmation is enabled, open the message from your Supabase project to verify the address before logging in.</p><button class="button button-primary auth-submit" data-page="login">Go to log in</button></div></section>`;
}
async function handleAuthFormSubmit(event) {
  const form = event.target;
  if (!["login-form", "register-form", "forgot-form", "reset-form", "profile-form", "change-password-form"].includes(form.id)) return;
  event.preventDefault();
  const messageId = {
    "login-form":"login-message", "register-form":"register-message", "forgot-form":"forgot-message",
    "reset-form":"reset-message", "profile-form":"profile-message", "change-password-form":"password-message"
  }[form.id];
  if (!authClient) {
    authMessage(messageId, "Authentication is not connected yet. Configure Supabase using SUPABASE_SETUP.md; no account was created and no sign-in was attempted.");
    return;
  }
  if (form.id === "login-form") {
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
      authMessage(messageId, "Enter a valid email address and your password.");
      return;
    }
    rememberSession = form.elements.remember.checked;
    setFormBusy(form, true, "Signing in…");
    try {
      const { error } = await authClient.auth.signInWithPassword({ email, password });
      if (error) {
        console.error("Sign-in failed:", error);
        authMessage(messageId, "We could not sign you in. Check your email and password, confirm your email if required, and try again.");
        return;
      }
      const { data: sessionData, error: sessionError } = await authClient.auth.getSession();
      if (sessionError) {
        authMessage(messageId, `Sign-in succeeded, but the session could not be loaded: ${sessionError.message}`);
        return;
      }
      if (sessionData.session?.user) {
        try {
          await loadAuthenticatedAccount(sessionData.session.user);
          renderPersonalDashboard();
          setAppStatus("You are signed in.", "success");
        } catch (error) {
          console.error("Sign-in account setup failed:", error);
          authMessage(messageId, `Signed in, but your account data could not be loaded: ${error.message}`);
        }
      }
    } catch (error) {
      console.error("Sign-in request failed:", error);
      authMessage(messageId, `The sign-in request could not be completed: ${error.message}`);
    } finally { if (form.isConnected) setFormBusy(form, false, "Log in"); }
    return;
  }
  if (form.id === "register-form") {
    const fullName = form.elements.fullName.value.trim();
    const username = form.elements.username.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    if (fullName.length < 2 || fullName.length > 80) { authMessage(messageId, "Enter a name between 2 and 80 characters."); return; }
    if (!usernameValid(username)) { authMessage(messageId, "Username must be 3–24 letters, numbers, or underscores."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) { authMessage(messageId, "Enter a valid email address."); return; }
    if (!validStrongPassword(password)) { authMessage(messageId, "Choose a password with at least 12 characters, uppercase and lowercase letters, a number, and a symbol."); return; }
    if (password !== form.elements.confirmPassword.value) { authMessage(messageId, "The passwords do not match."); return; }
    if (!form.elements.terms.checked) { authMessage(messageId, "Please agree to the Terms of Service to create an account."); return; }
    setFormBusy(form, true, "Checking username…");
    try {
      const available = await checkUsernameAvailable(username);
      if (!available) { authMessage(messageId, "That username is unavailable. Try another one."); return; }
      setFormBusy(form, true, "Creating account…");
      const { data, error } = await authClient.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, username },
          emailRedirectTo: `${location.origin}${location.pathname}`
        }
      });
      if (error) throw error;
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        authMessage(messageId, "An account may already exist for this email. Try logging in or use password recovery.");
        return;
      }
      if (data.session?.user) {
        await loadAuthenticatedAccount(data.session.user);
        renderPersonalDashboard();
        setAppStatus("Your account is ready. Welcome to Study Easy!", "success");
      } else {
        renderSignupSuccess(email);
      }
    } catch (error) {
      console.error("Registration failed:", error);
      authMessage(messageId, /username|profiles_username/i.test(error.message) ? "That username was just taken. Choose a different username." : `Account creation failed: ${error.message}`);
    } finally { setFormBusy(form, false, "Create account"); }
    return;
  }
  if (form.id === "forgot-form") {
    const email = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { authMessage(messageId, "Enter a valid email address."); return; }
    setFormBusy(form, true, "Sending recovery email…");
    try {
      const redirectTo = `${location.origin}${location.pathname}?auth=reset`;
      const { error } = await authClient.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      authMessage(messageId, "Supabase accepted the recovery request. Check the inbox for this account and follow the time-limited link to choose a new password.", "success");
    } catch (error) {
      console.error("Password recovery request failed:", error);
      authMessage(messageId, `The recovery request could not be sent: ${error.message}`);
    } finally { setFormBusy(form, false, "Send recovery email"); }
    return;
  }
  if (form.id === "reset-form" || form.id === "change-password-form") {
    const password = form.elements.password.value;
    if (!validStrongPassword(password)) { authMessage(messageId, "Choose a password with at least 12 characters, uppercase and lowercase letters, a number, and a symbol."); return; }
    if (password !== form.elements.confirmPassword.value) { authMessage(messageId, "The passwords do not match."); return; }
    setFormBusy(form, true, "Updating password…");
    try {
      const { error } = await authClient.auth.updateUser({ password });
      if (error) throw error;
      if (form.id === "reset-form") {
        recoveringPassword = false;
        renderLogin("Your password was changed successfully. You can now log in with the new password.");
      } else {
        authMessage(messageId, "Your password was updated.", "success");
        form.reset();
      }
    } catch (error) {
      console.error("Password update failed:", error);
      authMessage(messageId, `The password could not be updated: ${error.message}`);
    } finally {
      if (form.isConnected) setFormBusy(form, false, form.id === "reset-form" ? "Update password" : "Update password");
    }
    return;
  }
  if (form.id === "profile-form") {
    const fullName = form.elements.fullName.value.trim();
    const username = form.elements.username.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    if (fullName.length < 2 || fullName.length > 80) { authMessage(messageId, "Enter a name between 2 and 80 characters."); return; }
    if (!usernameValid(username)) { authMessage(messageId, "Username must be 3–24 letters, numbers, or underscores."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { authMessage(messageId, "Enter a valid email address."); return; }
    setFormBusy(form, true, "Saving changes…");
    try {
      if (username.toLowerCase() !== authProfile.username.toLowerCase() && !(await checkUsernameAvailable(username))) {
        authMessage(messageId, "That username is unavailable. Try another one.");
        return;
      }
      const { error: updateError } = await authClient.from("profiles").update({ full_name: fullName, username }).eq("id", authUser.id);
      if (updateError) throw updateError;
      const { error: metadataError } = await authClient.auth.updateUser({ data: { full_name: fullName, username } });
      if (metadataError) throw metadataError;
      let emailMessage = "";
      if (email !== (authProfile.email || authUser.email).toLowerCase()) {
        const { error: emailError } = await authClient.auth.updateUser({ email });
        if (emailError) throw emailError;
        emailMessage = " A confirmation link was sent to the new email address; it will update after confirmation.";
      }
      authProfile = { ...authProfile, full_name: fullName, username };
      renderAccountNavigation();
      renderProfile();
      setAppStatus(`Profile updated.${emailMessage}`, "success");
    } catch (error) {
      console.error("Profile update failed:", error);
      authMessage(messageId, `The profile could not be updated: ${error.message}`);
    } finally { if (form.isConnected) setFormBusy(form, false, "Save changes"); }
  }
}
async function logOut() {
  if (!authClient) { renderLogin("Authentication is not connected."); return; }
  const { error } = await authClient.auth.signOut();
  if (error) {
    console.error("Sign-out failed:", error);
    setAppStatus(`Could not sign out: ${error.message}`, "error");
    return;
  }
  authUser = null;
  authProfile = null;
  progressUpdatedAt = {};
  academySummary = null;
  academyRewards = [];
  academyAchievements = [];
  academyNotifications = [];
  state = loadState();
  renderAccountNavigation();
  renderSidebar();
  renderHome();
  setAppStatus("You have been logged out.", "success");
}
function renderSidebar() {
  document.getElementById("sidebar-courses").innerHTML = ["web", "app", "linux", "server"].map(id => {
    const course = courses[id];
    const active = activePage === "course" && (activeCourse === id || (id === "linux" && activeCourse === "server"));
    return `<button class="sidebar-course ${active ? "active" : ""}" data-course="${id}"><span class="course-dot ${id === "app" || id === "server" ? "purple" : ""}"></span>${course.short}<span style="margin-left:auto;color:var(--subtle)">${progressPercent(id)}%</span></button>`;
  }).join("");
}
function setHeader(label) {
  document.getElementById("breadcrumb-current").textContent = label;
  document.querySelectorAll(".side-nav .nav-link").forEach(button => {
    const selected = (button.dataset.page && (button.dataset.page === activePage ||
      (button.dataset.page === "learning-paths" && activePage === "path-lesson") ||
      (button.dataset.page === "community" && activePage === "community-moderation") ||
      (button.dataset.page === "linux-terminal" && activePage === "linux-commands"))) ||
      (button.dataset.course && activePage === "course" && (button.dataset.course === activeCourse || (button.dataset.course === "linux" && activeCourse === "server")));
    button.classList.toggle("active", Boolean(selected));
  });
  document.querySelectorAll(".sidebar-course").forEach(button => {
    const selected = activePage === "course" &&
      (button.dataset.course === activeCourse || (button.dataset.course === "linux" && activeCourse === "server"));
    button.classList.toggle("active", selected);
  });
}
function renderHome() {
  activePage = "home"; setHeader("Dashboard");
  const completed = totalDone();
  pageContent.innerHTML = `
    <section class="welcome">
      <div class="welcome-copy"><div class="eyebrow">LEARN. PRACTICE. BUILD.</div>
        <h1>Learn development <span>step by step</span></h1>
        <p>Follow short lessons, answer quick checks, and build real projects at your own pace.</p>
        <div class="welcome-actions"><button class="button button-primary" data-continue>Start learning <span>→</span></button><button class="button button-quiet" data-page="projects">View projects <span>◈</span></button></div>
      </div>
      <div class="welcome-art" aria-hidden="true"><div class="art-orbit"></div><div class="art-orbit two"></div><div class="art-core">{ }</div><span class="art-spark one">✦</span><span class="art-spark two">✧</span></div>
    </section>
    ${renderQuickChallenge()}
    <div class="section-heading"><div><h2>Build your first skill</h2><p>Start with one guided course. Learn a little, practice, then move forward.</p></div><button class="text-button" data-show-all>Browse all courses →</button></div>
    <section class="curriculum-list" aria-label="Learning curriculum">${["web", "app", "linux", "server"].map((id, position) => {
      const course = courses[id];
      const done = id === "linux" ? linuxCategoryDone() : courseDone(id);
      const total = id === "linux" ? linuxCategoryTotal() : course.lessons.length;
      const labels = ["Responsive websites", "Mobile applications", "Linux commands", "Ubuntu servers"];
      return `
      <article class="curriculum-block" data-course="${id}" tabindex="0" role="button" aria-label="Open ${course.name}">
        <div class="curriculum-number">${String(position + 1).padStart(2, "0")}</div>
        <div class="curriculum-icon">${course.icon}</div>
        <div class="curriculum-copy"><span>${escapeHtml(labels[position])}</span><h3>${course.name}</h3><p>${course.description}</p></div>
        <div class="curriculum-progress"><strong>${done}/${total}</strong><small>lessons complete</small><div class="progress-track"><div class="progress-fill" style="width:${progressPercent(id)}%"></div></div></div>
        <button class="curriculum-open" tabindex="-1" aria-label="Start ${course.name}">→</button>
      </article>`;
    }).join("")}</section>
    <section class="stats-row">
      <div class="stat-card"><div class="stat-icon">▤</div><div><strong>${completed}<small style="font-size:11px;color:var(--muted);font-weight:500"> / ${Object.values(courses).reduce((n,c)=>n+c.lessons.length,0)}</small></strong><small>Lessons completed</small></div></div>
      <div class="stat-card"><div class="stat-icon">✓</div><div><strong>${["web", "app", "linux"].filter(id => progressPercent(id) === 100).length}</strong><small>Learning paths completed</small></div></div>
      <div class="stat-card"><div class="stat-icon">✦</div><div><strong>${earnedBadges().length}</strong><small>Achievements earned</small></div></div>
    </section>
    <div class="section-heading"><div><h2>Pick up where you left off</h2><p>Your next step is only one click away.</p></div></div>
    ${renderRecent()}
    <div class="section-heading"><div><h2>Your achievements</h2><p>Every little win counts.</p></div></div>
    <div class="achievement-row">${badgeMarkup()}</div>`;
}
function renderAITutorPage() {
  activePage = "ai-tutor";
  setHeader("AI programming tutor");
  if (!window.StudyEasyTutor?.render) {
    pageContent.innerHTML = `<div class="empty-state">The AI tutor interface could not load. Check your connection and refresh the page.</div>`;
    return;
  }
  window.StudyEasyTutor.render(authClient, authUser);
}
function renderRecent() {
  const id = state.last.course in courses ? state.last.course : "web";
  const index = Math.min(Math.max(0, Number(state.last.lesson) || 0), courses[id].lessons.length - 1);
  const lesson = courses[id].lessons[index];
  return `<div class="recent-list"><div class="recent-row" data-open-lesson="${id}:${index}"><div class="recent-icon">${courses[id].icon}</div><div><strong>${escapeHtml(lesson.title)}</strong><small>${courses[id].name} · ${lesson.time}</small></div><span class="recent-arrow">→</span></div></div>`;
}
function createQuickChallenge() {
  const questions = Object.values(courses).flatMap(course =>
    course.lessons.map(lesson => ({ ...lesson, courseName: course.name }))
  );
  for (let index = questions.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [questions[index], questions[swapIndex]] = [questions[swapIndex], questions[index]];
  }
  return { questions: questions.slice(0, 3), index: 0, score: 0, selected: null, complete: false };
}
function renderQuickChallenge() {
  if (!quickChallenge) quickChallenge = createQuickChallenge();
  const question = quickChallenge.questions[quickChallenge.index];
  if (quickChallenge.complete) {
    return `<section class="quick-challenge is-complete" aria-live="polite">
      <div class="quick-challenge-copy"><div class="quick-challenge-label"><span class="quick-challenge-icon">✦</span> BRAIN BOOST COMPLETE</div>
        <h2>Nice work, brainiac!</h2><p>You got ${quickChallenge.score} of ${quickChallenge.questions.length} right. Every question is a little win.</p>
        <button class="button button-primary" data-quick-replay>Play another round <span>↻</span></button>
      </div><div class="quick-celebration" aria-hidden="true">✦</div>
    </section>`;
  }
  const options = question.options.map((option, index) => {
    const selected = quickChallenge.selected !== null;
    const resultClass = selected && index === question.answer ? "correct" :
      selected && index === quickChallenge.selected ? "incorrect" : "";
    return `<button class="quick-option ${resultClass}" data-quick-answer="${index}" ${selected ? "disabled" : ""}><span>${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}</button>`;
  }).join("");
  const feedback = quickChallenge.selected === null ? "" : quickChallenge.selected === question.answer
    ? `<p class="quick-feedback correct" aria-live="polite">Brilliant! You got it. ✨</p>`
    : `<p class="quick-feedback" aria-live="polite">Good try! The answer is highlighted. Keep going!</p>`;
  return `<section class="quick-challenge" aria-labelledby="quick-challenge-title">
    <div class="quick-challenge-copy"><div class="quick-challenge-label"><span class="quick-challenge-icon">✦</span> QUICK BRAIN BOOST <span class="quick-challenge-count">${quickChallenge.index + 1} / ${quickChallenge.questions.length}</span></div>
      <h2 id="quick-challenge-title">${escapeHtml(question.question)}</h2><p class="quick-challenge-topic">${escapeHtml(question.courseName)} · ${escapeHtml(question.title)}</p>
      <div class="quick-challenge-progress" aria-label="Question ${quickChallenge.index + 1} of ${quickChallenge.questions.length}">${quickChallenge.questions.map((_, index) => `<span class="${index <= quickChallenge.index ? "current" : ""} ${index < quickChallenge.index ? "done" : ""}"></span>`).join("")}</div>
      <div class="quick-options">${options}</div>${feedback}
      ${quickChallenge.selected === null ? "" : `<button class="button button-primary quick-next" data-quick-next>${quickChallenge.index === quickChallenge.questions.length - 1 ? "See my score" : "Next question"} <span>→</span></button>`}
      <small class="quick-challenge-note">Just for practice — your course progress stays yours to earn.</small>
    </div><div class="quick-challenge-art" aria-hidden="true"><span>?</span><i>✦</i><b>✧</b></div>
  </section>`;
}
function refreshQuickChallenge() {
  const challenge = document.querySelector(".quick-challenge");
  if (challenge) challenge.outerHTML = renderQuickChallenge();
}
function answerQuickChallenge(answer) {
  if (!quickChallenge || quickChallenge.selected !== null) return;
  const question = quickChallenge.questions[quickChallenge.index];
  if (!Number.isInteger(answer) || answer < 0 || answer >= question.options.length) return;
  quickChallenge.selected = answer;
  if (answer === question.answer) quickChallenge.score++;
  refreshQuickChallenge();
}
function advanceQuickChallenge() {
  if (!quickChallenge || quickChallenge.selected === null) return;
  if (quickChallenge.index === quickChallenge.questions.length - 1) quickChallenge.complete = true;
  else {
    quickChallenge.index++;
    quickChallenge.selected = null;
  }
  refreshQuickChallenge();
}
function replayQuickChallenge() {
  quickChallenge = createQuickChallenge();
  refreshQuickChallenge();
}
function earnedBadges() {
  const earned = [];
  if (totalDone() > 0) earned.push("first");
  if (totalDone() >= 5) earned.push("five");
  if (courseDone("web") > 0) earned.push("web");
  if (courseDone("app") > 0) earned.push("app");
  if (courseDone("linux") > 0) earned.push("linux-beginner");
  if (courseDone("server") > 0) earned.push("ubuntu-explorer");
  if (Object.keys(courses).some(id => progressPercent(id) === 100)) earned.push("graduate");
  return earned;
}
function badgeMarkup() {
  const earned = earnedBadges();
  return [["first","🌱","First steps"],["five","⚡","On a roll"],["web","🌐","Web explorer"],["app","📱","App adventurer"],["linux-beginner","🐧","Linux Beginner"],["ubuntu-explorer","🪐","Ubuntu Explorer"],["graduate","🏆","Course graduate"]]
    .map(([id,icon,label]) => `<span class="badge ${earned.includes(id) ? "earned" : ""}">${icon} ${label}${earned.includes(id) ? " · Earned" : ""}</span>`).join("");
}
function renderCourse(id) {
  activePage = "course"; activeCourse = id; const course = courses[id]; setHeader(course.name);
  renderSidebar();
  const isLinuxPath = id === "linux";
  const done = isLinuxPath ? linuxCategoryDone() : courseDone(id);
  const total = isLinuxPath ? linuxCategoryTotal() : course.lessons.length;
  const percent = total ? Math.round(done / total * 100) : 0;
  const duration = formatCourseDuration(course);
  const startIndex = nextCourseLesson(id);
  const learningOutcomes = course.lessons.slice(0, 3).map(lesson => `<li><span>✓</span><span>${escapeHtml(lesson.title)}</span></li>`).join("");
  const resourceCards = isLinuxPath ? `<section class="linux-resources">
    <button class="linux-resource-card" data-course="server"><span class="linux-resource-icon">▣</span><strong>Ubuntu Server</strong><small>10 beginner lessons about server essentials.</small><span class="resource-arrow">Explore course →</span></button>
    <button class="linux-resource-card" data-page="linux-commands"><span class="linux-resource-icon">$_</span><strong>Command guide</strong><small>Learn 15 useful Ubuntu terminal commands.</small><span class="resource-arrow">Browse commands →</span></button>
    <button class="linux-resource-card" data-page="linux-terminal"><span class="linux-resource-icon">▤</span><strong>Safe terminal lab</strong><small>Try commands in a simulated Linux file system.</small><span class="resource-arrow">Open simulator →</span></button>
    <button class="linux-resource-card" data-page="networking"><span class="linux-resource-icon">⌘</span><strong>Networking basics</strong><small>Understand IP addresses, DNS, routers, SSH, and more.</small><span class="resource-arrow">Learn networking →</span></button>
  </section><section class="linux-score-card"><div><strong>Your Linux quiz scores</strong><p>Scores save automatically as you answer lesson quizzes.</p></div><span>${quizScoreSummary()}</span></section><div class="section-heading linux-section-heading"><div><h2>Linux fundamentals</h2><p>Start here and build your confidence step by step.</p></div></div>` : id === "server" ? `<button class="back-link" data-course="linux">← Back to Linux &amp; Ubuntu</button>` : "";
  pageContent.innerHTML = `${id === "server" ? '<button class="back-link" data-course="linux">← Back to Linux &amp; Ubuntu</button>' : ""}
    <section class="course-detail-hero course-thumb-${id}">
      <div class="course-detail-copy"><div class="eyebrow">${escapeHtml(courseCatalogMeta[id].tag)} · ${escapeHtml(courseCatalogMeta[id].level)}</div><h1>${escapeHtml(course.name)}</h1><p>${escapeHtml(course.description)}</p>
        <div class="course-detail-meta"><span>▤ ${total} lessons</span><span>◷ ${duration}</span><span>☼ ${escapeHtml(courseCatalogMeta[id].level)}</span><span>✦ ${percent}% complete</span></div>
        <button class="button button-primary" data-open-lesson="${id}:${startIndex}">${done ? "Continue course" : "Start course"} <span>→</span></button>
      </div>
      <div class="course-detail-art" aria-hidden="true"><span class="course-detail-orbit"></span><strong>${course.icon}</strong><small>STUDY EASY</small></div>
    </section>
    <section class="course-detail-overview">
      <article class="course-outcomes-card"><div class="eyebrow">COURSE OVERVIEW</div><h2>What you’ll explore</h2><p>${escapeHtml(course.description)}</p><p>${escapeHtml(course.lessons.slice(0, 3).map(lesson => lesson.intro).join(" "))}</p><ul>${learningOutcomes}</ul></article>
      <aside class="course-progress-card"><div class="course-progress-heading"><strong>Your progress</strong><span>${percent}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><p>${done} of ${total} lessons completed</p><div class="course-progress-divider"></div><div class="course-progress-facts"><span>Difficulty<strong>${escapeHtml(courseCatalogMeta[id].level)}</strong></span><span>Estimated time<strong>${duration}</strong></span></div><button class="button button-primary" data-open-lesson="${id}:${startIndex}">${done ? "Continue learning" : "Start learning"} →</button></aside>
    </section>
    ${resourceCards}
    <div class="section-heading course-curriculum-heading"><div><div class="eyebrow">YOUR COURSE PLAN</div><h2>Course curriculum</h2><p>${total} lessons · learn at your own pace</p></div><span class="course-curriculum-count">${done}/${total} complete</span></div>
    <div class="lesson-list">${course.lessons.map((lesson,i) => `<article class="lesson-row" data-open-lesson="${id}:${i}" tabindex="0" role="button">
      <span class="lesson-number ${isComplete(id,i) ? "done" : ""}">${isComplete(id,i) ? "✓" : String(i+1).padStart(2,"0")}</span>
      <span class="lesson-row-copy"><strong>${escapeHtml(lesson.title)}</strong><small>${escapeHtml(lesson.intro.slice(0,85))}${lesson.intro.length>85?"…":""}</small></span>
      <span class="lesson-duration">${lesson.time}</span><span class="lesson-status">${isComplete(id,i) ? "✓" : "›"}</span></article>`).join("")}</div>`;
}
const courseCategories = [
  { id: "web", icon: "</>", name: "Web Development", description: "Build modern websites with front-end and web fundamentals.", courses: ["web"] },
  { id: "app", icon: "▣", name: "App Development", description: "Explore how mobile apps are planned and built.", courses: ["app"] },
  { id: "languages", icon: "{ }", name: "Programming Languages", description: "Practice JavaScript, TypeScript, and app-development concepts.", courses: ["web", "app"] },
  { id: "linux", icon: "⌘", name: "Linux & Ubuntu", description: "Learn Linux fundamentals and Ubuntu Server essentials.", courses: ["linux", "server"] },
  { id: "networking", icon: "⌁", name: "Networking", description: "Understand DNS, IP addresses, routers, and network basics.", page: "networking" },
  { id: "computer-science", icon: "◈", name: "Computer Science", description: "Explore programming, databases, systems, and practical foundations.", courses: ["web", "app", "linux", "server"] }
];
function renderCourseCatalogCards() {
  const grid = document.getElementById("course-catalog-grid");
  if (!grid) return;
  const query = document.getElementById("course-catalog-search")?.value.trim().toLowerCase() || "";
  let ids = Object.keys(courses).filter(id => {
    const course = courses[id];
    const meta = courseCatalogMeta[id];
    const matchesCategory = courseCatalogCategory === "all" || meta.categories.includes(courseCatalogCategory);
    const matchesFilter = courseCatalogFilter === "all" ||
      (courseCatalogFilter === "my-courses" && courseDone(id) > 0) ||
      (courseCatalogFilter === "popular" && meta.featured) ||
      (courseCatalogFilter === "recent" && meta.recentlyAdded) ||
      meta.level.toLowerCase().includes(courseCatalogFilter);
    const lessonSearch = course.lessons.some(lesson => `${lesson.title} ${lesson.intro}`.toLowerCase().includes(query));
    const matchesQuery = !query || `${course.name} ${course.description} ${meta.level}`.toLowerCase().includes(query) || lessonSearch;
    return matchesCategory && matchesFilter && matchesQuery;
  });
  if (courseCatalogFilter === "popular") ids = ids.sort((a, b) => Number(courseCatalogMeta[b].featured) - Number(courseCatalogMeta[a].featured));
  if (courseCatalogFilter === "recent") ids = ids.sort((a, b) => Number(Boolean(courseCatalogMeta[b].recentlyAdded)) - Number(Boolean(courseCatalogMeta[a].recentlyAdded)));
  const emptyDescription = ["intermediate", "advanced"].includes(courseCatalogFilter)
    ? "The currently published courses are beginner level. Check back as more course levels are added."
    : "Try a different search or choose another category.";
  grid.innerHTML = ids.length ? ids.map(id => {
    const course = courses[id];
    const done = courseDone(id);
    const total = course.lessons.length;
    const percent = Math.round(done / total * 100);
    const tag = courseCatalogMeta[id].featured ? "POPULAR PATH" : courseCatalogMeta[id].tag.toUpperCase();
    const progressLabel = done === total ? "COMPLETED" : "IN PROGRESS";
    return `<article class="catalog-course-card course-thumb-${id}" data-course="${id}" tabindex="0" role="button" aria-label="View ${escapeHtml(course.name)} course">
      <div class="catalog-course-art course-thumb-${id}"><span>${course.icon}</span><small>${escapeHtml(courseCatalogMeta[id].level)}</small><b>${escapeHtml(tag)}</b></div>
      <div class="catalog-course-content"><div class="catalog-course-kicker"><span class="difficulty-badge">${escapeHtml(courseCatalogMeta[id].level)}</span>${done ? `<span class="catalog-started">${progressLabel}</span>` : ""}</div>
        <h3>${escapeHtml(course.name)}</h3><p>${escapeHtml(course.description)}</p>
        <div class="catalog-course-meta"><span>▤ ${total} lessons</span><span>◷ ${formatCourseDuration(course)}</span></div>
        ${done ? `<div class="catalog-progress"><div class="catalog-progress-label"><span>${done} lessons complete</span><strong>${percent}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div></div>` : ""}
        <div class="catalog-course-action">${done === total ? "Review course" : done ? "Continue learning" : "Start learning"} <span>→</span></div>
      </div>
    </article>`;
  }).join("") : `<div class="catalog-empty"><span>⌕</span><strong>No courses match these filters</strong><p>${emptyDescription}</p><button class="button button-quiet" data-reset-course-filters>Clear filters</button></div>`;
  const count = document.getElementById("course-catalog-count");
  if (count) count.textContent = `${ids.length} course${ids.length === 1 ? "" : "s"}`;
  document.querySelectorAll("[data-catalog-filter]").forEach(button => button.classList.toggle("active", button.dataset.catalogFilter === courseCatalogFilter));
  document.querySelectorAll("[data-catalog-category]").forEach(button => button.classList.toggle("active", button.dataset.catalogCategory === courseCatalogCategory));
}
function renderCoursesPage() {
  activePage = "courses"; setHeader("Courses");
  courseCatalogFilter = "all";
  courseCatalogCategory = "all";
  pageContent.innerHTML = `<section class="catalog-hero"><div class="catalog-hero-copy"><div class="eyebrow">MAKE YOUR NEXT MOVE</div><h1>Explore Your Learning Journey</h1><p>Discover new skills, learn programming, and build your future.</p>
    <label class="catalog-search"><span>⌕</span><input id="course-catalog-search" type="search" placeholder="Search courses, skills, or lessons..." autocomplete="off"><kbd>⌕</kbd></label>
  </div><div class="catalog-hero-art" aria-hidden="true"><span class="catalog-art-orbit"></span><strong>&lt;/&gt;</strong><i>✦</i><small>LEARN · BUILD · GROW</small></div></section>
  <section class="catalog-categories-section"><div class="section-heading"><div><h2>Explore by category</h2><p>Choose an area to focus your learning.</p></div></div><div class="catalog-category-grid">${courseCategories.map(category => {
    const count = category.courses ? category.courses.length : networkTopics.length;
    const countLabel = category.page ? `${count} topics` : `${count} course${count === 1 ? "" : "s"}`;
    return `<article class="catalog-category-card"><span class="catalog-category-icon">${escapeHtml(category.icon)}</span><div><h3>${escapeHtml(category.name)}</h3><p>${escapeHtml(category.description)}</p><small>${countLabel}</small></div><button class="catalog-category-action" ${category.page ? `data-page="${category.page}"` : `data-catalog-category="${category.id}"`}>Explore <span>→</span></button></article>`;
  }).join("")}</div></section>
  <section class="catalog-listing" id="catalog-listing"><div class="catalog-listing-heading"><div><div class="eyebrow">THE COURSE CATALOGUE</div><h2>Find your next skill</h2><p>Filter by level, popularity, or your learning progress.</p></div><strong id="course-catalog-count"></strong></div>
    <div class="catalog-filters" role="group" aria-label="Filter courses">
      ${[["all","All courses"],["beginner","Beginner"],["intermediate","Intermediate"],["advanced","Advanced"],["popular","Most popular"],["recent","Recently added"],["my-courses","My courses"]].map(([value,label])=>`<button class="catalog-filter ${value === "all" ? "active" : ""}" data-catalog-filter="${value}">${label}</button>`).join("")}
    </div>
    <div class="catalog-course-grid" id="course-catalog-grid"></div>
  </section>`;
  renderCourseCatalogCards();
}
function renderCommands() {
  activePage = "linux-commands"; setHeader("Ubuntu command guide");
  pageContent.innerHTML = `<button class="back-link" data-course="linux">← Back to Linux &amp; Ubuntu</button><div class="eyebrow">UBUNTU TERMINAL BASICS</div><h1 class="page-title">Your Ubuntu command guide</h1><p class="page-intro">Learn what each command does, see an example output, and try it safely in the simulator.</p>
    <div class="safety-note"><strong>Safe practice:</strong> These examples run only in Study Easy's simulated file system. No real files, settings, or software are changed.</div>
    <section class="command-grid">${linuxCommands.map(item => `<article class="command-card"><div class="command-card-heading"><code>${escapeHtml(item.command)}</code><span>${escapeHtml(item.title)}</span></div>
      <p><strong>What it does:</strong> ${escapeHtml(item.title)}${item.command==="sudo"?" when an authorized task needs extra privileges.":""}</p>
      <p><strong>Syntax:</strong> <code>${escapeHtml(item.syntax)}</code></p>
      <p><strong>Example:</strong> <code>${escapeHtml(item.example)}</code></p>
      <div class="command-output"><span>EXPECTED SIMULATED OUTPUT</span><code>${escapeHtml(item.output)}</code></div>
      <p class="command-exercise"><strong>Practice:</strong> ${escapeHtml(item.exercise)}</p>
      <button class="button button-quiet" data-try-command="${encodeURIComponent(item.example)}">Try in terminal →</button></article>`).join("")}</section>`;
}
function renderNetworking() {
  activePage = "networking"; setHeader("Networking fundamentals");
  pageContent.innerHTML = `<button class="back-link" data-course="linux">← Back to Linux &amp; Ubuntu</button><div class="eyebrow">NETWORKING FUNDAMENTALS</div><h1 class="page-title">How networks connect</h1><p class="page-intro">Learn the parts of a network in plain language. No setup or real network access required.</p>
    <div class="network-grid">${networkTopics.map(([title,description],index) => `<article class="network-card"><span class="network-index">${String(index+1).padStart(2,"0")}</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>${index===8?'<div class="network-checklist"><strong>Try these safe checks:</strong><ol><li>Check whether your device is connected to Wi-Fi or Ethernet.</li><li>See whether other devices can reach the same service.</li><li>Check the service address and ask your network administrator.</li><li>Do not change managed settings without permission.</li></ol></div>':""}</article>`).join("")}</div>
    <section class="quiz-card network-quiz"><div class="quiz-kicker">Quick check · Networking</div><h3>Which service helps translate a domain name into an IP address?</h3><div class="quiz-options">${["DNS","DHCP","A router","A MAC address"].map((option,index)=>`<button class="quiz-option" data-network-answer="${index}">${String.fromCharCode(65+index)}. ${option}</button>`).join("")}</div><p class="quiz-feedback" id="network-quiz-feedback"></p><div id="network-quiz-result"></div></section>`;
}
function renderChallenges() {
  const completed = state.challenges || [];
  return `<section class="challenge-section"><div class="section-heading"><div><h2>Linux beginner challenges</h2><p>Try each task in the simulator. Hints are available, and solutions unlock after you make an attempt.</p></div></div>
    <div class="challenge-grid">${linuxChallenges.map((challenge,index)=>`<article class="challenge-card ${currentChallenge===index?"selected":""}"><button class="challenge-select" data-select-challenge="${index}"><span class="challenge-check">${completed.includes(challenge.id)?"✓":String(index+1).padStart(2,"0")}</span><strong>${escapeHtml(challenge.title)}</strong></button>
      ${currentChallenge===index?`<p>${escapeHtml(challenge.title)} in the simulated terminal above.</p><div class="challenge-actions"><button class="button button-quiet" data-show-hint>Show hint</button><button class="button button-primary" data-check-challenge>Check challenge</button>${(state.challengeAttempts?.[challenge.id]||0)>0?'<button class="text-button" data-show-solution>Show solution</button>':""}</div><p class="challenge-hint" id="challenge-hint" data-visible="false" hidden>${escapeHtml(challenge.hint)}</p><p class="challenge-feedback" id="challenge-feedback">${completed.includes(challenge.id)?"Challenge complete — nice work!":""}</p>`:""}</article>`).join("")}</div></section>`;
}
function renderTerminal(prefill = "") {
  activePage = "linux-terminal"; setHeader("Linux terminal");
  const prompt = `student@study-easy:${simulator.cwd.replace("/home/student","~")}$`;
  pageContent.innerHTML = `<div class="terminal-page-header"><div><div class="eyebrow">SAFE LINUX PRACTICE</div><h1 class="page-title">Interactive Linux terminal</h1><p class="page-intro">Practice commands in a simulated Ubuntu file system. Nothing runs on your computer or a server.</p></div><div class="terminal-header-actions"><button class="button button-quiet" data-page="linux-commands">Command guide</button><button class="button button-quiet" data-clear-terminal>Clear terminal</button></div></div>
    <section class="terminal-window" aria-label="Simulated Linux terminal"><div class="terminal-titlebar"><span class="terminal-lights"><i></i><i></i><i></i></span><strong>ubuntu — safe practice simulator</strong><span>SIMULATED</span></div>
      <div class="terminal-output" id="terminal-output" role="log" aria-live="polite">${terminalOutput.map(line=>`<div>${escapeHtml(line)}</div>`).join("")}<div class="terminal-prompt-line"><span>${escapeHtml(prompt)}</span><span class="terminal-cursor">▌</span></div></div>
      <form class="terminal-form" id="terminal-form"><label for="terminal-input">${escapeHtml(prompt)}</label><input id="terminal-input" type="text" autocomplete="off" spellcheck="false" aria-label="Enter a simulated Linux command" placeholder="Type a command, e.g. ls" value="${escapeHtml(prefill)}"><button class="button button-primary" type="submit">Run</button></form>
      <div class="terminal-footnote">Only the commands in the learning guide are simulated. No actual shell, network, or administrator access is available.</div>
    </section>
    ${renderChallenges()}`;
  const terminal = document.getElementById("terminal-output");
  terminal.scrollTop = terminal.scrollHeight;
}
function renderCommandResult(command) {
  const input = command.trim();
  if (!input) return "Please enter a command. Try `help` for the supported simulator commands.";
  if (/[;&|<>`$\\]/.test(input) || /[\r\n]/.test(input)) return "For safety, use one supported command at a time. Shell chaining and redirection are disabled.";
  const parts = input.match(/"[^"]*"|'[^']*'|\S+/g)?.map(part => part.replace(/^["']|["']$/g, "")) || [];
  let [name, ...args] = parts;
  if (name === "help") return `Supported simulated commands:\n${linuxCommands.map(item=>item.command).join(", ")}\nUse help for this list. Pipes, scripts, and real system access are disabled.`;
  if (name === "sudo") {
    const subcommand = args.join(" ");
    if (subcommand === "apt update") return "Package lists refreshed (simulated; nothing was downloaded).\nIn a real system, sudo requires authorization. This simulator grants no privileges.";
    if (subcommand === "apt upgrade") return "Upgrade preview complete (simulated; no packages were changed).\nIn a real system, review package changes before approving them.";
    return "This safe simulator only explains sudo. It never grants administrator access or runs privileged commands.";
  }
  if (name === "apt") {
    if (args.length === 1 && args[0] === "update") return "Package lists refreshed (simulated; nothing was downloaded). Use sudo only for authorized real system maintenance.";
    if (args.length === 1 && args[0] === "upgrade") return "Upgrade preview complete (simulated; no packages were changed).";
    return "Usage: apt update or apt upgrade (simulated only).";
  }
  if (name === "clear") { terminalOutput = []; return ""; }
  if (name === "pwd") {
    if (args.length) return "Usage: pwd";
    simulator.lastCommand = name; return simulator.cwd;
  }
  if (name === "whoami") {
    if (args.length) return "Usage: whoami";
    simulator.lastCommand = name; return "student";
  }
  if (name === "uname") {
    simulator.lastCommand = name;
    return args.length === 0 ? "Linux" : args.length === 1 && args[0] === "-a" ? "Linux study-easy 6.8.0 x86_64 GNU/Linux (simulated)" : "Usage: uname [-a]";
  }
  const normalizePath = value => {
    const base = value === "~" ? "/home/student" : value.startsWith("~/") ? `/home/student/${value.slice(2)}` : value.startsWith("/") ? value : `${simulator.cwd}/${value}`;
    const stack = [];
    for (const part of base.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") stack.pop(); else stack.push(part);
    }
    return `/${stack.join("/")}`;
  };
  if (name === "chmod" || name === "chown") {
    if (args.length !== 2) return `Usage: ${name} ${name === "chmod" ? "<mode>" : "<owner[:group]>"} <path>`;
    const target = normalizePath(args[1]);
    const node = simulator.nodes[target];
    if (!node) return `${name}: cannot access '${args[1]}': no such file or directory`;
    if (name === "chmod") {
      if (!/^(?:[0-7]{3,4}|[ugoa]+[+-][rwx]+)$/.test(args[0])) return "chmod: invalid simulated mode; use an octal mode such as 644 or 755, or a symbolic mode such as u+x";
      if (/^[0-7]{3,4}$/.test(args[0])) node.permissions = args[0].slice(-3);
      else {
        const mode = (node.permissions || (node.directory ? "755" : "644")).split("").map(Number);
        const who = args[0].match(/^[ugoa]+/)[0];
        const operation = args[0].includes("+") ? 1 : -1;
        const bits = args[0].slice(args[0].indexOf(operation === 1 ? "+" : "-") + 1);
        for (const [index, group] of ["u", "g", "o"].entries()) {
          if (!who.includes(group) && !who.includes("a")) continue;
          for (const [bitIndex, permission] of ["r", "w", "x"].entries()) {
            if (!bits.includes(permission)) continue;
            const bit = [4, 2, 1][bitIndex];
            mode[index] = operation === 1 ? mode[index] | bit : mode[index] & ~bit;
          }
        }
        node.permissions = mode.join("");
      }
    } else {
      if (!/^[A-Za-z_][A-Za-z0-9_-]*(?::[A-Za-z_][A-Za-z0-9_-]*)?$/.test(args[0])) return "chown: invalid simulated owner; use a name such as student or student:student";
      const [owner, group] = args[0].split(":");
      node.owner = owner;
      node.group = group || node.group || owner;
    }
    simulator.lastCommand = name;
    return `(${name === "chmod" ? `simulated permissions set to ${node.permissions}` : `simulated owner set to ${node.owner}${node.group ? `:${node.group}` : ""}`} on ${target}; nothing on your computer changed)`;
  }
  if (name === "ln") {
    let symbolic = false;
    if (args[0] === "-s") { symbolic = true; args = args.slice(1); }
    if (args.length !== 2) return "Usage: ln [-s] <existing-file> <new-link>";
    const source = normalizePath(args[0]);
    const target = normalizePath(args[1]);
    const sourceNode = simulator.nodes[source];
    const parent = target.slice(0, target.lastIndexOf("/")) || "/";
    if (!sourceNode || sourceNode.directory) return `ln: '${args[0]}' is not a simulated file`;
    if (!simulator.nodes[parent]?.directory) return "ln: destination folder does not exist";
    if (simulator.nodes[target]) return `ln: failed to create link '${args[1]}': already exists`;
    simulator.nodes[target] = symbolic
      ? { directory: false, content: "", symbolicLink: source, owner: "student", group: "student", permissions: "777" }
      : { ...sourceNode };
    simulator.lastCommand = name;
    return `(${symbolic ? "symbolic " : "hard "}link created: ${target} → ${source}; simulated only)`;
  }
  if (name === "cd") {
    if (args.length > 1) return "Usage: cd [folder]";
    const destination = normalizePath(args[0] || "/home/student");
    if (!simulator.nodes[destination]?.directory) return `cd: no such directory: ${args[0] || destination}`;
    simulator.cwd = destination; simulator.lastCommand = name; return `(directory changed to ${simulator.cwd})`;
  }
  if (name === "ls") {
    const longFormat = args.includes("-l");
    const paths = args.filter(argument => argument !== "-l" && argument !== "-a" && argument !== "-la" && argument !== "-al");
    if (args.some(argument => argument.startsWith("-") && !["-l", "-a", "-la", "-al"].includes(argument)) || paths.length > 1) return "Usage: ls [-l] [-a] [folder]";
    const target = normalizePath(paths[0] || ".");
    if (!simulator.nodes[target]?.directory) return `ls: cannot access '${args[0]}': no such folder`;
    const prefix = target === "/" ? "/" : `${target}/`;
    const children = Object.keys(simulator.nodes).filter(path => path.startsWith(prefix) && path !== target && !path.slice(prefix.length).includes("/")).sort();
    simulator.lastCommand = name;
    if (!children.length) return "(empty folder)";
    if (!longFormat) return children.map(path => `${path.split("/").pop()}${simulator.nodes[path].directory ? "/" : simulator.nodes[path].symbolicLink ? "@" : ""}`).join("  ");
    return children.map(path => {
      const node = simulator.nodes[path];
      const mode = node.permissions || (node.directory ? "755" : "644");
      const permissions = [...mode].map((digit, index) => {
        const bits = Number(digit);
        return `${bits & 4 ? "r" : "-"}${bits & 2 ? "w" : "-"}${bits & 1 ? "x" : "-"}`;
      }).join("");
      const kind = node.symbolicLink ? "l" : node.directory ? "d" : "-";
      return `${kind}${permissions} ${node.owner || "student"} ${node.group || "student"} ${path.split("/").pop()}${node.symbolicLink ? ` -> ${node.symbolicLink}` : ""}`;
    }).join("\n");
  }
  if (name === "mkdir" || name === "touch") {
    if (args.length !== 1 || args[0].startsWith("-")) return `Usage: ${name} <${name === "mkdir" ? "folder" : "file"}>`;
    const target = normalizePath(args[0]);
    const parent = target.slice(0, target.lastIndexOf("/")) || "/";
    if (!simulator.nodes[parent]?.directory) return `${name}: parent folder does not exist`;
    if (simulator.nodes[target]) return `${name}: '${args[0]}' already exists`;
    simulator.nodes[target] = name === "mkdir" ? { directory: true } : { directory: false, content: "" };
    simulator.lastCommand = name; return name === "mkdir" ? `(folder created: ${target})` : `(file created: ${target})`;
  }
  if (name === "cat") {
    if (args.length !== 1) return "Usage: cat <file>";
    let target = normalizePath(args[0]); let node = simulator.nodes[target];
    if (node?.symbolicLink) { target = node.symbolicLink; node = simulator.nodes[target]; }
    if (!node || node.directory) return `cat: ${args[0]}: no such file`;
    simulator.lastCommand = name; return node.content || "(file is empty)";
  }
  if (name === "cp" || name === "mv") {
    if (args.length !== 2) return `Usage: ${name} <source> <destination>`;
    const source = normalizePath(args[0]); const destination = normalizePath(args[1]); const node = simulator.nodes[source];
    if (!node || node.directory) return `${name}: source must be an existing simulated file`;
    const destinationParent = destination.slice(0, destination.lastIndexOf("/")) || "/";
    if (!simulator.nodes[destinationParent]?.directory) return `${name}: destination folder does not exist`;
    if (simulator.nodes[destination]?.directory) return `${name}: destination is a folder`;
    if (name === "cp" && simulator.nodes[destination]) return `${name}: destination already exists`;
    simulator.nodes[destination] = { ...node };
    if (name === "mv") delete simulator.nodes[source];
    simulator.lastCommand = name; return name === "cp" ? `(copy created: ${destination})` : `(item moved or renamed to: ${destination})`;
  }
  if (name === "rm") {
    if (args.length !== 1 || args[0].startsWith("-")) return "Usage: rm <file> (folders and options are not supported)";
    const target = normalizePath(args[0]); const node = simulator.nodes[target];
    if (!node || node.directory) return `rm: cannot remove '${args[0]}': simulated file not found`;
    delete simulator.nodes[target]; simulator.lastCommand = name; return `(simulated file removed: ${target})`;
  }
  return `Command not supported by this safe simulator: ${name}. Type help to see the available commands.`;
}
function runTerminalCommand(command) {
  const result = renderCommandResult(command);
  if (command.trim().toLowerCase() !== "clear") terminalOutput.push(`student@study-easy:${simulator.cwd.replace("/home/student","~")}$ ${command}`, ...result.split("\n"));
  if (terminalOutput.length > 80) terminalOutput = terminalOutput.slice(-80);
  const challenge = linuxChallenges[currentChallenge];
  if (command.trim()) {
    if (terminalHistory[terminalHistory.length - 1] !== command.trim()) terminalHistory.push(command.trim());
    terminalHistoryIndex = terminalHistory.length;
    state.challengeAttempts = state.challengeAttempts || {};
    state.challengeAttempts[challenge.id] = (state.challengeAttempts[challenge.id] || 0) + 1;
    saveState();
  }
  renderTerminal();
  document.getElementById("terminal-input")?.focus();
}
function checkCurrentChallenge() {
  const challenge = linuxChallenges[currentChallenge];
  state.challengeAttempts = state.challengeAttempts || {};
  const feedback = document.getElementById("challenge-feedback");
  if (challenge.check(simulator)) {
    if (!state.challenges.includes(challenge.id)) state.challenges.push(challenge.id);
    feedback.textContent = "Challenge complete — great work!";
    feedback.classList.add("success");
    saveState();
    renderTerminal();
  } else {
    state.challengeAttempts[challenge.id] = (state.challengeAttempts[challenge.id] || 0) + 1;
    feedback.textContent = "Not quite yet. Try a command in the terminal, then check again. A solution is available after you try.";
    saveState();
    renderTerminal();
  }
}
function showChallengeSolution() {
  const challenge = linuxChallenges[currentChallenge];
  terminalOutput.push(`Solution: ${challenge.solution}`);
  renderTerminal();
}
function answerNetworkingQuiz(answer) {
  const correct = answer === 0;
  document.querySelectorAll("[data-network-answer]").forEach((button,index) => {
    button.disabled = true;
    if (index === 0) button.classList.add("correct");
    else if (index === answer) button.classList.add("incorrect");
  });
  document.getElementById("network-quiz-feedback").textContent = correct ? "Correct! DNS helps find the address for a domain name." : "Not quite. DNS is the service that helps look up domain names.";
  document.getElementById("network-quiz-feedback").style.color = correct ? "var(--green)" : "#ff9aab";
  state.quizScores["networking-0"] = { score: correct ? 1 : 0, attempts: (state.quizScores["networking-0"]?.attempts || 0) + 1 };
  saveState();
  document.getElementById("network-quiz-result").innerHTML = `<div class="quiz-result">Your score: <strong>${correct ? 1 : 0} / 1</strong> <button class="button button-quiet" data-retry-network-quiz>Try again</button></div>`;
}
function renderLesson(id, index) {
  activePage = "lesson"; activeCourse = id; activeLesson = index; quizSelection = null;
  const course = courses[id]; const lesson = course.lessons[index];
  state.last = { course: id, lesson: index, activeAt: new Date().toISOString() }; saveState(); renderSidebar(); setHeader(lesson.title);
  const steps = lesson.steps.map((step,i) => `<li><span class="aside-step">${i+1}</span>${escapeHtml(step)}</li>`).join("");
  const completedLessons = id === "linux" ? linuxCategoryDone() : courseDone(id);
  const totalLessons = id === "linux" ? linuxCategoryTotal() : course.lessons.length;
  pageContent.innerHTML = `<div class="lesson-layout"><article class="lesson-main">
    <button class="back-link" data-course="${id}">← Back to ${course.name}</button>
    <div class="eyebrow">LESSON ${String(index+1).padStart(2,"0")} <span style="color:var(--subtle)">/ ${course.name.toUpperCase()}</span></div>
    <h1 class="lesson-title">${escapeHtml(lesson.title)}</h1><p class="lesson-lede">${escapeHtml(lesson.intro)}</p>
    <div class="lesson-meta"><span>◷ ${lesson.time}</span><span>☼ Beginner friendly</span><span>✦ Includes a quiz</span></div>
    <section class="lesson-section"><h3>The simple explanation</h3><p>${escapeHtml(lesson.explain)}</p></section>
    <section class="lesson-section"><h3>See an example</h3><p>Here is a small example to help the idea click. You can copy it or try it in Coding practice.</p>
      <div class="code-example"><div class="code-topline"><span>${escapeHtml(lesson.example[0].toUpperCase())} EXAMPLE</span><button class="copy-button" data-copy="${encodeURIComponent(lesson.example[1])}">Copy code</button></div><pre><code>${escapeHtml(lesson.example[1])}</code></pre></div></section>
    <section class="lesson-section"><h3>Try it step by step</h3><ol>${lesson.steps.map(step=>`<li>${escapeHtml(step)}</li>`).join("")}</ol></section>
    <section class="lesson-section exercise-callout"><h3>✦ Your mini exercise</h3><p>${escapeHtml(lesson.exercise)}</p><button class="button button-quiet" data-page="playground">Open coding practice <span>→</span></button></section>
    ${renderQuiz(lesson)}
    <div class="lesson-nav"><button class="button" data-lesson-nav="${index-1}" ${index===0?"disabled":""}>← Previous</button><button class="button button-primary" data-lesson-nav="${index+1}" ${index===course.lessons.length-1?"disabled":""}>Next lesson →</button></div>
    </article>
    <aside class="lesson-aside"><h3>In this lesson</h3><ol>${steps}</ol><p class="aside-progress">${completedLessons} of ${totalLessons} lessons complete</p><div class="progress-track"><div class="progress-fill" style="width:${progressPercent(id)}%"></div></div><button class="button ${isComplete(id,index)?"button-quiet":"button-primary"}" data-mark-complete>${isComplete(id,index)?"✓ Lesson completed":"Mark as complete"}</button></aside>
    </div>`;
}
function renderQuiz(lesson) {
  return `<section class="quiz-card"><div class="quiz-kicker">Quick check · 1 question</div><h3>${escapeHtml(lesson.question)}</h3><div class="quiz-options">${lesson.options.map((option,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)}. ${escapeHtml(option)}</button>`).join("")}</div><p class="quiz-feedback" id="quiz-feedback"></p><div id="quiz-result"></div></section>`;
}
function quizScoreSummary() {
  const scores = Object.entries(state.quizScores || {}).filter(([key]) => key.startsWith("linux-") || key.startsWith("server-") || key.startsWith("networking-"));
  if (!scores.length) return "No quizzes taken yet";
  const earned = scores.reduce((sum, [, result]) => sum + result.score, 0);
  return `${earned} correct across ${scores.length} quiz${scores.length === 1 ? "" : "zes"}`;
}
function codingChallenges() {
  return [
    {
      id: "welcome-page",
      title: "Build a welcome page",
      category: "HTML",
      level: "Beginner",
      defaultTab: "html",
      instruction: "Can you make a simple introduction webpage? Write it yourself in index.html.",
      steps: [
        "Add one main heading that says “My first website”.",
        "Write a paragraph introducing yourself or what you want to learn.",
        "Add a link with a clear label and a working web address."
      ],
      hint: "Use a main heading, paragraph, and link. Choose your own words and link destination.",
      starter: {
        html: "",
        css: "",
        js: ""
      },
      legacyStarter: {
        html: `<main>\n  <h1>Welcome to my page</h1>\n  <p>Share a short introduction.</p>\n  <a href="https://example.com">Learn more</a>\n</main>`,
        css: `body {\n  margin: 0;\n  padding: 32px;\n  font-family: Arial, sans-serif;\n}\n\nmain {\n  max-width: 560px;\n}\n\nh1 {\n  color: #2563eb;\n}`,
        js: `// This HTML challenge does not need JavaScript.`
      },
      test: `Boolean(document.querySelector("h1") && document.querySelector("p") && document.querySelector("a"))`
    },
    {
      id: "profile-card",
      title: "Style a profile card",
      category: "CSS",
      level: "Beginner",
      defaultTab: "css",
      instruction: "Can you build and style a profile card? Write the page in index.html, then design it in CSS.",
      steps: [
        "In index.html, add a card with your name and a short description.",
        "Add a button or link to the card.",
        "In CSS, give the card spacing, a border, and rounded corners."
      ],
      hint: "Create the card content in the HTML tab first. Add its visual design in the CSS tab.",
      starter: {
        html: "",
        css: "",
        js: ""
      },
      legacyStarter: {
        html: `<article class="profile-card">\n  <h2>Alex Morgan</h2>\n  <p>Frontend learner and curious builder.</p>\n  <button>View profile</button>\n</article>`,
        css: `.profile-card {\n  max-width: 320px;\n  font-family: Arial, sans-serif;\n}\n\n.profile-card button {\n  padding: 10px 14px;\n  cursor: pointer;\n}`,
        js: `// This CSS challenge does not need JavaScript.`
      },
      test: `(() => { const card = document.querySelector(".profile-card"); if (!card) return false; const style = getComputedStyle(card); return parseFloat(style.padding) > 0 && style.borderRadius !== "0px"; })()`
    },
    {
      id: "counter",
      title: "Build a click counter",
      category: "JavaScript",
      level: "Intermediate",
      defaultTab: "js",
      instruction: "Can you make a working click counter? Create its page in index.html and add the behavior in JavaScript.",
      steps: [
        "In index.html, show a count starting at zero.",
        "Add a button labeled “Add one”.",
        "In JavaScript, make each button click increase the count shown on the page."
      ],
      hint: "Create the count and button in the HTML tab. In JavaScript, respond to clicks and update the displayed count.",
      starter: {
        html: "",
        css: "",
        js: ""
      },
      legacyStarter: {
        html: `<h1>Clicks: <span id="count">0</span></h1>\n<button id="counter-button">Add one</button>`,
        css: `body {\n  padding: 32px;\n  font-family: Arial, sans-serif;\n}\n\nbutton {\n  padding: 10px 16px;\n  cursor: pointer;\n}`,
        js: `let count = 0;\nconst countText = document.querySelector('#count');\nconst button = document.querySelector('#counter-button');\n\nbutton.addEventListener('click', () => {\n  // Increase count and update countText.\n});`
      },
      test: `(() => { const button = document.querySelector("#counter-button"); const count = document.querySelector("#count"); if (!button || !count) return false; button.click(); return count.textContent.trim() !== "0"; })()`
    }
  ];
}
function loadCodingChallenge(index) {
  const challenge = codingChallenges()[index];
  if (!challenge) return;
  activeCodingChallenge = index;
  editorTab = challenge.defaultTab;
  ["html", "css", "js"].forEach(tab => {
    const saved = localStorage.getItem(`studyEasyChallenge:${challenge.id}:${tab}`);
    if (saved === null) localStorage.setItem(`studyEasyChallenge:${challenge.id}:${tab}`, challenge.starter[tab]);
    else readChallengeCode(challenge, tab);
  });
  renderPlayground();
}
function readChallengeCode(challenge, tab) {
  const key = `studyEasyChallenge:${challenge.id}:${tab}`;
  const saved = localStorage.getItem(key);
  if (saved === null || saved === challenge.legacyStarter[tab]) {
    if (saved !== null) localStorage.setItem(key, challenge.starter[tab]);
    return challenge.starter[tab];
  }
  return saved;
}
function renderPlayground() {
  if (activePage !== "playground") {
    const completed = state.completedCodingChallenges || [];
    const nextChallenge = codingChallenges().findIndex(challenge => !completed.includes(challenge.id));
    activeCodingChallenge = nextChallenge < 0 ? codingChallenges().length - 1 : nextChallenge;
    editorTab = codingChallenges()[activeCodingChallenge].defaultTab;
  }
  activePage = "playground";
  setHeader("Coding practice");
  const challenges = codingChallenges();
  const challenge = challenges[activeCodingChallenge];
  const completed = state.completedCodingChallenges || [];
  const progress = Math.round(completed.length / challenges.length * 100);
  pageContent.innerHTML = `
    <div class="coding-header"><div><div class="eyebrow">INTERACTIVE CURRICULUM · ${challenge.category.toUpperCase()}</div><h1 class="page-title">${escapeHtml(challenge.title)}</h1><p class="page-intro">${escapeHtml(challenge.instruction)}</p></div><div class="coding-actions"><button class="button" data-reset-editor>Clear code</button><button class="button button-primary" data-run>Run code</button><button class="button button-success" data-check-code>Check your code</button><button class="button" data-next-coding-challenge ${completed.includes(challenge.id) && activeCodingChallenge < challenges.length - 1 ? "" : "hidden"}>Next challenge →</button></div></div>
    <div class="coding-progress"><span>${completed.length} of ${challenges.length} challenges completed</span><strong>${progress}%</strong><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div></div>
    <div class="coding-workspace">
      <aside class="challenge-instructions"><div class="challenge-list-heading"><strong>Course steps</strong><span>${activeCodingChallenge + 1}/${challenges.length}</span></div><div class="challenge-list">${challenges.map((item,index) => `<button class="challenge-list-item ${index === activeCodingChallenge ? "active" : ""} ${completed.includes(item.id) ? "completed" : ""}" data-coding-challenge="${index}"><span>${completed.includes(item.id) ? "✓" : String(index + 1).padStart(2,"0")}</span><div><strong>${escapeHtml(item.title)}</strong><small>${item.category} · ${item.level}</small></div></button>`).join("")}</div><div class="challenge-hint"><strong>Your task</strong><p>${escapeHtml(challenge.instruction)}</p><ol>${challenge.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol><p><strong>Hint:</strong> ${escapeHtml(challenge.hint)}</p></div></aside>
      <section class="coding-editor-panel"><div class="panel-heading"><div class="editor-tabs">${["html","css","js"].map(tab => `<button class="editor-tab ${editorTab === tab ? "active" : ""}" data-editor-tab="${tab}">${tab.toUpperCase()}${tab === "js" ? " · JS" : ""}</button>`).join("")}</div><span id="editor-filename">${editorTab === "js" ? "script.js" : `index.${editorTab}`}</span></div><div class="editor-wrap"><textarea id="code-editor" aria-label="Code editor" placeholder="Write your ${editorTab.toUpperCase()} code here..." spellcheck="false"></textarea></div></section>
      <section class="preview-panel coding-preview"><div class="panel-heading"><span>Preview</span><span id="execution-status" style="color:var(--green)">● Ready</span></div><iframe title="Coding challenge preview" class="preview-frame" id="preview-frame" sandbox="allow-scripts"></iframe><div id="challenge-result" class="challenge-result" aria-live="polite">Run your code, then check the result.</div></section>
    </div>`;
  document.getElementById("code-editor").value = readChallengeCode(challenge, editorTab);
  runCode();
}
function runCode() {
  const challenge = codingChallenges()[activeCodingChallenge];
  const html = readChallengeCode(challenge, "html");
  const css = readChallengeCode(challenge, "css");
  const js = readChallengeCode(challenge, "js");
  const frame = document.getElementById("preview-frame");
  if (!frame) return;
  const checker = `window.addEventListener("message", event => { const data = event.data; if (!data || data.type !== "study-easy-check") return; let passed = false; try { passed = Boolean(eval(${JSON.stringify(challenge.test)})); } catch (error) { console.error("Challenge check failed:", error); } parent.postMessage({ type: "study-easy-challenge-result", challengeId: ${JSON.stringify(challenge.id)}, requestId: data.requestId, passed }, "*"); });`;
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>${css.replace(/<\/style/gi,"<\\/style")}</style></head><body>${extractBody(html)}<script>${js.replace(/<\/script/gi,"<\\/script")}<\/script><script>${checker.replace(/<\/script/gi,"<\\/script")}<\/script></body></html>`;
}
function extractBody(html) {
  const match = html.match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i);
  return match ? match[1] : html.replace(/<!doctype[^>]*>/i,"").replace(/<\/?(?:html|head|title)[^>]*>/gi,"").replace(/<title\b[^>]*>[\s\S]*?<\/title\s*>/gi,"");
}
function switchEditorTab(tab) {
  const editor = document.getElementById("code-editor");
  if (!editor) return;
  const challenge = codingChallenges()[activeCodingChallenge];
  localStorage.setItem(`studyEasyChallenge:${challenge.id}:${editorTab}`, editor.value);
  editorTab = tab;
  document.querySelectorAll(".editor-tab").forEach(button=>button.classList.toggle("active",button.dataset.editorTab===tab));
  document.getElementById("editor-filename").textContent = tab === "js" ? "script.js" : `index.${tab}`;
  editor.value = readChallengeCode(challenge, tab);
}
function checkCodingChallenge() {
  const challenge = codingChallenges()[activeCodingChallenge];
  const frame = document.getElementById("preview-frame");
  const result = document.getElementById("challenge-result");
  if (!frame || !result) return;
  const requestId = ++codingCheckRequest;
  result.className = "challenge-result";
  result.innerHTML = "<strong>Checking your work…</strong><p>Running the challenge tests against your preview.</p>";
  const status = document.getElementById("execution-status");
  if (status) { status.textContent = "● Checking"; status.style.color = "var(--blue)"; }
  frame.onload = () => frame.contentWindow.postMessage({ type: "study-easy-check", requestId }, "*");
  runCode();
}
function handleCodingChallengeResult(event) {
  const frame = document.getElementById("preview-frame");
  const challenge = codingChallenges()[activeCodingChallenge];
  const data = event.data;
  if (!frame || event.source !== frame.contentWindow || !data ||
      data.type !== "study-easy-challenge-result" ||
      data.requestId !== codingCheckRequest ||
      data.challengeId !== challenge.id) return;
  const passed = data.passed === true;
  const result = document.getElementById("challenge-result");
  const status = document.getElementById("execution-status");
  if (!result || !status) return;
  result.className = `challenge-result ${passed ? "passed" : "failed"}`;
  result.innerHTML = passed
    ? "<strong>Challenge passed!</strong><p>Great work. Continue to the next step.</p>"
    : "<strong>Not quite yet.</strong><p>Review the instructions, make a change, and run the code again.</p>";
  status.textContent = passed ? "● Passed" : "● Needs work";
  status.style.color = passed ? "var(--green)" : "#ef4444";
  if (passed && !state.completedCodingChallenges.includes(challenge.id)) {
    state.completedCodingChallenges.push(challenge.id);
    saveState();
    const item = document.querySelector(`[data-coding-challenge="${activeCodingChallenge}"]`);
    if (item) {
      item.classList.add("completed");
      item.querySelector("span").textContent = "✓";
    }
    const next = document.querySelector("[data-next-coding-challenge]");
    if (next && activeCodingChallenge < codingChallenges().length - 1) next.hidden = false;
    const progress = document.querySelector(".coding-progress");
    const completedCount = state.completedCodingChallenges.length;
    const percent = Math.round(completedCount / codingChallenges().length * 100);
    if (progress) {
      progress.querySelector("span").textContent = `${completedCount} of ${codingChallenges().length} challenges completed`;
      progress.querySelector("strong").textContent = `${percent}%`;
      progress.querySelector(".progress-fill").style.width = `${percent}%`;
    }
  } else if (passed) {
    const next = document.querySelector("[data-next-coding-challenge]");
    if (next && activeCodingChallenge < codingChallenges().length - 1) next.hidden = false;
  }
}
window.addEventListener("message", handleCodingChallengeResult);
function openLesson(id,index) { renderLesson(id,Math.max(0,Math.min(index,courses[id].lessons.length-1))); window.scrollTo({top:0,behavior:"smooth"}); closeMenu(); }
function closeMenu() { sidebar.classList.remove("open"); backdrop.classList.remove("show"); }
function completeCurrentLesson() {
  const key=lessonKey(activeCourse,activeLesson);
  if(!state.completed.includes(key)) state.completed.push(key);
  saveState(); renderLesson(activeCourse,activeLesson); renderSidebar();
}
function answerQuiz(answer) {
  const lesson=courses[activeCourse].lessons[activeLesson];
  const correct=answer===lesson.answer; quizSelection=answer;
  document.querySelectorAll(".quiz-option").forEach((button,index)=>{
    button.disabled=true;
    if(index===lesson.answer) button.classList.add("correct");
    else if(index===answer) button.classList.add("incorrect");
  });
  const feedback=document.getElementById("quiz-feedback");
  feedback.textContent=correct
    ? `That’s right! ${lesson.explain}`
    : `Not quite — the correct answer is highlighted. ${lesson.explain}`;
  feedback.style.color=correct?"var(--green)":"#ff9aab";
  const scoreKey=lessonKey(activeCourse,activeLesson);
  const previous=state.quizScores[scoreKey];
  state.quizScores[scoreKey]={score:correct?1:0,attempts:(previous?.attempts||0)+1};
  saveState();
  document.getElementById("quiz-result").innerHTML=`<div class="quiz-result">Your score: <strong>${correct?1:0} / 1</strong><div class="quiz-actions"><button class="button button-quiet" data-retry-quiz>Try again</button>${correct&&!isComplete(activeCourse,activeLesson)?'<button class="button button-primary" data-mark-complete>Complete lesson</button>':""}</div></div>`;
}
function retryQuiz() {
  const card=document.querySelector(".quiz-card");
  const lesson=courses[activeCourse].lessons[activeLesson];
  card.outerHTML=renderQuiz(lesson);
}
function runSearch(query) {
  const term=query.trim().toLowerCase();
  if(!term) { if(activePage==="search") renderHome(); return; }
  activePage="search"; setHeader("Search results");
  const results=[];
  Object.entries(courses).forEach(([id,course])=>course.lessons.forEach((lesson,index)=>{
    if(`${lesson.title} ${lesson.intro} ${lesson.explain}`.toLowerCase().includes(term)) results.push({id,index,lesson,course});
  }));
  pageContent.innerHTML=`<div class="eyebrow">FIND YOUR NEXT LESSON</div><h1 class="page-title">Search results</h1><p class="page-intro">${results.length} lesson${results.length===1?"":"s"} found for “${escapeHtml(query.trim())}”</p><div class="lesson-list" style="margin-top:20px">${results.length?results.map(({id,index,lesson,course})=>`<article class="lesson-row" data-open-lesson="${id}:${index}" tabindex="0" role="button"><span class="lesson-number ${isComplete(id,index)?"done":""}">${isComplete(id,index)?"✓":String(index+1).padStart(2,"0")}</span><span class="lesson-row-copy"><strong>${escapeHtml(lesson.title)}</strong><small>${course.name} · ${escapeHtml(lesson.intro.slice(0,105))}…</small></span><span class="lesson-status">›</span></article>`).join(""):'<div class="empty-state">No lessons found. Try a topic like “HTML”, “app”, or “JavaScript”.</div>'}</div>`;
}

document.addEventListener("click", async event => {
  const target=event.target.closest("button,[data-course],[data-open-lesson],[data-page],.course-card");
  if(!target) return;
  if(target.tagName==="A") event.preventDefault();
  if(target.dataset.oauthProvider) { await startOAuthSignIn(target.dataset.oauthProvider);return; }
  if(target.dataset.quickAnswer!==undefined) { answerQuickChallenge(Number(target.dataset.quickAnswer));return; }
  if(target.hasAttribute("data-quick-next")) { advanceQuickChallenge();return; }
  if(target.hasAttribute("data-quick-replay")) { replayQuickChallenge();return; }
  if(target.dataset.catalogFilter) { courseCatalogFilter=target.dataset.catalogFilter;renderCourseCatalogCards();return; }
  if(target.dataset.catalogCategory) { courseCatalogCategory=target.dataset.catalogCategory;renderCourseCatalogCards();document.getElementById("catalog-listing")?.scrollIntoView({behavior:"smooth",block:"start"});return; }
  if(target.hasAttribute("data-reset-course-filters")) {
    courseCatalogFilter="all";courseCatalogCategory="all";
    const search=document.getElementById("course-catalog-search");if(search)search.value="";
    renderCourseCatalogCards();return;
  }
  if(target.dataset.dashboardScroll) {
    const destination=document.getElementById(target.dataset.dashboardScroll)||document.querySelector(".academy-setup-note");
    destination?.scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  if(target.id==="menu-toggle") { sidebar.classList.toggle("open");backdrop.classList.toggle("show");return; }
  if(target.id==="theme-toggle") { state.theme=state.theme==="dark"?"light":"dark";applyTheme();saveState();return; }
  if(target.dataset.course) { renderCourse(target.dataset.course);closeMenu();return; }
  if(target.dataset.page) {
    if(target.dataset.page==="playground") renderPlayground();
    else if(target.dataset.page==="ai-tutor") renderAITutorPage();
    else if(target.dataset.page==="linux-terminal") renderTerminal();
    else if(target.dataset.page==="linux-commands") renderCommands();
    else if(target.dataset.page==="networking") renderNetworking();
    else if(target.dataset.page==="login") renderLogin();
    else if(target.dataset.page==="register") renderRegister();
    else if(target.dataset.page==="forgot-password") renderForgotPassword();
    else if(target.dataset.page==="courses") renderCoursesPage();
    else if(target.dataset.page==="learning-paths") renderLearningPaths();
    else if(target.dataset.page==="projects") renderProjects();
    else if(target.dataset.page==="community") renderCommunity();
    else if(target.dataset.page==="leaderboard") renderLeaderboard();
    else if(target.dataset.page==="community-moderation") renderModerationQueue();
    else if(target.dataset.page==="dashboard") renderPersonalDashboard();
    else if(target.dataset.page==="profile") renderProfile();
    else renderHome();
    closeMenu();return;
  }
  if(target.dataset.authAction==="logout") { await logOut();closeMenu();return; }
  if(target.hasAttribute("data-toggle-password")) {
    const input=target.closest(".password-field")?.querySelector("input");
    if(input) { input.type=input.type==="password"?"text":"password";target.textContent=input.type==="password"?"Show":"Hide"; }
    return;
  }
  if(target.hasAttribute("data-edit-profile")) { renderProfile(!document.getElementById("profile-form"));return; }
  if(target.hasAttribute("data-continue")) { const id=state.last.course in courses?state.last.course:"web";openLesson(id,state.last.lesson||0);return; }
  if(target.dataset.pathLesson) { renderPathLesson(target.dataset.pathId,Number(target.dataset.pathLevel),Number(target.dataset.pathIndex));return; }
  if(target.dataset.pathNav) { navigatePathLesson(Number(target.dataset.pathNav));return; }
  if(target.dataset.pathAnswer!==undefined) { submitPathQuiz(Number(target.dataset.pathAnswer));return; }
  if(target.dataset.openProject) { renderProjects(target.dataset.openProject);return; }
  if(target.hasAttribute("data-project-library")) { renderProjects();return; }
  if(target.dataset.leaderboardPeriod) { leaderboardPeriod=target.dataset.leaderboardPeriod;renderLeaderboard();return; }
  if(target.dataset.markNotification) { markAcademyNotification(target.dataset.markNotification);return; }
  if(target.dataset.likePost) { toggleCommunityLike(target.dataset.likePost);return; }
  if(target.dataset.reportPost) { reportCommunityPost(target.dataset.reportPost);return; }
  if(target.dataset.moderatePost) { moderateCommunityPost(target.dataset.moderatePost,target.dataset.moderationStatus);return; }
  if(target.dataset.closeReport) { closeCommunityReport(target.dataset.closeReport,target.dataset.reportStatus);return; }
  if(target.hasAttribute("data-show-all")) { renderCoursesPage();return; }
  if(target.dataset.codingChallenge!==undefined) { loadCodingChallenge(Number(target.dataset.codingChallenge));return; }
  if(target.hasAttribute("data-next-coding-challenge")) {
    if (activeCodingChallenge < codingChallenges().length - 1) loadCodingChallenge(activeCodingChallenge + 1);
    return;
  }
  if(target.dataset.openLesson) { const [id,index]=target.dataset.openLesson.split(":");openLesson(id,Number(index));return; }
  if(target.hasAttribute("data-mark-complete")) { completeCurrentLesson();return; }
  if(target.dataset.lessonNav!==undefined) { const index=Number(target.dataset.lessonNav);if(index>=0&&index<courses[activeCourse].lessons.length)openLesson(activeCourse,index);return; }
  if(target.dataset.answer!==undefined) { answerQuiz(Number(target.dataset.answer));return; }
  if(target.hasAttribute("data-retry-quiz")) { retryQuiz();return; }
  if(target.hasAttribute("data-network-answer")) { answerNetworkingQuiz(Number(target.dataset.networkAnswer));return; }
  if(target.hasAttribute("data-retry-network-quiz")) { renderNetworking();return; }
  if(target.hasAttribute("data-clear-terminal")) { terminalOutput=[];renderTerminal();return; }
  if(target.hasAttribute("data-try-command")) { renderTerminal(decodeURIComponent(target.dataset.tryCommand));closeMenu();document.getElementById("terminal-input")?.focus();return; }
  if(target.hasAttribute("data-select-challenge")) { currentChallenge=Number(target.dataset.selectChallenge);renderTerminal();return; }
  if(target.hasAttribute("data-show-hint")) {
    const hint=document.getElementById("challenge-hint");
    hint.hidden=!hint.hidden;hint.dataset.visible=String(!hint.hidden);target.textContent=hint.hidden?"Show hint":"Hide hint";return;
  }
  if(target.hasAttribute("data-check-challenge")) { checkCurrentChallenge();return; }
  if(target.hasAttribute("data-show-solution")) { showChallengeSolution();return; }
  if(target.dataset.copy!==undefined) {
    try { await navigator.clipboard.writeText(decodeURIComponent(target.dataset.copy));target.textContent="Copied!";setTimeout(()=>{if(target.isConnected)target.textContent="Copy code";},1400); }
    catch(error) { console.error("Could not copy lesson code:",error);target.textContent="Copy unavailable";setTimeout(()=>{if(target.isConnected)target.textContent="Copy code";},1600); }
    return;
  }
  if(target.dataset.editorTab) { switchEditorTab(target.dataset.editorTab);return; }
  if(target.hasAttribute("data-run")) {
    const editor=document.getElementById("code-editor");
    const challenge=codingChallenges()[activeCodingChallenge];
    if(editor) localStorage.setItem(`studyEasyChallenge:${challenge.id}:${editorTab}`,editor.value);
    runCode();
    const status=document.getElementById("execution-status");
    if(status){status.textContent="● Running";status.style.color="var(--blue)";}
    setTimeout(()=>{if(status){status.textContent="● Ready";status.style.color="var(--green)";}},250);
    return;
  }
  if(target.hasAttribute("data-check-code")) {
    const editor=document.getElementById("code-editor");
    const challenge=codingChallenges()[activeCodingChallenge];
    if(editor) localStorage.setItem(`studyEasyChallenge:${challenge.id}:${editorTab}`,editor.value);
    checkCodingChallenge();
    return;
  }
  if(target.hasAttribute("data-reset-editor")) {
    const challenge=codingChallenges()[activeCodingChallenge];
    ["html","css","js"].forEach(tab=>localStorage.setItem(`studyEasyChallenge:${challenge.id}:${tab}`,challenge.starter[tab]));
    renderPlayground();
    setAppStatus("Challenge cleared. Write your code from scratch.","success");
    return;
  }
});
document.addEventListener("keydown",event=>{
  if((event.key==="Enter"||event.key===" ")&&event.target.matches(".lesson-row,.course-card,.catalog-course-card")){event.preventDefault();event.target.click();}
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();document.getElementById("lesson-search").focus();}
  if(event.target.id==="code-editor"&&event.key==="Tab"){event.preventDefault();const start=event.target.selectionStart;const end=event.target.selectionEnd;event.target.setRangeText("  ",start,end,"end");}
  if(event.target.id==="terminal-input"&&event.key==="ArrowUp") {
    event.preventDefault();terminalHistoryIndex=Math.max(0,terminalHistoryIndex-1);event.target.value=terminalHistory[terminalHistoryIndex]||"";
  }
  if(event.target.id==="terminal-input"&&event.key==="ArrowDown") {
    event.preventDefault();terminalHistoryIndex=Math.min(terminalHistory.length,terminalHistoryIndex+1);event.target.value=terminalHistory[terminalHistoryIndex]||"";
  }
});
document.getElementById("lesson-search").addEventListener("input",event=>runSearch(event.target.value));
document.addEventListener("submit",event=>{
  if(event.target.id==="academy-goal-form") { event.preventDefault();saveAcademyGoal(event.target);return; }
  if(event.target.id==="project-submission-form") { event.preventDefault();submitProject(event.target);return; }
  if(event.target.id==="community-post-form") { event.preventDefault();submitCommunityPost(event.target);return; }
  if(event.target.id==="course-announcement-form") { event.preventDefault();announceAcademyCourse(event.target);return; }
  if(event.target.matches(".community-comment-form")) { event.preventDefault();submitCommunityComment(event.target);return; }
  if(["login-form","register-form","forgot-form","reset-form","profile-form","change-password-form"].includes(event.target.id)) {
    handleAuthFormSubmit(event);
    return;
  }
  if(event.target.id!=="terminal-form") return;
  event.preventDefault();
  const input=document.getElementById("terminal-input");
  runTerminalCommand(input.value);
});
document.addEventListener("input",event=>{
  if(event.target.id==="code-editor") {
    const challenge=codingChallenges()[activeCodingChallenge];
    localStorage.setItem(`studyEasyChallenge:${challenge.id}:${editorTab}`,event.target.value);
  }
  if(event.target.id==="course-catalog-search") renderCourseCatalogCards();
});
backdrop.addEventListener("click",closeMenu);

applyTheme();
renderSidebar();renderHome();
renderAccountNavigation();
initializeAuth();
