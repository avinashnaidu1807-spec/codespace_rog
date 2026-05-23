export type Lesson = {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  practice: {
    prompt: string;
    starterCode?: string;
    expected?: string;
  };
  mcqs: { question: string; options: string[]; answerIndex: number }[];
  flashcards: { front: string; back: string }[];
};

export type Module = {
  title: string;
  lessons: Lesson[];
};

export type Course = {
  languageKey: string;
  title: string;
  sources: { label: string; url: string }[];
  modules: Module[];
};

type ModuleSeed = {
  title: string;
  lessons: string[];
};

type LessonDetail = Omit<Lesson, "id"> & { id: string };

type CourseSeed = {
  languageKey: string;
  title: string;
  sources: { label: string; url: string }[];
  modules: ModuleSeed[];
  detailedLessons: LessonDetail[];
};

const defaultPractice = (title: string) => ({
  prompt: `Practice: Write a small example that uses ${title}.`,
  starterCode: "",
  expected: "Submit a working example.",
});

const defaultMcqs = (title: string) => [
  {
    question: `Which statement best describes ${title}?`,
    options: [
      "It is used to organize and structure code.",
      "It is a database storage engine.",
      "It is a hardware component.",
      "It is only used for UI styling.",
    ],
    answerIndex: 0,
  },
  {
    question: `When should you apply ${title}?`,
    options: [
      "When you need the concept described by the lesson.",
      "Only when writing comments.",
      "Only in production builds.",
      "Never; it is deprecated.",
    ],
    answerIndex: 0,
  },
];

const defaultFlashcards = (title: string) => [
  { front: `${title} definition`, back: "Explain the idea in your own words." },
  { front: `${title} purpose`, back: "Why is this concept useful?" },
  { front: `${title} example`, back: "Give a short example." },
];

const buildCourse = (seed: CourseSeed): Course => {
  const detailedById = Object.fromEntries(
    seed.detailedLessons.map((lesson) => [lesson.id, lesson])
  );

  const modules = seed.modules.map((moduleSeed, moduleIndex) => {
    const lessons = moduleSeed.lessons.map((lessonTitle, lessonIndex) => {
      const id = `${seed.languageKey}-m${moduleIndex + 1}-l${lessonIndex + 1}`;
      const detailed = detailedById[id];

      if (detailed) {
        return detailed;
      }

      return {
        id,
        title: lessonTitle,
        summary: "Lesson overview coming soon.",
        keyPoints: [
          "Understand the core idea.",
          "See a short example.",
          "Apply it in a quick exercise.",
        ],
        practice: defaultPractice(lessonTitle),
        mcqs: defaultMcqs(lessonTitle),
        flashcards: defaultFlashcards(lessonTitle),
      } as Lesson;
    });

    return {
      title: moduleSeed.title,
      lessons,
    };
  });

  return {
    languageKey: seed.languageKey,
    title: seed.title,
    sources: seed.sources,
    modules,
  };
};

const pythonCourse: CourseSeed = {
  languageKey: "python",
  title: "Python",
  sources: [
    { label: "Python Tutorial", url: "https://docs.python.org/3/tutorial/" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "Why Python",
        "Installing Python",
        "Running the interpreter",
        "Your first script",
        "Working in REPL",
      ],
    },
    {
      title: "Core syntax",
      lessons: [
        "Numbers and math",
        "Strings and text",
        "Lists basics",
        "Variables and naming",
        "Comments and style",
      ],
    },
    {
      title: "Control flow",
      lessons: [
        "if statements",
        "for loops",
        "while loops",
        "range and iteration",
        "match statements",
      ],
    },
    {
      title: "Functions",
      lessons: [
        "Defining functions",
        "Arguments and defaults",
        "Keyword arguments",
        "Lambda expressions",
        "Docstrings",
      ],
    },
    {
      title: "Data structures",
      lessons: [
        "Tuples and sequences",
        "Sets",
        "Dictionaries",
        "List comprehensions",
        "Nested data",
      ],
    },
    {
      title: "Modules and packages",
      lessons: [
        "Importing modules",
        "Packages and namespaces",
        "Standard library tour",
        "Virtual environments",
        "Using pip",
      ],
    },
    {
      title: "Input and output",
      lessons: [
        "Formatted strings",
        "Reading files",
        "Writing files",
        "JSON basics",
        "Error handling",
      ],
    },
    {
      title: "Objects and classes",
      lessons: [
        "Classes and objects",
        "Instance vs class variables",
        "Inheritance",
        "Iterators and generators",
        "Comprehensions review",
      ],
    },
    {
      title: "Standard library",
      lessons: [
        "Collections module",
        "Datetime",
        "Math and random",
        "Logging",
        "Testing basics",
      ],
    },
    {
      title: "Working with data",
      lessons: [
        "CSV basics",
        "HTTP requests",
        "Parsing text",
        "Regular expressions",
        "Working with APIs",
      ],
    },
    {
      title: "Concurrency and performance",
      lessons: [
        "Threads",
        "Asyncio basics",
        "Profiling",
        "Time complexity",
        "Optimizing loops",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "CLI task tracker",
        "Web scraper",
        "Data analyzer",
        "API client",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "python-m1-l1",
      title: "Why Python",
      summary:
        "Understand where Python is used and why it is popular for beginners and professionals.",
      keyPoints: [
        "Readable syntax",
        "Huge standard library",
        "Great for automation and data",
      ],
      practice: {
        prompt: "Write a short script that prints your learning goal.",
        starterCode: "goal = \"I want to learn Python\"\nprint(goal)",
        expected: "Prints your goal.",
      },
      mcqs: [
        {
          question: "Why do many beginners choose Python?",
          options: [
            "Readable syntax",
            "Requires complex setup",
            "Only used for games",
            "No libraries",
          ],
          answerIndex: 0,
        },
        {
          question: "Which area is Python widely used in?",
          options: ["Data analysis", "BIOS drivers", "GPU firmware", "None"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Python strength", back: "Readable syntax and large ecosystem." },
        { front: "Python use case", back: "Automation and data workflows." },
        { front: "Python learning", back: "Great for rapid prototyping." },
      ],
    },
    {
      id: "python-m1-l2",
      title: "Installing Python",
      summary: "Install Python and verify the version on your machine.",
      keyPoints: [
        "Download from python.org",
        "Check python --version",
        "Use venv for isolation",
      ],
      practice: {
        prompt: "Verify your Python install by printing the version.",
        starterCode: "import sys\nprint(sys.version)",
        expected: "Shows your Python version.",
      },
      mcqs: [
        {
          question: "Where should you download Python from?",
          options: ["python.org", "npmjs.com", "rust-lang.org", "golang.org"],
          answerIndex: 0,
        },
        {
          question: "What command checks the Python version?",
          options: ["python --version", "pip --version", "node -v", "java -v"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Install source", back: "Get Python from python.org." },
        { front: "Verify install", back: "Use python --version." },
        { front: "Isolation", back: "Use venv for project dependencies." },
      ],
    },
    {
      id: "python-m1-l3",
      title: "Running the interpreter",
      summary: "Use the interactive Python interpreter for quick tests.",
      keyPoints: ["REPL for quick checks", "Use exit() to quit", "Multi-line works"],
      practice: {
        prompt: "Open the REPL and evaluate 2 + 2.",
        starterCode: "",
        expected: "Outputs 4.",
      },
      mcqs: [
        {
          question: "What is the Python REPL used for?",
          options: [
            "Quick experiments",
            "Database migrations",
            "Building GUIs",
            "Compiling to C",
          ],
          answerIndex: 0,
        },
        {
          question: "How do you exit the REPL?",
          options: ["exit()", "quitall()", "stop()", "end"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "REPL", back: "Interactive interpreter for quick tests." },
        { front: "REPL exit", back: "Use exit() or Ctrl-D." },
        { front: "Use case", back: "Try small expressions quickly." },
      ],
    },
    {
      id: "python-m1-l4",
      title: "Your first script",
      summary: "Create and run a simple Python script file.",
      keyPoints: [".py files", "print output", "run with python file.py"],
      practice: {
        prompt: "Create hello.py and print a welcome message.",
        starterCode: "print(\"Hello from CodeSpace\")",
        expected: "Shows your message in the terminal.",
      },
      mcqs: [
        {
          question: "What extension do Python files use?",
          options: [".py", ".js", ".java", ".go"],
          answerIndex: 0,
        },
        {
          question: "How do you run a script?",
          options: ["python hello.py", "run hello", "execute hello", "py run"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Script", back: "A .py file with Python code." },
        { front: "Run", back: "Use python filename.py." },
        { front: "Output", back: "Use print() for output." },
      ],
    },
    {
      id: "python-m1-l5",
      title: "Working in REPL",
      summary: "Use the REPL for calculations and quick learning.",
      keyPoints: ["Expressions", "Variables", "History"],
      practice: {
        prompt: "Define a variable name = 'Ada' and print it.",
        starterCode: "name = \"Ada\"\nprint(name)",
        expected: "Outputs Ada.",
      },
      mcqs: [
        {
          question: "REPL stands for?",
          options: [
            "Read-Eval-Print Loop",
            "Run-Every-Program-Later",
            "Rapid Execution Platform",
            "Real-time Python Link",
          ],
          answerIndex: 0,
        },
        {
          question: "What is REPL best for?",
          options: ["Quick experiments", "Deploying servers", "Compiling"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "REPL", back: "Read-Eval-Print Loop." },
        { front: "Use", back: "Try expressions quickly." },
        { front: "Benefit", back: "Instant feedback." },
      ],
    },
  ],
};

const javascriptCourse: CourseSeed = {
  languageKey: "javascript",
  title: "JavaScript",
  sources: [
    { label: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "What is JavaScript",
        "Running JavaScript",
        "Hello world",
        "Variables and constants",
        "Comments and style",
      ],
    },
    {
      title: "Grammar and types",
      lessons: [
        "Basic syntax",
        "Primitive types",
        "Objects and arrays",
        "Type coercion",
        "Template literals",
      ],
    },
    {
      title: "Control flow",
      lessons: [
        "if and switch",
        "Loops and iteration",
        "Break and continue",
        "Error handling",
        "Try/catch",
      ],
    },
    {
      title: "Functions",
      lessons: [
        "Function declarations",
        "Arrow functions",
        "Scope and closures",
        "Parameters and defaults",
        "Higher-order functions",
      ],
    },
    {
      title: "Collections",
      lessons: [
        "Arrays in depth",
        "Maps and sets",
        "Objects and properties",
        "Destructuring",
        "Spread and rest",
      ],
    },
    {
      title: "Classes and modules",
      lessons: [
        "Classes",
        "Inheritance",
        "Modules and imports",
        "Default exports",
        "Dynamic imports",
      ],
    },
    {
      title: "Async JavaScript",
      lessons: [
        "Promises",
        "Async and await",
        "Fetch API",
        "Error handling async",
        "Timers and events",
      ],
    },
    {
      title: "Working with data",
      lessons: [
        "JSON",
        "Dates and time",
        "Regular expressions",
        "Typed arrays",
        "Intl formatting",
      ],
    },
    {
      title: "Browser APIs",
      lessons: [
        "DOM basics",
        "Events",
        "Local storage",
        "Forms",
        "Accessibility",
      ],
    },
    {
      title: "Testing and tooling",
      lessons: [
        "Console debugging",
        "Linting",
        "Unit testing",
        "Modules bundling",
        "Performance basics",
      ],
    },
    {
      title: "Advanced topics",
      lessons: [
        "Prototypes",
        "Iterators",
        "Generators",
        "Memory management",
        "Meta programming",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "Todo app",
        "Weather app",
        "API dashboard",
        "Game loop",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "javascript-m1-l1",
      title: "What is JavaScript",
      summary: "Understand JavaScript as the language of the web and beyond.",
      keyPoints: ["Runs in browsers", "Used on servers", "Dynamic language"],
      practice: {
        prompt: "Log a greeting in the console.",
        starterCode: "console.log('Hello CodeSpace');",
        expected: "Shows a greeting in the console.",
      },
      mcqs: [
        {
          question: "Where does JavaScript run?",
          options: ["Browsers and servers", "Only browsers", "Only databases"],
          answerIndex: 0,
        },
        {
          question: "JavaScript is...",
          options: ["Dynamic", "Only compiled", "Only typed"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "JavaScript", back: "Programming language for web and apps." },
        { front: "Runtime", back: "Runs in browsers and Node.js." },
        { front: "Typing", back: "Dynamic and flexible." },
      ],
    },
    {
      id: "javascript-m1-l2",
      title: "Running JavaScript",
      summary: "Run JS in the browser console or Node.js.",
      keyPoints: ["Browser console", "Node runtime", "Script tags"],
      practice: {
        prompt: "Run 5 + 5 in the browser console.",
        starterCode: "5 + 5",
        expected: "Returns 10.",
      },
      mcqs: [
        {
          question: "Which tool runs JS on the server?",
          options: ["Node.js", "Python", "SQL"],
          answerIndex: 0,
        },
        {
          question: "Where can you test JS quickly?",
          options: ["Browser console", "Text editor only", "Printer"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Browser console", back: "Quick JS testing." },
        { front: "Node.js", back: "Server-side JS runtime." },
        { front: "Script tag", back: "Loads JS in HTML." },
      ],
    },
    {
      id: "javascript-m1-l3",
      title: "Hello world",
      summary: "Write your first JS program.",
      keyPoints: ["console.log", "script tag", "Node run"],
      practice: {
        prompt: "Create a hello world message using console.log.",
        starterCode: "console.log('Hello world');",
        expected: "Prints Hello world.",
      },
      mcqs: [
        {
          question: "Which function prints to console?",
          options: ["console.log", "print", "echo"],
          answerIndex: 0,
        },
        {
          question: "JS files end with?",
          options: [".js", ".py", ".java"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "console.log", back: "Outputs text to console." },
        { front: ".js", back: "JavaScript file extension." },
        { front: "Hello world", back: "First program output." },
      ],
    },
    {
      id: "javascript-m1-l4",
      title: "Variables and constants",
      summary: "Use let, const, and var to store values.",
      keyPoints: ["const is immutable", "let is block-scoped", "var is legacy"],
      practice: {
        prompt: "Declare a const name and log it.",
        starterCode: "const name = 'Ada';\nconsole.log(name);",
        expected: "Logs Ada.",
      },
      mcqs: [
        {
          question: "Which keyword declares a constant?",
          options: ["const", "let", "var"],
          answerIndex: 0,
        },
        {
          question: "Which keyword is block-scoped?",
          options: ["let", "var", "function"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "const", back: "Block-scoped constant." },
        { front: "let", back: "Block-scoped variable." },
        { front: "var", back: "Function-scoped legacy variable." },
      ],
    },
    {
      id: "javascript-m1-l5",
      title: "Comments and style",
      summary: "Write clear comments and consistent code style.",
      keyPoints: ["// single line", "/* block */", "Use consistent formatting"],
      practice: {
        prompt: "Add a comment explaining a variable.",
        starterCode: "// user name\nconst user = 'Sam';",
        expected: "Commented code.",
      },
      mcqs: [
        {
          question: "Single-line comment syntax?",
          options: ["//", "/*", "#"],
          answerIndex: 0,
        },
        {
          question: "Why comment?",
          options: ["Clarify intent", "Slow code", "Hide bugs"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Comment", back: "Explains code intent." },
        { front: "//", back: "Single-line comment." },
        { front: "/* */", back: "Block comment." },
      ],
    },
  ],
};

const javaCourse: CourseSeed = {
  languageKey: "java",
  title: "Java",
  sources: [
    { label: "Oracle Java Tutorials", url: "https://docs.oracle.com/javase/tutorial/" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "Java overview",
        "JDK installation",
        "Hello world",
        "Compilation basics",
        "JVM and bytecode",
      ],
    },
    {
      title: "Language basics",
      lessons: [
        "Primitive types",
        "Variables and scope",
        "Operators",
        "Control flow",
        "Methods",
      ],
    },
    {
      title: "Object-oriented Java",
      lessons: [
        "Classes and objects",
        "Constructors",
        "Encapsulation",
        "Inheritance",
        "Polymorphism",
      ],
    },
    {
      title: "Core APIs",
      lessons: [
        "Strings",
        "Arrays",
        "Collections overview",
        "Generics",
        "Exceptions",
      ],
    },
    {
      title: "Collections",
      lessons: [
        "Lists",
        "Sets",
        "Maps",
        "Iterators",
        "Sorting",
      ],
    },
    {
      title: "I/O and files",
      lessons: [
        "File basics",
        "Streams",
        "Serialization",
        "NIO paths",
        "Buffered reading",
      ],
    },
    {
      title: "Concurrency",
      lessons: [
        "Threads",
        "Executors",
        "Synchronization",
        "Futures",
        "Parallel streams",
      ],
    },
    {
      title: "Date and time",
      lessons: [
        "LocalDate",
        "Time zones",
        "Formatting",
        "Durations",
        "Parsing",
      ],
    },
    {
      title: "Networking",
      lessons: [
        "HTTP basics",
        "Sockets",
        "REST clients",
        "JSON handling",
        "Error handling",
      ],
    },
    {
      title: "Testing and build",
      lessons: [
        "JUnit basics",
        "Mocking",
        "Maven",
        "Gradle",
        "Packaging JARs",
      ],
    },
    {
      title: "GUI and apps",
      lessons: [
        "Swing basics",
        "JavaFX",
        "Layouts",
        "Events",
        "Deploying apps",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "CLI todo app",
        "REST client",
        "File processor",
        "Mini inventory",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "java-m1-l1",
      title: "Java overview",
      summary: "Learn where Java is used and why it is popular.",
      keyPoints: ["Runs on JVM", "Cross-platform", "Used in backend systems"],
      practice: {
        prompt: "Write one reason you want to learn Java.",
        starterCode: "System.out.println(\"Java powers backend apps\");",
        expected: "Prints a reason.",
      },
      mcqs: [
        {
          question: "Java runs on which virtual machine?",
          options: ["JVM", "CLR", "V8"],
          answerIndex: 0,
        },
        {
          question: "Java is popular because...",
          options: ["Cross-platform", "Only for games", "No libraries"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "JVM", back: "Java Virtual Machine." },
        { front: "Cross-platform", back: "Write once, run anywhere." },
        { front: "Java use", back: "Backend and enterprise systems." },
      ],
    },
    {
      id: "java-m1-l2",
      title: "JDK installation",
      summary: "Install the JDK and verify java and javac.",
      keyPoints: ["Install JDK", "Check java -version", "Set PATH"],
      practice: {
        prompt: "Verify your JDK by running java -version.",
        starterCode: "",
        expected: "Shows the Java version.",
      },
      mcqs: [
        {
          question: "Which tool compiles Java?",
          options: ["javac", "java", "npm"],
          answerIndex: 0,
        },
        {
          question: "Which command runs Java?",
          options: ["java", "javac", "jvm"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "JDK", back: "Java Development Kit." },
        { front: "javac", back: "Java compiler." },
        { front: "java", back: "Runtime launcher." },
      ],
    },
    {
      id: "java-m1-l3",
      title: "Hello world",
      summary: "Write and run your first Java program.",
      keyPoints: ["Class structure", "main method", "System.out.println"],
      practice: {
        prompt: "Create a Hello.java file with a main method.",
        starterCode:
          "public class Hello {\n  public static void main(String[] args) {\n    System.out.println(\"Hello CodeSpace\");\n  }\n}",
        expected: "Prints Hello CodeSpace.",
      },
      mcqs: [
        {
          question: "Which method is the entry point?",
          options: ["main", "start", "run"],
          answerIndex: 0,
        },
        {
          question: "What prints output?",
          options: ["System.out.println", "console.log", "printf"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "main", back: "Program entry point." },
        { front: "Class", back: "Container for methods and fields." },
        { front: "println", back: "Prints a line of text." },
      ],
    },
    {
      id: "java-m1-l4",
      title: "Compilation basics",
      summary: "Compile Java source into bytecode.",
      keyPoints: ["javac", ".class files", "Run with java"],
      practice: {
        prompt: "Compile Hello.java and run it.",
        starterCode: "javac Hello.java\njava Hello",
        expected: "Runs the compiled program.",
      },
      mcqs: [
        {
          question: "Which file does javac produce?",
          options: [".class", ".jar", ".exe"],
          answerIndex: 0,
        },
        {
          question: "Bytecode runs on?",
          options: ["JVM", "Browser", "GPU"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Bytecode", back: "Intermediate code for JVM." },
        { front: "javac", back: "Java compiler." },
        { front: "java", back: "Runs compiled bytecode." },
      ],
    },
    {
      id: "java-m1-l5",
      title: "JVM and bytecode",
      summary: "Understand the Java runtime and bytecode execution.",
      keyPoints: ["JVM executes bytecode", "Platform independence", "JIT"],
      practice: {
        prompt: "Explain JVM in one sentence in a comment.",
        starterCode: "// JVM runs Java bytecode",
        expected: "Comment describing JVM.",
      },
      mcqs: [
        {
          question: "JIT stands for?",
          options: ["Just-In-Time", "Java In Threads", "Jump In Time"],
          answerIndex: 0,
        },
        {
          question: "Why is Java portable?",
          options: ["Bytecode on JVM", "Native only", "No compilation"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "JVM", back: "Executes Java bytecode." },
        { front: "JIT", back: "Just-In-Time compilation." },
        { front: "Portability", back: "Run anywhere with JVM." },
      ],
    },
  ],
};

const csharpCourse: CourseSeed = {
  languageKey: "c-sharp",
  title: "C#",
  sources: [
    { label: "C# Documentation", url: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "What is C#",
        "Setting up .NET",
        "Hello world",
        "Project structure",
        "Top-level statements",
      ],
    },
    {
      title: "Fundamentals",
      lessons: [
        "Type system",
        "Variables and scope",
        "Operators",
        "Control flow",
        "Methods",
      ],
    },
    {
      title: "Object-oriented",
      lessons: [
        "Classes",
        "Constructors",
        "Encapsulation",
        "Inheritance",
        "Interfaces",
      ],
    },
    {
      title: "Collections and LINQ",
      lessons: [
        "Lists and arrays",
        "Dictionaries",
        "LINQ queries",
        "Filtering",
        "Projection",
      ],
    },
    {
      title: "Exceptions",
      lessons: [
        "Try/catch",
        "Custom exceptions",
        "Using statements",
        "Error patterns",
        "Logging",
      ],
    },
    {
      title: "Async programming",
      lessons: [
        "Task basics",
        "async/await",
        "Cancellation",
        "Parallel tasks",
        "Async streams",
      ],
    },
    {
      title: "Files and data",
      lessons: [
        "File IO",
        "JSON",
        "Serialization",
        "Data access",
        "Configuration",
      ],
    },
    {
      title: "Testing",
      lessons: [
        "Unit tests",
        "xUnit",
        "Mocking",
        "Assertions",
        "Coverage",
      ],
    },
    {
      title: "Web APIs",
      lessons: [
        "ASP.NET Core basics",
        "Controllers",
        "Routing",
        "Dependency injection",
        "Swagger",
      ],
    },
    {
      title: "Performance",
      lessons: [
        "Memory management",
        "Span and Memory",
        "Profiling",
        "Benchmarking",
        "Optimization",
      ],
    },
    {
      title: "Advanced features",
      lessons: [
        "Pattern matching",
        "Records",
        "Nullable reference types",
        "Reflection",
        "Unsafe code",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "CLI app",
        "API service",
        "Data importer",
        "Mini dashboard",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "c-sharp-m1-l1",
      title: "What is C#",
      summary: "Learn what C# is used for and how it fits in the .NET ecosystem.",
      keyPoints: ["Modern language", ".NET runtime", "Great tooling"],
      practice: {
        prompt: "Write one thing you want to build with C#.",
        starterCode: "Console.WriteLine(\"I want to build a web API\");",
        expected: "Prints your goal.",
      },
      mcqs: [
        {
          question: "C# runs on which runtime?",
          options: [".NET", "JVM", "V8"],
          answerIndex: 0,
        },
        {
          question: "C# is often used for?",
          options: ["Web, desktop, games", "Only firmware", "Only databases"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: ".NET", back: "Runtime for C# applications." },
        { front: "C#", back: "Modern language from Microsoft." },
        { front: "Tooling", back: "Strong IDE support." },
      ],
    },
    {
      id: "c-sharp-m1-l2",
      title: "Setting up .NET",
      summary: "Install the .NET SDK and verify the version.",
      keyPoints: ["Install SDK", "dotnet --version", "dotnet new"],
      practice: {
        prompt: "Check your dotnet version.",
        starterCode: "dotnet --version",
        expected: "Displays installed SDK version.",
      },
      mcqs: [
        {
          question: "Which command creates a new project?",
          options: ["dotnet new", "dotnet run", "dotnet build"],
          answerIndex: 0,
        },
        {
          question: "SDK stands for?",
          options: ["Software Development Kit", "Script Data Key", "System"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "dotnet", back: "CLI for .NET tasks." },
        { front: "dotnet new", back: "Creates new projects." },
        { front: "SDK", back: "Tools for building apps." },
      ],
    },
    {
      id: "c-sharp-m1-l3",
      title: "Hello world",
      summary: "Write your first C# program.",
      keyPoints: ["Program structure", "Console.WriteLine", "dotnet run"],
      practice: {
        prompt: "Create a console app and print a greeting.",
        starterCode: "Console.WriteLine(\"Hello CodeSpace\");",
        expected: "Prints a greeting.",
      },
      mcqs: [
        {
          question: "Which command runs the app?",
          options: ["dotnet run", "dotnet test", "dotnet new"],
          answerIndex: 0,
        },
        {
          question: "Which method prints output?",
          options: ["Console.WriteLine", "print", "echo"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Console", back: "Terminal output for apps." },
        { front: "dotnet run", back: "Runs the app." },
        { front: "WriteLine", back: "Prints a line." },
      ],
    },
    {
      id: "c-sharp-m1-l4",
      title: "Project structure",
      summary: "Understand .csproj, Program.cs, and solution layout.",
      keyPoints: ["Program.cs entry", "csproj config", "bin output"],
      practice: {
        prompt: "Find the project file and open it.",
        starterCode: "// Open the .csproj file",
        expected: "You can identify project metadata.",
      },
      mcqs: [
        {
          question: "Which file holds project settings?",
          options: [".csproj", ".json", ".sln"],
          answerIndex: 0,
        },
        {
          question: "Where is entry code?",
          options: ["Program.cs", "App.cs", "Main.cs"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "csproj", back: "Project config file." },
        { front: "Program.cs", back: "Entry point file." },
        { front: "bin", back: "Build output folder." },
      ],
    },
    {
      id: "c-sharp-m1-l5",
      title: "Top-level statements",
      summary: "Use simplified Program.cs without a class wrapper.",
      keyPoints: ["No Main method", "Simpler files", "Good for small apps"],
      practice: {
        prompt: "Write a top-level statement that prints your name.",
        starterCode: "Console.WriteLine(\"Ada\");",
        expected: "Prints your name.",
      },
      mcqs: [
        {
          question: "Top-level statements remove the need for?",
          options: ["Main method", "Compiler", "Namespace"],
          answerIndex: 0,
        },
        {
          question: "Where are top-level statements placed?",
          options: ["Program.cs", "app.config", "Solution file"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Top-level", back: "No explicit Main method needed." },
        { front: "Use", back: "Great for small apps." },
        { front: "Placement", back: "Program.cs" },
      ],
    },
  ],
};

const goCourse: CourseSeed = {
  languageKey: "go",
  title: "Go",
  sources: [
    { label: "A Tour of Go", url: "https://go.dev/tour/list" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "Go overview",
        "Install Go",
        "Hello world",
        "go run",
        "go fmt",
      ],
    },
    {
      title: "Packages and functions",
      lessons: [
        "Packages",
        "Imports",
        "Exported names",
        "Functions",
        "Multiple return values",
      ],
    },
    {
      title: "Variables and types",
      lessons: [
        "Variables",
        "Short declaration",
        "Basic types",
        "Type conversions",
        "Constants",
      ],
    },
    {
      title: "Flow control",
      lessons: [
        "for loops",
        "if statements",
        "switch",
        "defer",
        "range",
      ],
    },
    {
      title: "More types",
      lessons: [
        "Structs",
        "Pointers",
        "Arrays",
        "Slices",
        "Maps",
      ],
    },
    {
      title: "Methods and interfaces",
      lessons: [
        "Methods",
        "Pointer receivers",
        "Interfaces",
        "Type assertions",
        "Errors",
      ],
    },
    {
      title: "Generics",
      lessons: [
        "Type parameters",
        "Generic functions",
        "Generic structs",
        "Constraints",
        "Type inference",
      ],
    },
    {
      title: "Concurrency",
      lessons: [
        "Goroutines",
        "Channels",
        "Buffered channels",
        "Select",
        "Mutex",
      ],
    },
    {
      title: "Standard library",
      lessons: [
        "fmt and log",
        "time",
        "net/http",
        "encoding/json",
        "testing",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "CLI tool",
        "HTTP server",
        "Worker pool",
        "JSON API",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "go-m1-l1",
      title: "Go overview",
      summary: "Learn what Go is used for and its strengths.",
      keyPoints: ["Fast compile", "Great for services", "Simple syntax"],
      practice: {
        prompt: "Write a comment with your reason for learning Go.",
        starterCode: "// I want to build fast services",
        expected: "A reason comment.",
      },
      mcqs: [
        {
          question: "Go is popular for?",
          options: ["Services and tooling", "Only mobile", "Only games"],
          answerIndex: 0,
        },
        {
          question: "Go focuses on?",
          options: ["Simplicity", "Heavy macros", "Complex syntax"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Go", back: "Language for fast services." },
        { front: "Strength", back: "Simple, fast build." },
        { front: "Use", back: "Cloud and backend tooling." },
      ],
    },
    {
      id: "go-m1-l2",
      title: "Install Go",
      summary: "Install Go and verify with go version.",
      keyPoints: ["Install from go.dev", "Check go version", "Set GOPATH"],
      practice: {
        prompt: "Run go version to check install.",
        starterCode: "go version",
        expected: "Displays Go version.",
      },
      mcqs: [
        {
          question: "Where to download Go?",
          options: ["go.dev", "nodejs.org", "python.org"],
          answerIndex: 0,
        },
        {
          question: "Which command checks version?",
          options: ["go version", "go env", "go run"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Go install", back: "Download from go.dev." },
        { front: "go version", back: "Shows version." },
        { front: "GOPATH", back: "Go workspace path." },
      ],
    },
    {
      id: "go-m1-l3",
      title: "Hello world",
      summary: "Write the classic hello world program.",
      keyPoints: ["package main", "func main", "fmt.Println"],
      practice: {
        prompt: "Write hello world in Go.",
        starterCode:
          "package main\n\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Hello CodeSpace\")\n}",
        expected: "Prints Hello CodeSpace.",
      },
      mcqs: [
        {
          question: "What package starts an executable?",
          options: ["main", "fmt", "io"],
          answerIndex: 0,
        },
        {
          question: "Which function is entry?",
          options: ["main", "init", "start"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "package main", back: "Executable package." },
        { front: "func main", back: "Entry function." },
        { front: "fmt.Println", back: "Prints a line." },
      ],
    },
    {
      id: "go-m1-l4",
      title: "go run",
      summary: "Use go run to compile and execute quickly.",
      keyPoints: ["Quick execute", "No manual build", "For small scripts"],
      practice: {
        prompt: "Run your hello.go with go run.",
        starterCode: "go run hello.go",
        expected: "Runs the program.",
      },
      mcqs: [
        {
          question: "go run does what?",
          options: ["Builds and runs", "Only formats", "Only tests"],
          answerIndex: 0,
        },
        {
          question: "go run is best for?",
          options: ["Quick scripts", "Deploying binaries", "Docs"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "go run", back: "Builds and runs code." },
        { front: "Use", back: "Quick testing." },
        { front: "Output", back: "Program result." },
      ],
    },
    {
      id: "go-m1-l5",
      title: "go fmt",
      summary: "Format Go code with the standard formatter.",
      keyPoints: ["Consistent style", "Go toolchain", "Auto format"],
      practice: {
        prompt: "Run go fmt on a file.",
        starterCode: "go fmt hello.go",
        expected: "Formats the file.",
      },
      mcqs: [
        {
          question: "What formats Go code?",
          options: ["gofmt", "prettier", "clang"],
          answerIndex: 0,
        },
        {
          question: "Why format?",
          options: ["Consistency", "Slower code", "Hide errors"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "gofmt", back: "Standard Go formatter." },
        { front: "Style", back: "Uniform formatting." },
        { front: "Command", back: "go fmt file.go" },
      ],
    },
  ],
};

const sqlCourse: CourseSeed = {
  languageKey: "sql",
  title: "SQL",
  sources: [
    { label: "PostgreSQL SQL Tutorial", url: "https://www.postgresql.org/docs/current/tutorial-sql.html" },
  ],
  modules: [
    {
      title: "SQL basics",
      lessons: [
        "SQL overview",
        "Tables and rows",
        "Creating tables",
        "Inserting data",
        "Selecting data",
      ],
    },
    {
      title: "Filtering data",
      lessons: [
        "WHERE clause",
        "ORDER BY",
        "LIMIT",
        "DISTINCT",
        "Aliases",
      ],
    },
    {
      title: "Joins",
      lessons: [
        "Inner joins",
        "Left joins",
        "Right joins",
        "Full joins",
        "Self joins",
      ],
    },
    {
      title: "Aggregations",
      lessons: [
        "COUNT and SUM",
        "AVG and MIN/MAX",
        "GROUP BY",
        "HAVING",
        "Window functions",
      ],
    },
    {
      title: "Data changes",
      lessons: [
        "UPDATE",
        "DELETE",
        "Transactions",
        "Constraints",
        "Indexes",
      ],
    },
    {
      title: "Schema design",
      lessons: [
        "Primary keys",
        "Foreign keys",
        "Normalization",
        "Relationships",
        "ER diagrams",
      ],
    },
    {
      title: "Advanced queries",
      lessons: [
        "Subqueries",
        "CTEs",
        "Views",
        "Set operations",
        "Performance tuning",
      ],
    },
    {
      title: "Practice",
      lessons: [
        "Sales dataset",
        "HR dataset",
        "Inventory dataset",
        "Analytics dashboard",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "sql-m1-l1",
      title: "SQL overview",
      summary: "Understand SQL and its role in working with data.",
      keyPoints: ["Query language", "Relational data", "Used in databases"],
      practice: {
        prompt: "Write a SQL comment explaining SQL.",
        starterCode: "-- SQL lets you query relational data",
        expected: "A short description.",
      },
      mcqs: [
        {
          question: "SQL stands for?",
          options: [
            "Structured Query Language",
            "Simple Query Logic",
            "System Query Level",
          ],
          answerIndex: 0,
        },
        {
          question: "SQL is used to?",
          options: ["Query data", "Design logos", "Compile code"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "SQL", back: "Language for relational data queries." },
        { front: "Relational", back: "Data stored in tables." },
        { front: "Query", back: "Ask the database for data." },
      ],
    },
    {
      id: "sql-m1-l2",
      title: "Tables and rows",
      summary: "Learn how data is organized in tables and rows.",
      keyPoints: ["Tables", "Rows", "Columns"],
      practice: {
        prompt: "Describe a table with two columns: id and name.",
        starterCode: "-- Table: users(id, name)",
        expected: "A simple table description.",
      },
      mcqs: [
        {
          question: "A table contains?",
          options: ["Rows and columns", "Only rows", "Only columns"],
          answerIndex: 0,
        },
        {
          question: "A row represents?",
          options: ["One record", "A database", "A schema"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Row", back: "Single record in a table." },
        { front: "Column", back: "Attribute of data." },
        { front: "Table", back: "Collection of rows." },
      ],
    },
    {
      id: "sql-m1-l3",
      title: "Creating tables",
      summary: "Create a table using CREATE TABLE.",
      keyPoints: ["CREATE TABLE", "Column types", "Constraints"],
      practice: {
        prompt: "Write a CREATE TABLE for products.",
        starterCode:
          "CREATE TABLE products (\n  id SERIAL PRIMARY KEY,\n  name TEXT,\n  price NUMERIC\n);",
        expected: "Creates a products table.",
      },
      mcqs: [
        {
          question: "Which statement creates tables?",
          options: ["CREATE TABLE", "SELECT", "UPDATE"],
          answerIndex: 0,
        },
        {
          question: "Which defines a primary key?",
          options: ["PRIMARY KEY", "UNIQUE", "INDEX"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "CREATE TABLE", back: "Defines a new table." },
        { front: "PRIMARY KEY", back: "Unique identifier." },
        { front: "Column type", back: "Defines data type." },
      ],
    },
    {
      id: "sql-m1-l4",
      title: "Inserting data",
      summary: "Use INSERT to add rows.",
      keyPoints: ["INSERT INTO", "Values", "Multiple rows"],
      practice: {
        prompt: "Insert a row into products.",
        starterCode: "INSERT INTO products (name, price) VALUES ('Pen', 1.5);",
        expected: "Adds a row.",
      },
      mcqs: [
        {
          question: "Which statement adds data?",
          options: ["INSERT", "SELECT", "DELETE"],
          answerIndex: 0,
        },
        {
          question: "INSERT values go after?",
          options: ["VALUES", "FROM", "WHERE"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "INSERT", back: "Adds rows to a table." },
        { front: "VALUES", back: "Data for new row." },
        { front: "Row", back: "Inserted record." },
      ],
    },
    {
      id: "sql-m1-l5",
      title: "Selecting data",
      summary: "Query data using SELECT.",
      keyPoints: ["SELECT", "FROM", "Filtering"],
      practice: {
        prompt: "Select all rows from products.",
        starterCode: "SELECT * FROM products;",
        expected: "Returns all products.",
      },
      mcqs: [
        {
          question: "Which statement reads data?",
          options: ["SELECT", "UPDATE", "INSERT"],
          answerIndex: 0,
        },
        {
          question: "What does FROM specify?",
          options: ["Table", "Condition", "Column"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "SELECT", back: "Query data." },
        { front: "FROM", back: "Table source." },
        { front: "*", back: "All columns." },
      ],
    },
  ],
};

const cppCourse: CourseSeed = {
  languageKey: "c-plus-plus",
  title: "C++",
  sources: [
    { label: "cppreference C++ language", url: "https://en.cppreference.com/w/cpp/language" },
  ],
  modules: [
    {
      title: "Getting started",
      lessons: [
        "C++ overview",
        "Toolchain setup",
        "Hello world",
        "Compilation pipeline",
        "Code style",
      ],
    },
    {
      title: "Core language",
      lessons: [
        "Types and variables",
        "Operators",
        "Control flow",
        "Functions",
        "References and pointers",
      ],
    },
    {
      title: "Memory and ownership",
      lessons: [
        "Stack vs heap",
        "RAII",
        "Smart pointers",
        "Copy and move",
        "Rule of three/five",
      ],
    },
    {
      title: "Classes",
      lessons: [
        "Classes and structs",
        "Constructors",
        "Inheritance",
        "Virtual functions",
        "Operator overloading",
      ],
    },
    {
      title: "Templates",
      lessons: [
        "Function templates",
        "Class templates",
        "Template specialization",
        "Type deduction",
        "Concepts",
      ],
    },
    {
      title: "Standard library",
      lessons: [
        "STL overview",
        "Vectors and strings",
        "Maps and sets",
        "Algorithms",
        "Iterators",
      ],
    },
    {
      title: "Modern C++",
      lessons: [
        "auto and constexpr",
        "Lambda expressions",
        "Ranges",
        "Modules",
        "Coroutines",
      ],
    },
    {
      title: "Error handling",
      lessons: [
        "Exceptions",
        "noexcept",
        "Error codes",
        "Assertions",
        "Debugging",
      ],
    },
    {
      title: "Concurrency",
      lessons: [
        "Threads",
        "Mutex",
        "Atomics",
        "Async",
        "Parallel algorithms",
      ],
    },
    {
      title: "Project practice",
      lessons: [
        "CLI calculator",
        "File parser",
        "Simulation",
        "Data structure build",
        "Final review",
      ],
    },
  ],
  detailedLessons: [
    {
      id: "c-plus-plus-m1-l1",
      title: "C++ overview",
      summary: "Understand C++ strengths and use cases.",
      keyPoints: ["High performance", "Systems programming", "Modern features"],
      practice: {
        prompt: "List one area where C++ is used.",
        starterCode: "// Example: game engines",
        expected: "A valid use case.",
      },
      mcqs: [
        {
          question: "C++ is known for?",
          options: ["Performance", "Only scripting", "No memory control"],
          answerIndex: 0,
        },
        {
          question: "C++ is used in?",
          options: ["Systems", "Only web", "Only mobile"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "C++", back: "High-performance systems language." },
        { front: "Use", back: "Games, engines, low-level systems." },
        { front: "Strength", back: "Control over memory." },
      ],
    },
    {
      id: "c-plus-plus-m1-l2",
      title: "Toolchain setup",
      summary: "Install a C++ compiler and build tools.",
      keyPoints: ["Compiler", "Build commands", "IDE setup"],
      practice: {
        prompt: "Check your compiler version.",
        starterCode: "g++ --version",
        expected: "Shows compiler version.",
      },
      mcqs: [
        {
          question: "Which tool compiles C++?",
          options: ["g++", "node", "python"],
          answerIndex: 0,
        },
        {
          question: "Why install a toolchain?",
          options: ["Compile code", "Edit videos", "Design UI"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Compiler", back: "Turns C++ into binaries." },
        { front: "Toolchain", back: "Compiler + tools." },
        { front: "Build", back: "Compile and link." },
      ],
    },
    {
      id: "c-plus-plus-m1-l3",
      title: "Hello world",
      summary: "Write your first C++ program.",
      keyPoints: ["#include", "main function", "std::cout"],
      practice: {
        prompt: "Write hello world in C++.",
        starterCode:
          "#include <iostream>\n\nint main() {\n  std::cout << \"Hello CodeSpace\" << std::endl;\n  return 0;\n}",
        expected: "Prints Hello CodeSpace.",
      },
      mcqs: [
        {
          question: "Which header provides cout?",
          options: ["<iostream>", "<vector>", "<string>"],
          answerIndex: 0,
        },
        {
          question: "Program entry point?",
          options: ["main", "start", "run"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "main", back: "Entry function." },
        { front: "std::cout", back: "Standard output stream." },
        { front: "#include", back: "Include headers." },
      ],
    },
    {
      id: "c-plus-plus-m1-l4",
      title: "Compilation pipeline",
      summary: "Understand preprocessing, compilation, and linking.",
      keyPoints: ["Preprocess", "Compile", "Link"],
      practice: {
        prompt: "Describe the three steps in a comment.",
        starterCode: "// preprocess -> compile -> link",
        expected: "Mentions all steps.",
      },
      mcqs: [
        {
          question: "Which step links objects?",
          options: ["Linking", "Preprocessing", "Lexing"],
          answerIndex: 0,
        },
        {
          question: "Preprocessing handles?",
          options: ["#include", "CPU", "Memory"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Preprocess", back: "Handle macros and includes." },
        { front: "Compile", back: "Translate to object code." },
        { front: "Link", back: "Combine objects into executable." },
      ],
    },
    {
      id: "c-plus-plus-m1-l5",
      title: "Code style",
      summary: "Adopt consistent naming and formatting.",
      keyPoints: ["Readable code", "Consistent style", "Linting"],
      practice: {
        prompt: "Format a short C++ function with clear naming.",
        starterCode: "int add(int a,int b){return a+b;}",
        expected: "Readable formatting.",
      },
      mcqs: [
        {
          question: "Why follow style guides?",
          options: ["Readability", "Slower compile", "More bugs"],
          answerIndex: 0,
        },
        {
          question: "What improves readability?",
          options: ["Consistent spacing", "Random names", "No comments"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Style", back: "Consistent formatting rules." },
        { front: "Readability", back: "Easier to understand code." },
        { front: "Linting", back: "Automated style checks." },
      ],
    },
  ],
};

const courseSeeds: CourseSeed[] = [
  pythonCourse,
  javascriptCourse,
  javaCourse,
  csharpCourse,
  goCourse,
  sqlCourse,
  cppCourse,
];

export const courses = Object.fromEntries(
  courseSeeds.map((seed) => [seed.languageKey, buildCourse(seed)])
);
