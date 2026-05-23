export type Mcq = {
  question: string;
  options: string[];
  answerIndex: number;
};

export type Flashcard = {
  front: string;
  back: string;
};

export type PracticeCheck =
  | { type: "include"; value: string; message: string }
  | { type: "regex"; value: string; flags?: string; message: string }
  | { type: "minLength"; value: number; message: string };

export type LessonContent = {
  overview: string;
  keyPoints: string[];
  practice: {
    prompt: string;
    starter: string;
    expected: string;
    mustInclude?: string[];
    checks?: PracticeCheck[];
  };
  mcqs: Mcq[];
  flashcards: Flashcard[];
};

export type Lesson = {
  key: string;
  title: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  summary: string;
  content?: LessonContent;
};

export type Module = {
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lessons: Lesson[];
};

export type Language = {
  key: string;
  name: string;
  summary: string;
  topics: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  starterSnippet: string;
  sources: { title: string; url: string }[];
  modules: Module[];
};

const outlineSummary = "Outline lesson. Practice prompt generated automatically.";

const outlineLesson = (
  key: string,
  title: string,
  level: Lesson["level"]
): Lesson => ({
  key,
  title,
  duration: "20 min",
  level,
  summary: outlineSummary,
});

const detailedLesson = (
  key: string,
  title: string,
  level: Lesson["level"],
  summary: string,
  content: LessonContent
): Lesson => ({
  key,
  title,
  duration: "25 min",
  level,
  summary,
  content,
});

const makeOutlineLessons = (
  prefix: string,
  titles: string[],
  level: Lesson["level"]
) => titles.map((title, index) => outlineLesson(`${prefix}-${index + 1}`, title, level));

const autoSummary = "Auto lesson with practice and checks.";

const keywordTokenMap: { keyword: RegExp; tokens: string[] }[] = [
  { keyword: /loop|iteration|for|while/, tokens: ["for"] },
  { keyword: /function|method/, tokens: ["def", "function"] },
  { keyword: /class|object|oop/, tokens: ["class"] },
  { keyword: /list|array|vector/, tokens: ["[", "]"] },
  { keyword: /dictionary|map|hash/, tokens: ["{}"] },
  { keyword: /string|text/, tokens: ["\""] },
  { keyword: /sql|select|query/, tokens: ["SELECT"] },
];

const defaultTokensByLanguage: Record<string, string[]> = {
  python: ["def", "print"],
  javascript: ["function", "console.log"],
  java: ["class", "public static void"],
  "c-sharp": ["Console.WriteLine"],
  go: ["func", "fmt"],
  sql: ["SELECT"],
  "c-plus-plus": ["#include", "int main"],
  "operating-systems": ["echo", "ps"],
  networking: ["ping", "curl"],
};

const inferTokens = (title: string, languageKey: string) => {
  const tokens = new Set<string>();
  const lowerTitle = title.toLowerCase();

  for (const entry of keywordTokenMap) {
    if (entry.keyword.test(lowerTitle)) {
      entry.tokens.forEach((token) => tokens.add(token));
    }
  }

  const defaults = defaultTokensByLanguage[languageKey] ?? [];
  if (tokens.size === 0) {
    defaults.forEach((token) => tokens.add(token));
  }

  return Array.from(tokens);
};

const buildAutoContent = (
  languageKey: string,
  languageName: string,
  title: string,
  starterSnippet: string
): LessonContent => ({
  overview: `Step 1: Understand what ${title} solves in ${languageName}.\nStep 2: Review the syntax with a tiny example.\nStep 3: Complete the practice prompt and validate your output.`,
  keyPoints: [
    `Step 1: Identify where ${title} fits in real programs.`,
    `Step 2: Apply ${title} using ${languageName} syntax.`,
    "Step 3: Practice and verify the result.",
  ],
  practice: {
    prompt: `Write a short ${languageName} example that demonstrates ${title}.`,
    starter: starterSnippet,
    expected: "Provide a working solution.",
    mustInclude: inferTokens(title, languageKey),
  },
  mcqs: [
    {
      question: `Which statement best describes ${title}?`,
      options: [
        `It is a core ${languageName} concept.`,
        "It is a UI framework.",
        "It is a database engine.",
        "It is a build tool.",
      ],
      answerIndex: 0,
    },
    {
      question: `What is a good first step when practicing ${title}?`,
      options: [
        "Write a small example.",
        "Skip examples.",
        "Avoid testing.",
        "Ignore errors.",
      ],
      answerIndex: 0,
    },
  ],
  flashcards: [
    { front: title, back: `A core concept in ${languageName}.` },
    { front: "Practice", back: `Apply ${title} with a small example.` },
  ],
});

const buildAutoLesson = (
  languageKey: string,
  languageName: string,
  prefix: string,
  title: string,
  level: Lesson["level"],
  index: number,
  starterSnippet: string
): Lesson => ({
  key: `${prefix}-${index}`,
  title,
  duration: "25 min",
  level,
  summary: `Learn ${title.toLowerCase()} with guided practice.`,
  content: buildAutoContent(
    languageKey,
    languageName,
    title,
    starterSnippet
  ),
});

const makeAutoLessons = (
  languageKey: string,
  languageName: string,
  prefix: string,
  titles: string[],
  level: Lesson["level"],
  starterSnippet: string,
  startIndex = 1
) =>
  titles.map((title, index) =>
    buildAutoLesson(
      languageKey,
      languageName,
      prefix,
      title,
      level,
      startIndex + index,
      starterSnippet
    )
  );

const pythonStarterSnippet = "print(\"Hello CodeSpace\")";

const pythonEssentials: Lesson[] = [
  detailedLesson(
    "python-essentials-1",
    "Setup and first script",
    "Beginner",
    "Install Python and run your first script.",
    {
      overview:
        "Learn how to run Python files and use the interpreter for quick checks.",
      keyPoints: [
        "Python runs line by line.",
        "Use the interpreter for quick tests.",
        "Scripts are saved with .py extensions.",
      ],
      practice: {
        prompt: "Print a greeting and your name on separate lines.",
        starter: "print(\"Hello CodeSpace\")\nprint(\"Name: \")",
        expected: "Hello CodeSpace\nName: YourName",
      },
      mcqs: [
        {
          question: "Which extension is used for Python files?",
          options: [".python", ".py", ".pt", ".pys"],
          answerIndex: 1,
        },
        {
          question: "Which command runs a Python script in the terminal?",
          options: ["python file.py", "run file.py", "py run", "execute py"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Interpreter", back: "Interactive Python shell." },
        { front: ".py", back: "Standard Python file extension." },
      ],
    }
  ),
  detailedLesson(
    "python-essentials-2",
    "Variables and basic types",
    "Beginner",
    "Store values with clear names and inspect types.",
    {
      overview:
        "Use variables to store numbers, strings, and booleans without type declarations.",
      keyPoints: [
        "Python is dynamically typed.",
        "Use type() to inspect values.",
        "Names should be descriptive.",
      ],
      practice: {
        prompt: "Create variables for name, age, and is_student then print them.",
        starter: "name = \"Ada\"\nage = 20\nis_student = True",
        expected: "Ada\n20\nTrue",
      },
      mcqs: [
        {
          question: "Which value is a boolean?",
          options: ["True", "\"True\"", "1", "yes"],
          answerIndex: 0,
        },
        {
          question: "Which function shows a value's type?",
          options: ["typeof", "type", "class", "kind"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Dynamic typing", back: "Types are checked at runtime." },
        { front: "Boolean", back: "True or False values." },
      ],
    }
  ),
  detailedLesson(
    "python-essentials-3",
    "Strings and formatting",
    "Beginner",
    "Work with text and format output cleanly.",
    {
      overview:
        "Combine strings, slice text, and format output with f-strings.",
      keyPoints: [
        "Use f-strings for readable output.",
        "Strings are indexed from 0.",
        "Common methods include .lower() and .split().",
      ],
      practice: {
        prompt: "Format a message: 'Hello, <name> - score: <score>'",
        starter: "name = \"Kai\"\nscore = 92",
        expected: "Hello, Kai - score: 92",
      },
      mcqs: [
        {
          question: "Which prefix creates an f-string?",
          options: ["f", "s", "format", "str"],
          answerIndex: 0,
        },
        {
          question: "What is the first index in a Python string?",
          options: ["1", "0", "-1", "None"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "f-string", back: "String with inline expressions." },
        { front: "Index 0", back: "First position in sequences." },
      ],
    }
  ),
  detailedLesson(
    "python-essentials-4",
    "Numbers and math",
    "Beginner",
    "Use integers, floats, and math helpers.",
    {
      overview:
        "Practice arithmetic, rounding, and integer division in Python.",
      keyPoints: [
        "Use // for integer division.",
        "Use ** for exponents.",
        "import math for advanced functions.",
      ],
      practice: {
        prompt: "Calculate the average of 3 numbers and round to 2 decimals.",
        starter: "nums = [90, 84, 96]",
        expected: "90.0",
      },
      mcqs: [
        {
          question: "Which operator is exponentiation?",
          options: ["^", "**", "//", "%"],
          answerIndex: 1,
        },
        {
          question: "What does // do?",
          options: ["Modulo", "Integer division", "Power", "Floor"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Integer division", back: "Division without remainder." },
        { front: "math module", back: "Standard math utilities." },
      ],
    }
  ),
  detailedLesson(
    "python-essentials-5",
    "Lists and indexing",
    "Beginner",
    "Store ordered data and access items by index.",
    {
      overview:
        "Create lists, access items, and loop through collections.",
      keyPoints: [
        "Lists are mutable.",
        "Use append() to add items.",
        "Use len() to check size.",
      ],
      practice: {
        prompt: "Create a list of 3 tasks and print the last one.",
        starter: "tasks = [\"Read\", \"Code\", \"Test\"]",
        expected: "Test",
      },
      mcqs: [
        {
          question: "How do you add an item to a list?",
          options: ["add", "append", "push", "insert"],
          answerIndex: 1,
        },
        {
          question: "Which list index gives the last item?",
          options: ["0", "1", "-1", "len(list)"],
          answerIndex: 2,
        },
      ],
      flashcards: [
        { front: "List", back: "Ordered, mutable collection." },
        { front: "append", back: "Add item to end of list." },
      ],
    }
  ),
  ...makeAutoLessons(
    "python",
    "Python",
    "python-essentials",
    [
      "Tuples and immutability",
      "Dictionaries basics",
      "Sets and membership",
      "Input and output",
      "Style and linting (PEP 8)",
    ],
    "Beginner",
    pythonStarterSnippet,
    6
  ),
];

const pythonControlLessons = makeAutoLessons(
  "python",
  "Python",
  "python-control",
  [
    "Boolean logic",
    "If and elif",
    "For loops",
    "While loops",
    "Range and enumerate",
    "Loop control",
    "Comprehensions",
    "Match statements",
    "Try and except",
    "Context managers",
  ],
  "Beginner",
  pythonStarterSnippet
);

const pythonFunctionLessons = makeAutoLessons(
  "python",
  "Python",
  "python-functions",
  [
    "Defining functions",
    "Parameters and defaults",
    "Return values",
    "Scope and closures",
    "Lambda functions",
    "Modules and imports",
    "Packages",
    "Iterators",
    "Generators",
    "Docstrings",
  ],
  "Beginner",
  pythonStarterSnippet
);

const pythonDataLessons = makeAutoLessons(
  "python",
  "Python",
  "python-data",
  [
    "Reading files",
    "Writing files",
    "JSON basics",
    "CSV parsing",
    "Datetime module",
    "Pathlib and OS",
    "HTTP requests",
    "Async basics",
    "Logging",
    "Error patterns",
  ],
  "Intermediate",
  pythonStarterSnippet
);

const pythonOopLessons = makeAutoLessons(
  "python",
  "Python",
  "python-oop",
  [
    "Classes and objects",
    "Methods and attributes",
    "Inheritance",
    "Composition",
    "Dunder methods",
    "Dataclasses",
    "Type hints",
    "Testing with unittest",
    "Dependency management",
    "Packaging",
  ],
  "Intermediate",
  pythonStarterSnippet
);

const pythonAppliedLessons = makeAutoLessons(
  "python",
  "Python",
  "python-applied",
  [
    "CLI apps",
    "REST API clients",
    "Automation scripts",
    "Data analysis intro",
    "Visualization basics",
    "Concurrency overview",
    "Performance tips",
    "Deployment basics",
    "Project structure",
    "Capstone build",
  ],
  "Intermediate",
  pythonStarterSnippet
);

const javascriptEssentials: Lesson[] = [
  detailedLesson(
    "javascript-essentials-1",
    "Setup and console output",
    "Beginner",
    "Run JavaScript locally and print values with console.log.",
    {
      overview: "Learn where JavaScript runs and how to log output.",
      keyPoints: [
        "JavaScript runs in browsers and Node.js.",
        "console.log prints to the console.",
        "Files often use .js extension.",
      ],
      practice: {
        prompt: "Log a welcome message and today's date.",
        starter: "const today = new Date();",
        expected: "Welcome message and a date string.",
      },
      mcqs: [
        {
          question: "Which API prints to the console?",
          options: ["print", "log", "console.log", "alert"],
          answerIndex: 2,
        },
        {
          question: "Which extension is common for JavaScript files?",
          options: [".js", ".jsx", ".json", ".jav"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Node.js", back: "JavaScript runtime outside the browser." },
        { front: "console.log", back: "Prints to console output." },
      ],
    }
  ),
  detailedLesson(
    "javascript-essentials-2",
    "Variables and types",
    "Beginner",
    "Use let and const to store values.",
    {
      overview:
        "Understand let, const, and the main JavaScript data types.",
      keyPoints: [
        "Use const for values that do not change.",
        "Use let for values that change.",
        "Types include string, number, boolean, object.",
      ],
      practice: {
        prompt: "Create name, score, and isActive variables.",
        starter: "const name = \"Asha\";",
        expected: "Variables declared with proper types.",
      },
      mcqs: [
        {
          question: "Which keyword declares a constant?",
          options: ["var", "let", "const", "static"],
          answerIndex: 2,
        },
        {
          question: "What type is []?",
          options: ["array", "object", "list", "set"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "const", back: "Block-scoped, read-only binding." },
        { front: "let", back: "Block-scoped, re-assignable binding." },
      ],
    }
  ),
  detailedLesson(
    "javascript-essentials-3",
    "Strings and template literals",
    "Beginner",
    "Build readable messages with template literals.",
    {
      overview:
        "Use backticks and ${} to embed expressions inside strings.",
      keyPoints: [
        "Template literals use backticks.",
        "${} injects expressions.",
        "Strings have helpful methods like .slice().",
      ],
      practice: {
        prompt: "Create a greeting using name and score variables.",
        starter: "const name = \"Asha\";\nconst score = 88;",
        expected: "Hello Asha, score: 88",
      },
      mcqs: [
        {
          question: "Which symbol starts a template literal?",
          options: ["'", "\"", "`", "#"],
          answerIndex: 2,
        },
        {
          question: "How do you embed an expression?",
          options: ["${}", "()", "[]", "<>"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Template literal", back: "String with ${} expressions." },
        { front: "slice", back: "Extracts part of a string." },
      ],
    }
  ),
  detailedLesson(
    "javascript-essentials-4",
    "Numbers and math",
    "Beginner",
    "Perform calculations and use Math utilities.",
    {
      overview: "Practice numeric operations and rounding.",
      keyPoints: [
        "Numbers are floating-point.",
        "Math.round rounds values.",
        "Use Math.random for randomness.",
      ],
      practice: {
        prompt: "Calculate the average of 3 numbers and round it.",
        starter: "const nums = [10, 12, 15];",
        expected: "Average value rounded.",
      },
      mcqs: [
        {
          question: "Which object provides math helpers?",
          options: ["Number", "Math", "Calc", "Float"],
          answerIndex: 1,
        },
        {
          question: "Which method rounds to nearest integer?",
          options: ["Math.floor", "Math.ceil", "Math.round", "Math.abs"],
          answerIndex: 2,
        },
      ],
      flashcards: [
        { front: "Math.random", back: "Generates a number between 0 and 1." },
        { front: "Math.round", back: "Rounds to nearest integer." },
      ],
    }
  ),
  detailedLesson(
    "javascript-essentials-5",
    "Arrays and indexing",
    "Beginner",
    "Store ordered values and use array methods.",
    {
      overview: "Create arrays, access items, and use push/pop.",
      keyPoints: [
        "Arrays are zero-indexed.",
        "push adds to the end.",
        "length shows array size.",
      ],
      practice: {
        prompt: "Create a list of 3 tasks and remove the last one.",
        starter: "const tasks = [\"Read\", \"Build\", \"Ship\"];",
        expected: "Array with last item removed.",
      },
      mcqs: [
        {
          question: "Which method adds an item to the end?",
          options: ["push", "pop", "shift", "slice"],
          answerIndex: 0,
        },
        {
          question: "Which index points to the first item?",
          options: ["1", "0", "-1", "length"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Array", back: "Ordered collection of items." },
        { front: "push", back: "Add to end of array." },
      ],
    }
  ),
  outlineLesson("javascript-essentials-6", "Objects and properties", "Beginner"),
  outlineLesson("javascript-essentials-7", "Functions and parameters", "Beginner"),
  outlineLesson("javascript-essentials-8", "Conditionals", "Beginner"),
  outlineLesson("javascript-essentials-9", "Loops", "Beginner"),
  outlineLesson("javascript-essentials-10", "Modules and imports", "Beginner"),
];

const javaEssentials: Lesson[] = [
  detailedLesson(
    "java-essentials-1",
    "Setup and first program",
    "Beginner",
    "Compile and run a basic Java program.",
    {
      overview: "Learn the Java file structure and main method.",
      keyPoints: [
        "Java files use .java extension.",
        "main() is the entry point.",
        "javac compiles source code.",
      ],
      practice: {
        prompt: "Print a greeting from a Main class.",
        starter: "public class Main {\n  public static void main(String[] args) {\n  }\n}",
        expected: "Console prints a greeting.",
      },
      mcqs: [
        {
          question: "What is the entry point of a Java app?",
          options: ["start()", "main()", "run()", "init()"],
          answerIndex: 1,
        },
        {
          question: "Which command compiles Java code?",
          options: ["java", "javac", "javadoc", "jvm"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "JDK", back: "Java Development Kit." },
        { front: "javac", back: "Java compiler command." },
      ],
    }
  ),
  detailedLesson(
    "java-essentials-2",
    "Variables and types",
    "Beginner",
    "Declare strongly typed variables.",
    {
      overview: "Use int, double, boolean, and String types.",
      keyPoints: [
        "Java is statically typed.",
        "Use String for text.",
        "Use camelCase naming.",
      ],
      practice: {
        prompt: "Create variables for name, age, and isActive.",
        starter: "String name = \"Neo\";\nint age = 25;\nboolean isActive = true;",
        expected: "Variables compile and print values.",
      },
      mcqs: [
        {
          question: "Which type stores whole numbers?",
          options: ["double", "int", "String", "boolean"],
          answerIndex: 1,
        },
        {
          question: "What type stores text?",
          options: ["char", "String", "text", "word"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Static typing", back: "Type set at compile time." },
        { front: "String", back: "Immutable text object." },
      ],
    }
  ),
  detailedLesson(
    "java-essentials-3",
    "Strings and input",
    "Beginner",
    "Concatenate strings and read user input.",
    {
      overview: "Use + for concatenation and Scanner for input.",
      keyPoints: [
        "Strings are immutable.",
        "Scanner reads from System.in.",
        "Use .equals for comparison.",
      ],
      practice: {
        prompt: "Ask for a name and print a greeting.",
        starter: "// Use Scanner to read input",
        expected: "Program prints Hello <name>.",
      },
      mcqs: [
        {
          question: "Which class reads input from the console?",
          options: ["Input", "Reader", "Scanner", "Stream"],
          answerIndex: 2,
        },
        {
          question: "Which method compares strings?",
          options: ["==", "equals", "compare", "match"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Scanner", back: "Reads input from System.in." },
        { front: ".equals", back: "Compares String values." },
      ],
    }
  ),
  detailedLesson(
    "java-essentials-4",
    "Conditionals",
    "Beginner",
    "Use if/else to branch logic.",
    {
      overview: "Write conditional logic for decisions.",
      keyPoints: [
        "if/else handles branching.",
        "Use boolean expressions.",
        "switch is useful for many cases.",
      ],
      practice: {
        prompt: "Check if a score is passing (>= 60).",
        starter: "int score = 72;",
        expected: "Program prints Passing or Try again.",
      },
      mcqs: [
        {
          question: "Which keyword adds an alternate branch?",
          options: ["elif", "else", "otherwise", "unless"],
          answerIndex: 1,
        },
        {
          question: "Which type works in if conditions?",
          options: ["int", "String", "boolean", "double"],
          answerIndex: 2,
        },
      ],
      flashcards: [
        { front: "if/else", back: "Branching statements." },
        { front: "switch", back: "Multi-branch selection." },
      ],
    }
  ),
  detailedLesson(
    "java-essentials-5",
    "Loops",
    "Beginner",
    "Repeat actions using for and while loops.",
    {
      overview: "Use loops to iterate through values and arrays.",
      keyPoints: [
        "for loops for counted iterations.",
        "while loops for condition-based.",
        "enhanced for loops over arrays.",
      ],
      practice: {
        prompt: "Print numbers 1 to 5 using a for loop.",
        starter: "for (int i = 1; i <= 5; i++) { }",
        expected: "1 2 3 4 5",
      },
      mcqs: [
        {
          question: "Which loop is best for arrays?",
          options: ["do/while", "enhanced for", "switch", "break"],
          answerIndex: 1,
        },
        {
          question: "Which keyword exits a loop early?",
          options: ["exit", "stop", "break", "end"],
          answerIndex: 2,
        },
      ],
      flashcards: [
        { front: "for loop", back: "Loop with counter." },
        { front: "break", back: "Exit current loop." },
      ],
    }
  ),
  outlineLesson("java-essentials-6", "Methods", "Beginner"),
  outlineLesson("java-essentials-7", "Arrays", "Beginner"),
  outlineLesson("java-essentials-8", "Packages and imports", "Beginner"),
  outlineLesson("java-essentials-9", "Objects and classes", "Beginner"),
  outlineLesson("java-essentials-10", "Intro project", "Beginner"),
];

const csharpEssentials: Lesson[] = [
  detailedLesson(
    "csharp-essentials-1",
    "Setup and program structure",
    "Beginner",
    "Run a simple C# program with .NET.",
    {
      overview: "Learn the Program class and top-level statements.",
      keyPoints: [
        "dotnet run executes the app.",
        "Console.WriteLine outputs text.",
        "C# uses .cs files.",
      ],
      practice: {
        prompt: "Print a greeting and your name using Console.WriteLine.",
        starter: "Console.WriteLine(\"Hello CodeSpace\");",
        expected: "Hello CodeSpace and name output.",
      },
      mcqs: [
        {
          question: "Which command runs a .NET app?",
          options: ["dotnet run", "csharp run", "cs run", "net run"],
          answerIndex: 0,
        },
        {
          question: "Which method prints text?",
          options: ["Console.WriteLine", "Console.Print", "System.Out", "Print"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "dotnet", back: "CLI for .NET tooling." },
        { front: "Console", back: "Standard input/output API." },
      ],
    }
  ),
  detailedLesson(
    "csharp-essentials-2",
    "Variables and types",
    "Beginner",
    "Use strong types with var, int, string.",
    {
      overview: "Declare variables and understand basic types.",
      keyPoints: [
        "C# is statically typed.",
        "var infers types.",
        "Use string for text.",
      ],
      practice: {
        prompt: "Create name, age, and isStudent variables.",
        starter: "string name = \"Ria\";\nint age = 22;\nbool isStudent = true;",
        expected: "Variables declared correctly.",
      },
      mcqs: [
        {
          question: "Which keyword infers the type?",
          options: ["var", "let", "auto", "dynamic"],
          answerIndex: 0,
        },
        {
          question: "Which type stores true/false?",
          options: ["bool", "boolean", "bit", "flag"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "var", back: "Type inference in C#." },
        { front: "bool", back: "Boolean type in C#." },
      ],
    }
  ),
  detailedLesson(
    "csharp-essentials-3",
    "Strings and interpolation",
    "Beginner",
    "Build readable strings with interpolation.",
    {
      overview: "Use $ to enable string interpolation.",
      keyPoints: [
        "Prefix with $ for interpolation.",
        "Use string methods like ToUpper.",
        "Strings are immutable.",
      ],
      practice: {
        prompt: "Create a message using name and score variables.",
        starter: "string name = \"Ria\";\nint score = 90;",
        expected: "Message includes name and score.",
      },
      mcqs: [
        {
          question: "Which symbol enables interpolation?",
          options: ["$", "@", "#", "%"],
          answerIndex: 0,
        },
        {
          question: "Which method makes text uppercase?",
          options: ["Upper", "ToUpper", "Cap", "UpperCase"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "$", back: "String interpolation prefix." },
        { front: "Immutable", back: "Cannot be changed in place." },
      ],
    }
  ),
  detailedLesson(
    "csharp-essentials-4",
    "Conditionals",
    "Beginner",
    "Branch logic using if/else and switch.",
    {
      overview: "Use if/else or switch to handle decisions.",
      keyPoints: [
        "if/else handles branching.",
        "switch is good for discrete values.",
        "Use boolean expressions.",
      ],
      practice: {
        prompt: "Check if a number is even or odd.",
        starter: "int value = 7;",
        expected: "Print Even or Odd.",
      },
      mcqs: [
        {
          question: "Which keyword adds another branch?",
          options: ["else", "elif", "case", "next"],
          answerIndex: 0,
        },
        {
          question: "Which statement handles multiple cases?",
          options: ["switch", "loop", "try", "using"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "if", back: "Conditional statement." },
        { front: "switch", back: "Multi-branch selection." },
      ],
    }
  ),
  detailedLesson(
    "csharp-essentials-5",
    "Lists and arrays",
    "Beginner",
    "Store ordered collections with arrays and List<T>.",
    {
      overview: "Use arrays for fixed-size data and List<T> for dynamic lists.",
      keyPoints: [
        "Arrays have fixed length.",
        "List<T> can grow.",
        "Use Count to get list size.",
      ],
      practice: {
        prompt: "Create a List<string> of tasks and add one more.",
        starter: "var tasks = new List<string> { \"Read\", \"Code\" };",
        expected: "List has three items.",
      },
      mcqs: [
        {
          question: "Which type grows dynamically?",
          options: ["array", "List<T>", "tuple", "record"],
          answerIndex: 1,
        },
        {
          question: "Which property gets List size?",
          options: ["Length", "Count", "Size", "Capacity"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "List<T>", back: "Dynamic generic list." },
        { front: "Count", back: "Number of items in list." },
      ],
    }
  ),
  outlineLesson("csharp-essentials-6", "Methods", "Beginner"),
  outlineLesson("csharp-essentials-7", "Classes and objects", "Beginner"),
  outlineLesson("csharp-essentials-8", "Namespaces", "Beginner"),
  outlineLesson("csharp-essentials-9", "Error handling", "Beginner"),
  outlineLesson("csharp-essentials-10", "Intro project", "Beginner"),
];

const goEssentials: Lesson[] = [
  detailedLesson(
    "go-essentials-1",
    "Setup and hello",
    "Beginner",
    "Run Go with a simple hello program.",
    {
      overview: "Use the go tool to run your first program.",
      keyPoints: [
        "Go uses package main.",
        "func main is entry point.",
        "go run executes files.",
      ],
      practice: {
        prompt: "Print a greeting and your favorite language.",
        starter: "package main\n\nimport \"fmt\"\n\nfunc main() { }",
        expected: "Greeting printed in console.",
      },
      mcqs: [
        {
          question: "Which package is required for a runnable program?",
          options: ["fmt", "main", "core", "go"],
          answerIndex: 1,
        },
        {
          question: "Which command runs a Go file?",
          options: ["go run", "go exec", "go start", "go build"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "package main", back: "Executable Go program package." },
        { front: "fmt", back: "Formatting and printing package." },
      ],
    }
  ),
  detailedLesson(
    "go-essentials-2",
    "Variables and constants",
    "Beginner",
    "Use var and := for quick declarations.",
    {
      overview: "Learn var, const, and short declarations.",
      keyPoints: [
        "var declares variables.",
        ":= infers types.",
        "const values do not change.",
      ],
      practice: {
        prompt: "Declare a name, age, and active flag.",
        starter: "name := \"Ira\"\nage := 28\nactive := true",
        expected: "Variables declared and printed.",
      },
      mcqs: [
        {
          question: "Which operator infers type?",
          options: [":=", "=", "::", "->"],
          answerIndex: 0,
        },
        {
          question: "Which keyword declares constants?",
          options: ["const", "let", "static", "final"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: ":=", back: "Short variable declaration." },
        { front: "const", back: "Immutable value." },
      ],
    }
  ),
  detailedLesson(
    "go-essentials-3",
    "Functions and multiple returns",
    "Beginner",
    "Write functions that return more than one value.",
    {
      overview: "Go functions can return multiple values and named results.",
      keyPoints: [
        "Functions start with func.",
        "Multiple return values are common.",
        "Return types appear after parameters.",
      ],
      practice: {
        prompt: "Write a function that returns sum and difference.",
        starter: "func calc(a, b int) (int, int) { }",
        expected: "Function returns sum and difference.",
      },
      mcqs: [
        {
          question: "Which keyword defines a function?",
          options: ["func", "function", "def", "fn"],
          answerIndex: 0,
        },
        {
          question: "Can Go return multiple values?",
          options: ["No", "Yes"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Multiple returns", back: "Function returns more than one value." },
        { front: "Named results", back: "Return values with names." },
      ],
    }
  ),
  detailedLesson(
    "go-essentials-4",
    "Arrays and slices",
    "Beginner",
    "Use slices for dynamic sequences.",
    {
      overview: "Slices are flexible views over arrays.",
      keyPoints: [
        "Arrays have fixed length.",
        "Slices can grow.",
        "append adds items to slices.",
      ],
      practice: {
        prompt: "Create a slice of tasks and append one.",
        starter: "tasks := []string{\"Read\", \"Code\"}",
        expected: "Slice contains three tasks.",
      },
      mcqs: [
        {
          question: "Which helper adds to a slice?",
          options: ["append", "push", "add", "insert"],
          answerIndex: 0,
        },
        {
          question: "Which is dynamic: array or slice?",
          options: ["array", "slice"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Slice", back: "Dynamic view into an array." },
        { front: "append", back: "Adds items to a slice." },
      ],
    }
  ),
  detailedLesson(
    "go-essentials-5",
    "Maps",
    "Beginner",
    "Use maps for key-value data.",
    {
      overview: "Maps store key-value pairs with fast lookups.",
      keyPoints: [
        "Maps use key types.",
        "Use make to initialize.",
        "Check existence with comma ok.",
      ],
      practice: {
        prompt: "Create a map of names to scores and print one score.",
        starter: "scores := map[string]int{\"Asha\": 90}",
        expected: "Print 90.",
      },
      mcqs: [
        {
          question: "Which function initializes a map?",
          options: ["new", "make", "map", "alloc"],
          answerIndex: 1,
        },
        {
          question: "Maps store data as?",
          options: ["lists", "key-value", "tuples", "arrays"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Map", back: "Key-value collection in Go." },
        { front: "comma ok", back: "Checks if key exists." },
      ],
    }
  ),
  outlineLesson("go-essentials-6", "Structs", "Beginner"),
  outlineLesson("go-essentials-7", "Pointers", "Beginner"),
  outlineLesson("go-essentials-8", "Control flow", "Beginner"),
  outlineLesson("go-essentials-9", "Packages", "Beginner"),
  outlineLesson("go-essentials-10", "Intro project", "Beginner"),
];

const sqlEssentials: Lesson[] = [
  detailedLesson(
    "sql-essentials-1",
    "Databases and tables",
    "Beginner",
    "Understand tables, rows, and columns.",
    {
      overview: "Learn relational data basics and table structure.",
      keyPoints: [
        "Tables store rows and columns.",
        "Columns have data types.",
        "Primary keys uniquely identify rows.",
      ],
      practice: {
        prompt: "Create a table named students with id and name columns.",
        starter: "CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name TEXT\n);",
        expected: "Table created successfully.",
      },
      mcqs: [
        {
          question: "What uniquely identifies a row?",
          options: ["index", "primary key", "view", "join"],
          answerIndex: 1,
        },
        {
          question: "Which object stores data?",
          options: ["table", "view", "index", "schema"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "Primary key", back: "Unique row identifier." },
        { front: "Column", back: "Named field in a table." },
      ],
    }
  ),
  detailedLesson(
    "sql-essentials-2",
    "SELECT basics",
    "Beginner",
    "Retrieve data from a table.",
    {
      overview: "Use SELECT to pick columns and rows.",
      keyPoints: [
        "SELECT chooses columns.",
        "FROM specifies the table.",
        "Use * for all columns.",
      ],
      practice: {
        prompt: "Select all rows from a students table.",
        starter: "SELECT * FROM students;",
        expected: "All rows displayed.",
      },
      mcqs: [
        {
          question: "Which clause specifies the table?",
          options: ["FROM", "WHERE", "GROUP BY", "ORDER"],
          answerIndex: 0,
        },
        {
          question: "What does * mean in SELECT?",
          options: ["All rows", "All columns", "Count", "Alias"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "SELECT", back: "Query data from tables." },
        { front: "FROM", back: "Choose the data source." },
      ],
    }
  ),
  detailedLesson(
    "sql-essentials-3",
    "Filtering with WHERE",
    "Beginner",
    "Filter rows using conditions.",
    {
      overview: "Use WHERE to filter results by conditions.",
      keyPoints: [
        "Use comparison operators.",
        "Combine with AND/OR.",
        "NULL needs IS NULL.",
      ],
      practice: {
        prompt: "Select students with score >= 80.",
        starter: "SELECT * FROM students WHERE score >= 80;",
        expected: "Only matching rows returned.",
      },
      mcqs: [
        {
          question: "Which keyword filters rows?",
          options: ["WHERE", "FROM", "ORDER", "GROUP"],
          answerIndex: 0,
        },
        {
          question: "How do you check for NULL?",
          options: ["= NULL", "IS NULL", "NULL()", "EMPTY"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "WHERE", back: "Filters rows by conditions." },
        { front: "IS NULL", back: "Checks missing values." },
      ],
    }
  ),
  detailedLesson(
    "sql-essentials-4",
    "Insert and update",
    "Beginner",
    "Add and modify records.",
    {
      overview: "Use INSERT and UPDATE to change data.",
      keyPoints: [
        "INSERT adds new rows.",
        "UPDATE modifies existing rows.",
        "Always use WHERE with UPDATE.",
      ],
      practice: {
        prompt: "Insert a new student row.",
        starter: "INSERT INTO students (id, name) VALUES (1, 'Ria');",
        expected: "Row inserted.",
      },
      mcqs: [
        {
          question: "Which statement adds rows?",
          options: ["INSERT", "UPDATE", "DELETE", "SELECT"],
          answerIndex: 0,
        },
        {
          question: "Which clause should UPDATE include?",
          options: ["WHERE", "FROM", "GROUP", "ORDER"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "INSERT", back: "Add new rows." },
        { front: "UPDATE", back: "Modify rows." },
      ],
    }
  ),
  detailedLesson(
    "sql-essentials-5",
    "Join basics",
    "Beginner",
    "Combine rows from multiple tables.",
    {
      overview: "Use JOIN to relate tables by keys.",
      keyPoints: [
        "INNER JOIN returns matches.",
        "LEFT JOIN keeps left rows.",
        "Join on key columns.",
      ],
      practice: {
        prompt: "Join students with enrollments on student_id.",
        starter: "SELECT * FROM students s INNER JOIN enrollments e ON s.id = e.student_id;",
        expected: "Combined rows returned.",
      },
      mcqs: [
        {
          question: "Which join keeps all left rows?",
          options: ["INNER", "LEFT", "RIGHT", "FULL"],
          answerIndex: 1,
        },
        {
          question: "JOIN uses which columns?",
          options: ["indexes", "keys", "aliases", "views"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "INNER JOIN", back: "Rows that match on both tables." },
        { front: "LEFT JOIN", back: "All left rows plus matches." },
      ],
    }
  ),
  outlineLesson("sql-essentials-6", "Sorting results", "Beginner"),
  outlineLesson("sql-essentials-7", "Limit and offset", "Beginner"),
  outlineLesson("sql-essentials-8", "Aliases", "Beginner"),
  outlineLesson("sql-essentials-9", "NULL handling", "Beginner"),
  outlineLesson("sql-essentials-10", "Comments and formatting", "Beginner"),
];

const cppEssentials: Lesson[] = [
  detailedLesson(
    "cpp-essentials-1",
    "Setup and hello",
    "Beginner",
    "Compile and run a C++ program.",
    {
      overview: "Use a compiler to build and run a simple program.",
      keyPoints: [
        "C++ uses .cpp files.",
        "main() is entry point.",
        "g++ or clang++ compiles code.",
      ],
      practice: {
        prompt: "Print a greeting using std::cout.",
        starter: "#include <iostream>\nint main() { }",
        expected: "Greeting printed to stdout.",
      },
      mcqs: [
        {
          question: "Which function is the entry point?",
          options: ["start", "main", "run", "init"],
          answerIndex: 1,
        },
        {
          question: "Which header provides std::cout?",
          options: ["<stdio.h>", "<iostream>", "<string>", "<vector>"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "std::cout", back: "Standard output stream." },
        { front: ".cpp", back: "C++ source file extension." },
      ],
    }
  ),
  detailedLesson(
    "cpp-essentials-2",
    "Variables and types",
    "Beginner",
    "Use int, double, and std::string.",
    {
      overview: "Declare typed variables and initialize them.",
      keyPoints: [
        "C++ is statically typed.",
        "Use std::string for text.",
        "Prefer initialization at declaration.",
      ],
      practice: {
        prompt: "Create name and score variables, then print them.",
        starter: "#include <string>\nstd::string name = \"Mira\";\nint score = 95;",
        expected: "Outputs name and score.",
      },
      mcqs: [
        {
          question: "Which type stores text?",
          options: ["char", "std::string", "text", "wstring"],
          answerIndex: 1,
        },
        {
          question: "Which keyword declares constants?",
          options: ["const", "final", "static", "let"],
          answerIndex: 0,
        },
      ],
      flashcards: [
        { front: "const", back: "Read-only variable." },
        { front: "std::string", back: "Standard string type." },
      ],
    }
  ),
  detailedLesson(
    "cpp-essentials-3",
    "Control flow",
    "Beginner",
    "Use if/else and loops.",
    {
      overview: "Write conditionals and repeat logic with loops.",
      keyPoints: [
        "if/else handles branching.",
        "for and while loops repeat work.",
        "Use break to exit a loop.",
      ],
      practice: {
        prompt: "Print numbers 1 to 5 with a for loop.",
        starter: "for (int i = 1; i <= 5; i++) { }",
        expected: "1 2 3 4 5",
      },
      mcqs: [
        {
          question: "Which loop runs a fixed number of times?",
          options: ["for", "while", "do", "switch"],
          answerIndex: 0,
        },
        {
          question: "Which keyword exits a loop?",
          options: ["stop", "break", "exit", "return"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "for", back: "Counted loop." },
        { front: "break", back: "Exit loop early." },
      ],
    }
  ),
  detailedLesson(
    "cpp-essentials-4",
    "Functions",
    "Beginner",
    "Define reusable functions with parameters.",
    {
      overview: "Create functions to reuse logic and return values.",
      keyPoints: [
        "Functions have return types.",
        "Parameters pass inputs.",
        "Use prototypes for order.",
      ],
      practice: {
        prompt: "Write a function that adds two numbers.",
        starter: "int add(int a, int b) { }",
        expected: "Function returns sum.",
      },
      mcqs: [
        {
          question: "Which part defines the return type?",
          options: ["Before function name", "After parameters", "Inside braces", "None"],
          answerIndex: 0,
        },
        {
          question: "What is a function prototype used for?",
          options: ["Memory", "Ordering", "Loops", "Variables"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "Prototype", back: "Function declaration before definition." },
        { front: "Return type", back: "Type returned by a function." },
      ],
    }
  ),
  detailedLesson(
    "cpp-essentials-5",
    "Vectors and strings",
    "Beginner",
    "Use std::vector and std::string for collections and text.",
    {
      overview: "Vectors grow dynamically and store elements safely.",
      keyPoints: [
        "std::vector is dynamic.",
        "Use .push_back to add items.",
        "Use .size for length.",
      ],
      practice: {
        prompt: "Store 3 numbers in a vector and print the last one.",
        starter: "#include <vector>\nstd::vector<int> nums = {1, 2, 3};",
        expected: "Prints 3.",
      },
      mcqs: [
        {
          question: "Which method adds to vector?",
          options: ["add", "push_back", "append", "insert"],
          answerIndex: 1,
        },
        {
          question: "Which method returns vector size?",
          options: ["length", "size", "count", "total"],
          answerIndex: 1,
        },
      ],
      flashcards: [
        { front: "std::vector", back: "Dynamic array container." },
        { front: "push_back", back: "Append to vector." },
      ],
    }
  ),
  outlineLesson("cpp-essentials-6", "Input and output", "Beginner"),
  outlineLesson("cpp-essentials-7", "Namespaces", "Beginner"),
  outlineLesson("cpp-essentials-8", "Headers and compilation", "Beginner"),
  outlineLesson("cpp-essentials-9", "Arrays and pointers", "Beginner"),
  outlineLesson("cpp-essentials-10", "Intro project", "Beginner"),
];

const osEssentials = makeOutlineLessons(
  "os-essentials",
  [
    "What is an operating system",
    "Kernel vs user space",
    "System calls overview",
    "Processes and threads basics",
    "Scheduling overview",
    "Inter-process communication",
    "File systems overview",
    "Devices and drivers",
    "Boot process",
    "Virtualization basics",
  ],
  "Beginner"
);

const osProcessLessons = makeOutlineLessons(
  "os-process",
  [
    "Process lifecycle",
    "Context switching",
    "Schedulers",
    "Thread models",
    "Synchronization primitives",
    "Deadlocks",
    "Signals",
    "Job control",
    "Priority and fairness",
    "Process monitoring",
  ],
  "Beginner"
);

const osMemoryLessons = makeOutlineLessons(
  "os-memory",
  [
    "Virtual memory",
    "Paging",
    "Segmentation",
    "Page tables",
    "TLB",
    "Memory allocation",
    "Swapping",
    "Memory protection",
    "Copy-on-write",
    "Memory diagnostics",
  ],
  "Intermediate"
);

const osFileLessons = makeOutlineLessons(
  "os-files",
  [
    "Inodes and metadata",
    "Directories and paths",
    "File permissions",
    "Mounting",
    "Journaling",
    "File buffering",
    "Disk scheduling",
    "RAID basics",
    "SSD vs HDD",
    "Backup strategies",
  ],
  "Intermediate"
);

const osConcurrencyLessons = makeOutlineLessons(
  "os-concurrency",
  [
    "Pipes",
    "Message queues",
    "Shared memory",
    "Semaphores",
    "Mutexes",
    "Condition variables",
    "Sockets for IPC",
    "Concurrency patterns",
    "Race conditions",
    "Testing concurrency",
  ],
  "Intermediate"
);

const osOpsLessons = makeOutlineLessons(
  "os-ops",
  [
    "Bootloaders",
    "Kernel modules",
    "System logging",
    "Performance profiling",
    "Resource limits",
    "Containers",
    "Security hardening",
    "Monitoring and alerting",
    "Service management",
    "Capstone troubleshooting",
  ],
  "Advanced"
);

const networkEssentials = makeOutlineLessons(
  "network-essentials",
  [
    "Network layers",
    "OSI vs TCP/IP",
    "IP addressing",
    "Subnetting",
    "Routing basics",
    "ARP",
    "ICMP",
    "Ethernet basics",
    "Wireless basics",
    "Network tools overview",
  ],
  "Beginner"
);

const networkTransport = makeOutlineLessons(
  "network-transport",
  [
    "TCP vs UDP",
    "TCP handshake",
    "Flow control",
    "Congestion control",
    "Ports and sockets",
    "Connection teardown",
    "NAT",
    "TLS basics",
    "QUIC overview",
    "Transport troubleshooting",
  ],
  "Beginner"
);

const networkApplication = makeOutlineLessons(
  "network-app",
  [
    "DNS basics",
    "HTTP methods",
    "HTTP status codes",
    "HTTPS and certificates",
    "WebSockets",
    "REST and APIs",
    "gRPC basics",
    "Email protocols",
    "FTP and SFTP",
    "Caching headers",
  ],
  "Intermediate"
);

const networkSecurity = makeOutlineLessons(
  "network-security",
  [
    "Threat models",
    "Firewalls",
    "VPN basics",
    "IDS and IPS",
    "Zero trust",
    "DDoS basics",
    "OAuth basics",
    "Certificate chains",
    "Secure DNS",
    "Security monitoring",
  ],
  "Intermediate"
);

const networkPerformance = makeOutlineLessons(
  "network-performance",
  [
    "Latency vs throughput",
    "Bandwidth planning",
    "Load balancing",
    "CDN basics",
    "QoS",
    "Packet loss",
    "Bufferbloat",
    "Network profiling",
    "Caching strategies",
    "Performance testing",
  ],
  "Advanced"
);

const networkOps = makeOutlineLessons(
  "network-ops",
  [
    "IP planning",
    "VLANs",
    "Routing protocols",
    "DHCP",
    "DNS management",
    "Logging and metrics",
    "Incident response",
    "Change management",
    "Documentation",
    "Capstone topology",
  ],
  "Advanced"
);

const hydrateLesson = (language: Language, lesson: Lesson): Lesson => {
  if (lesson.content) {
    return lesson;
  }

  const summary =
    lesson.summary === outlineSummary
      ? `Learn ${lesson.title.toLowerCase()} with guided practice.`
      : lesson.summary;

  return {
    ...lesson,
    summary,
    content: buildAutoContent(
      language.key,
      language.name,
      lesson.title,
      language.starterSnippet
    ),
  };
};

const hydrateLanguage = (language: Language): Language => ({
  ...language,
  modules: language.modules.map((module) => ({
    ...module,
    lessons: module.lessons.map((lesson) => hydrateLesson(language, lesson)),
  })),
});

const hydrateLanguages = (source: Record<string, Language>) =>
  Object.fromEntries(
    Object.entries(source).map(([key, language]) => [
      key,
      hydrateLanguage(language),
    ])
  ) as Record<string, Language>;

const rawLanguages: Record<string, Language> = {
  python: {
    key: "python",
    name: "Python",
    summary: "Popular for automation, data, and backend development.",
    topics: ["Syntax basics", "Control flow", "Data structures", "Functions", "APIs"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet: pythonStarterSnippet,
    sources: [
      { title: "Python Tutorial", url: "https://docs.python.org/3/tutorial/" },
      {
        title: "Python Language Reference",
        url: "https://docs.python.org/3/reference/",
      },
      {
        title: "Python Standard Library",
        url: "https://docs.python.org/3/library/",
      },
    ],
    modules: [
      {
        title: "Python Essentials",
        description: "Get comfortable with core syntax and data types.",
        level: "Beginner",
        lessons: pythonEssentials,
      },
      {
        title: "Control Flow",
        description: "Decisions, loops, and error handling.",
        level: "Beginner",
        lessons: pythonControlLessons,
      },
      {
        title: "Functions and Modules",
        description: "Write reusable code and organize projects.",
        level: "Beginner",
        lessons: pythonFunctionLessons,
      },
      {
        title: "Data and Files",
        description: "Work with files, data formats, and APIs.",
        level: "Intermediate",
        lessons: pythonDataLessons,
      },
      {
        title: "OOP and Design",
        description: "Model data with classes and patterns.",
        level: "Intermediate",
        lessons: pythonOopLessons,
      },
      {
        title: "Applied Python",
        description: "Build real utilities and projects.",
        level: "Intermediate",
        lessons: pythonAppliedLessons,
      },
    ],
  },
  javascript: {
    key: "javascript",
    name: "JavaScript",
    summary: "The language of the web and full-stack apps.",
    topics: ["Syntax", "DOM", "Async", "Objects", "Modules"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet: "console.log(\"Hello CodeSpace\");",
    sources: [
      {
        title: "MDN JavaScript Guide",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      },
      {
        title: "MDN JavaScript Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference",
      },
    ],
    modules: [
      {
        title: "JavaScript Essentials",
        description: "Core syntax and data types.",
        level: "Beginner",
        lessons: javascriptEssentials,
      },
      {
        title: "Functions and Scope",
        description: "Understand functions, scope, and errors.",
        level: "Beginner",
        lessons: makeOutlineLessons(
          "javascript-functions",
          [
            "Function declarations",
            "Arrow functions",
            "Scope and closures",
            "Hoisting",
            "this keyword",
            "Default parameters",
            "Rest and spread",
            "Error handling",
            "Modules",
            "Debugging",
          ],
          "Beginner"
        ),
      },
      {
        title: "DOM and Browser",
        description: "Build interactive browser experiences.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "javascript-dom",
          [
            "DOM basics",
            "Selectors",
            "Events",
            "Forms",
            "Fetch API",
            "Async and await",
            "Local storage",
            "Browser modules",
            "Accessibility",
            "Performance",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Data Structures",
        description: "Work with arrays, objects, and advanced data types.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "javascript-data",
          [
            "Array methods",
            "Map and Set",
            "Objects and prototypes",
            "JSON",
            "Destructuring",
            "Regular expressions",
            "Dates and time",
            "Intl formatting",
            "Typed arrays",
            "Data patterns",
          ],
          "Intermediate"
        ),
      },
      {
        title: "OOP and Patterns",
        description: "Structure code with classes and patterns.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "javascript-oop",
          [
            "Classes",
            "Inheritance",
            "Composition",
            "Factories",
            "Modules patterns",
            "Testing basics",
            "Linting",
            "Bundling",
            "TypeScript intro",
            "Refactoring",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Advanced JavaScript",
        description: "Asynchrony, performance, and tooling.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "javascript-advanced",
          [
            "Promises",
            "Async patterns",
            "Generators",
            "Iterators",
            "Web workers",
            "Memory management",
            "Security basics",
            "Build pipelines",
            "Testing at scale",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  java: {
    key: "java",
    name: "Java",
    summary: "Robust backend and enterprise programming language.",
    topics: ["OOP", "Collections", "Exceptions", "Concurrency", "Build tools"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet:
      "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello CodeSpace\");\n  }\n}",
    sources: [
      { title: "Java Tutorials", url: "https://docs.oracle.com/javase/tutorial/" },
      {
        title: "Java SE Documentation",
        url: "https://docs.oracle.com/en/java/javase/",
      },
    ],
    modules: [
      {
        title: "Java Essentials",
        description: "Core syntax, types, and control flow.",
        level: "Beginner",
        lessons: javaEssentials,
      },
      {
        title: "OOP Basics",
        description: "Classes, objects, and inheritance.",
        level: "Beginner",
        lessons: makeOutlineLessons(
          "java-oop",
          [
            "Classes and objects",
            "Constructors",
            "Encapsulation",
            "Inheritance",
            "Interfaces",
            "Abstract classes",
            "Polymorphism",
            "Packages",
            "Access modifiers",
            "Object lifecycle",
          ],
          "Beginner"
        ),
      },
      {
        title: "Collections and Generics",
        description: "Work with the Java collections framework.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "java-collections",
          [
            "ArrayList",
            "LinkedList",
            "HashMap",
            "HashSet",
            "Iterators",
            "Streams intro",
            "Sorting",
            "Comparators",
            "Generics",
            "Enums",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Exceptions and I/O",
        description: "Handle errors and read/write data.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "java-io",
          [
            "Try and catch",
            "Custom exceptions",
            "File I/O",
            "NIO basics",
            "Serialization",
            "Logging",
            "Regex",
            "Date and time",
            "Streams IO",
            "Best practices",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Concurrency and JVM",
        description: "Threads, executors, and JVM tooling.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "java-concurrency",
          [
            "Threads",
            "Executors",
            "Synchronization",
            "Immutability",
            "Thread safety",
            "JVM memory",
            "Garbage collection",
            "Profiling",
            "Performance tips",
            "Debugging",
          ],
          "Advanced"
        ),
      },
      {
        title: "Application Building",
        description: "Build real Java apps with modern tooling.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "java-apps",
          [
            "Maven basics",
            "Gradle basics",
            "JUnit testing",
            "REST APIs",
            "JDBC",
            "Dependency injection",
            "Spring intro",
            "Packaging",
            "Deployment",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  "c-sharp": {
    key: "c-sharp",
    name: "C#",
    summary: "Modern language for .NET apps and APIs.",
    topics: ["Types", "OOP", "LINQ", "Async", "APIs"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet: "Console.WriteLine(\"Hello CodeSpace\");",
    sources: [
      {
        title: "C# Documentation",
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/",
      },
      {
        title: "C# Fundamentals",
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/",
      },
      {
        title: "C# Language Reference",
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/",
      },
    ],
    modules: [
      {
        title: "C# Essentials",
        description: "Core language syntax and types.",
        level: "Beginner",
        lessons: csharpEssentials,
      },
      {
        title: "OOP and Classes",
        description: "Classes, interfaces, and inheritance.",
        level: "Beginner",
        lessons: makeOutlineLessons(
          "csharp-oop",
          [
            "Classes",
            "Constructors",
            "Properties",
            "Inheritance",
            "Interfaces",
            "Records",
            "Generics",
            "Pattern matching",
            "Exceptions",
            "Namespaces",
          ],
          "Beginner"
        ),
      },
      {
        title: "Collections and LINQ",
        description: "Query and transform data.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "csharp-linq",
          [
            "List and Dictionary",
            "LINQ basics",
            "Lambda expressions",
            "Extension methods",
            "Async basics",
            "Tasks",
            "Sorting",
            "Grouping",
            "Projection",
            "Error handling",
          ],
          "Intermediate"
        ),
      },
      {
        title: ".NET and Files",
        description: "Work with data, APIs, and files.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "csharp-dotnet",
          [
            "File I/O",
            "JSON",
            "HTTP clients",
            "Dependency injection",
            "Configuration",
            "Logging",
            "Unit testing",
            "Debugging",
            "Packaging",
            "Tooling",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Advanced C#",
        description: "Async, performance, and advanced language features.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "csharp-advanced",
          [
            "Async and await",
            "Span and memory",
            "Performance tuning",
            "Reflection",
            "Attributes",
            "Events",
            "Delegates",
            "Concurrency",
            "Interop",
            "Best practices",
          ],
          "Advanced"
        ),
      },
      {
        title: "Apps and APIs",
        description: "Build modern services and apps.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "csharp-apps",
          [
            "Minimal APIs",
            "Web APIs",
            "EF Core basics",
            "Authentication",
            "Desktop overview",
            "Mobile overview",
            "Testing APIs",
            "Deployment",
            "Monitoring",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  go: {
    key: "go",
    name: "Go",
    summary: "Fast, simple language for services and tooling.",
    topics: ["Syntax", "Concurrency", "Packages", "HTTP", "Testing"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet:
      "package main\n\nimport \"fmt\"\n\nfunc main() {\n  fmt.Println(\"Hello CodeSpace\")\n}",
    sources: [
      { title: "Go Documentation", url: "https://go.dev/doc/" },
      { title: "A Tour of Go", url: "https://go.dev/tour/" },
      { title: "Go Language Specification", url: "https://go.dev/ref/spec" },
    ],
    modules: [
      {
        title: "Go Essentials",
        description: "Learn Go syntax and core types.",
        level: "Beginner",
        lessons: goEssentials,
      },
      {
        title: "Interfaces and Methods",
        description: "Design with interfaces and methods.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "go-interfaces",
          [
            "Methods",
            "Interfaces",
            "Embedding",
            "Errors",
            "Packages",
            "Modules",
            "Testing",
            "Formatting",
            "JSON tags",
            "Go doc",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Concurrency",
        description: "Build concurrent programs in Go.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "go-concurrency",
          [
            "Goroutines",
            "Channels",
            "Buffered channels",
            "Select",
            "Context",
            "Sync package",
            "Worker pools",
            "Timeouts",
            "Pipelines",
            "Concurrency patterns",
          ],
          "Intermediate"
        ),
      },
      {
        title: "I/O and Web",
        description: "Work with files and HTTP services.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "go-web",
          [
            "Reading files",
            "Writing files",
            "JSON encoding",
            "HTTP server",
            "HTTP client",
            "Templates",
            "CLI flags",
            "Environment",
            "Logging",
            "Testing HTTP",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Tooling",
        description: "Adopt Go tooling and workflows.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "go-tooling",
          [
            "go fmt",
            "go test",
            "Go modules",
            "Dependency updates",
            "Benchmarks",
            "Profiling",
            "Linting",
            "Documentation",
            "CI setup",
            "Release builds",
          ],
          "Advanced"
        ),
      },
      {
        title: "Building Services",
        description: "Design production-ready services.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "go-services",
          [
            "REST design",
            "Middleware",
            "Configuration",
            "Database access",
            "Caching",
            "Monitoring",
            "Tracing",
            "Security",
            "Deployment",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  sql: {
    key: "sql",
    name: "SQL",
    summary: "Query and manage relational data.",
    topics: ["SELECT", "JOIN", "Aggregations", "Indexes", "Transactions"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet: "SELECT * FROM students;",
    sources: [
      {
        title: "PostgreSQL Tutorial",
        url: "https://www.postgresql.org/docs/current/tutorial.html",
      },
      {
        title: "PostgreSQL SQL Reference",
        url: "https://www.postgresql.org/docs/current/sql.html",
      },
    ],
    modules: [
      {
        title: "SQL Essentials",
        description: "Foundations of relational data and queries.",
        level: "Beginner",
        lessons: sqlEssentials,
      },
      {
        title: "Querying Data",
        description: "Filters, sorting, and advanced selection.",
        level: "Beginner",
        lessons: makeOutlineLessons(
          "sql-query",
          [
            "DISTINCT",
            "IN and BETWEEN",
            "LIKE and patterns",
            "CASE statements",
            "COALESCE",
            "Subqueries",
            "UNION",
            "CTEs",
            "Set operations",
            "Query patterns",
          ],
          "Beginner"
        ),
      },
      {
        title: "Joins and Relationships",
        description: "Model relationships across tables.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "sql-joins",
          [
            "INNER JOIN",
            "LEFT JOIN",
            "RIGHT JOIN",
            "FULL JOIN",
            "Self joins",
            "Join with aggregates",
            "Many-to-many",
            "Anti-joins",
            "Multi-table joins",
            "Join performance",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Aggregation",
        description: "Summaries, windows, and analytics.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "sql-agg",
          [
            "GROUP BY",
            "HAVING",
            "COUNT and SUM",
            "MIN and MAX",
            "AVG",
            "Window functions",
            "PARTITION BY",
            "Ranking",
            "ROLLUP",
            "Grouping sets",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Data Modeling",
        description: "Schema design and integrity.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "sql-model",
          [
            "Keys and constraints",
            "Normalization",
            "Indexes",
            "Transactions",
            "Isolation levels",
            "Views",
            "Materialized views",
            "Schema design",
            "Security",
            "Backup basics",
          ],
          "Advanced"
        ),
      },
      {
        title: "Performance and Advanced",
        description: "Tune queries and manage workloads.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "sql-advanced",
          [
            "Query plans",
            "Index strategies",
            "Upserts",
            "Stored procedures",
            "Triggers",
            "Partitioning",
            "Data migration",
            "Caching",
            "Monitoring",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  "c-plus-plus": {
    key: "c-plus-plus",
    name: "C++",
    summary: "High performance language for systems and games.",
    topics: ["Memory", "OOP", "STL", "Concurrency", "Build tools"],
    difficulty: "Beginner",
    duration: "12 weeks",
    starterSnippet:
      "#include <iostream>\n\nint main() {\n  std::cout << \"Hello CodeSpace\";\n  return 0;\n}",
    sources: [
      { title: "C++ Reference", url: "https://en.cppreference.com/w/cpp" },
      {
        title: "C++ Language Reference",
        url: "https://en.cppreference.com/w/cpp/language",
      },
    ],
    modules: [
      {
        title: "C++ Essentials",
        description: "Get started with core syntax and data types.",
        level: "Beginner",
        lessons: cppEssentials,
      },
      {
        title: "Memory and Ownership",
        description: "Pointers, references, and RAII.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "cpp-memory",
          [
            "Pointers",
            "References",
            "Const correctness",
            "Stack vs heap",
            "new and delete",
            "Smart pointers",
            "Move semantics",
            "Copy semantics",
            "Lifetimes",
            "RAII patterns",
          ],
          "Intermediate"
        ),
      },
      {
        title: "OOP and Templates",
        description: "Classes, inheritance, and templates.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "cpp-oop",
          [
            "Classes and structs",
            "Constructors",
            "Destructors",
            "Inheritance",
            "Virtual functions",
            "Polymorphism",
            "Templates",
            "Operator overloading",
            "STL algorithms",
            "Iterators",
          ],
          "Intermediate"
        ),
      },
      {
        title: "STL and Collections",
        description: "Standard containers and algorithms.",
        level: "Intermediate",
        lessons: makeOutlineLessons(
          "cpp-stl",
          [
            "vector",
            "string",
            "map",
            "unordered_map",
            "set",
            "deque",
            "list",
            "stack and queue",
            "algorithms",
            "ranges",
          ],
          "Intermediate"
        ),
      },
      {
        title: "Advanced C++",
        description: "Exceptions, concurrency, and performance.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "cpp-advanced",
          [
            "Exceptions",
            "Namespaces",
            "Files and streams",
            "Threads",
            "Mutex",
            "Atomics",
            "Lambda expressions",
            "Chrono",
            "Performance tips",
            "Debugging",
          ],
          "Advanced"
        ),
      },
      {
        title: "Build and Design",
        description: "Build systems and project organization.",
        level: "Advanced",
        lessons: makeOutlineLessons(
          "cpp-build",
          [
            "CMake basics",
            "Project layout",
            "Testing",
            "Static libraries",
            "Dynamic libraries",
            "Linking",
            "Modules",
            "Packaging",
            "Profiling",
            "Capstone build",
          ],
          "Advanced"
        ),
      },
    ],
  },
  "operating-systems": {
    key: "operating-systems",
    name: "Operating Systems",
    summary: "Core concepts behind processes, memory, and system design.",
    topics: ["Processes", "Memory", "Filesystems", "Scheduling", "Concurrency"],
    difficulty: "Beginner",
    duration: "10 weeks",
    starterSnippet: "echo \"Hello OS\"",
    sources: [
      {
        title: "Operating System Concepts (Silberschatz) - Overview",
        url: "https://www.os-book.com/",
      },
      {
        title: "MIT 6.1810 (Operating System Engineering)",
        url: "https://pdos.csail.mit.edu/6.1810/",
      },
    ],
    modules: [
      {
        title: "OS Essentials",
        description: "High-level architecture and core responsibilities.",
        level: "Beginner",
        lessons: osEssentials,
      },
      {
        title: "Process Management",
        description: "Processes, threads, scheduling, and lifecycle.",
        level: "Beginner",
        lessons: osProcessLessons,
      },
      {
        title: "Memory Management",
        description: "Virtual memory, paging, and protection.",
        level: "Intermediate",
        lessons: osMemoryLessons,
      },
      {
        title: "File Systems",
        description: "Storage organization and file operations.",
        level: "Intermediate",
        lessons: osFileLessons,
      },
      {
        title: "Concurrency and IPC",
        description: "Synchronization and process communication.",
        level: "Intermediate",
        lessons: osConcurrencyLessons,
      },
      {
        title: "Systems Operations",
        description: "Boot, monitoring, containers, and troubleshooting.",
        level: "Advanced",
        lessons: osOpsLessons,
      },
    ],
  },
  networking: {
    key: "networking",
    name: "Networking",
    summary: "Networking fundamentals from packets to production systems.",
    topics: ["TCP/IP", "DNS", "HTTP", "Security", "Operations"],
    difficulty: "Beginner",
    duration: "10 weeks",
    starterSnippet: "ping example.com",
    sources: [
      {
        title: "RFC 1122 (Internet Host Requirements)",
        url: "https://www.rfc-editor.org/rfc/rfc1122",
      },
      {
        title: "Cisco Networking Basics",
        url: "https://www.cisco.com/c/en/us/solutions/small-business/resource-center/networking/networking-basics.html",
      },
    ],
    modules: [
      {
        title: "Networking Essentials",
        description: "Core protocols, addressing, and tooling.",
        level: "Beginner",
        lessons: networkEssentials,
      },
      {
        title: "Transport Layer",
        description: "Connections, reliability, and transport protocols.",
        level: "Beginner",
        lessons: networkTransport,
      },
      {
        title: "Application Layer",
        description: "DNS, HTTP, APIs, and real-world protocols.",
        level: "Intermediate",
        lessons: networkApplication,
      },
      {
        title: "Network Security",
        description: "Security basics, TLS, and protection layers.",
        level: "Intermediate",
        lessons: networkSecurity,
      },
      {
        title: "Network Performance",
        description: "Throughput, latency, and optimization.",
        level: "Advanced",
        lessons: networkPerformance,
      },
      {
        title: "Network Operations",
        description: "Planning, monitoring, and incident response.",
        level: "Advanced",
        lessons: networkOps,
      },
    ],
  },
};

export const languages: Record<string, Language> = hydrateLanguages(rawLanguages);

const languageAliases: Record<string, string> = {
  "c++": "c-plus-plus",
  cpp: "c-plus-plus",
  "c#": "c-sharp",
  csharp: "c-sharp",
  "operating systems": "operating-systems",
  "operating-system": "operating-systems",
  os: "operating-systems",
  network: "networking",
  networks: "networking",
};

const slugifyLanguage = (value?: string) => {
  if (!value) {
    return "";
  }

  return value
    .trim()
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const resolveLanguageKey = (value?: string) => {
  if (!value) {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  if (languages[normalized]) {
    return normalized;
  }

  const alias = languageAliases[normalized];
  if (alias && languages[alias]) {
    return alias;
  }

  const slug = slugifyLanguage(value);
  if (languages[slug]) {
    return slug;
  }

  const slugAlias = languageAliases[slug];
  if (slugAlias && languages[slugAlias]) {
    return slugAlias;
  }

  return null;
};

export const getLanguage = (languageKey?: string) => {
  const resolvedKey = resolveLanguageKey(languageKey);
  return resolvedKey ? languages[resolvedKey] : null;
};

export const tracks = [
  {
    title: "Foundations",
    detail: "Start with core programming concepts.",
    items: ["python", "javascript", "sql", "c-plus-plus"],
  },
  {
    title: "Backend",
    detail: "Build APIs, services, and databases.",
    items: ["java", "c-sharp", "go"],
  },
  {
    title: "Systems",
    detail: "Performance, memory, and low-level work.",
    items: ["c-plus-plus", "operating-systems", "networking"],
  },
];

export const getLesson = (languageKey: string, lessonKey: string) => {
  const language = getLanguage(languageKey);

  if (!language) {
    return null;
  }

  for (const module of language.modules) {
    const lesson = module.lessons.find((item) => item.key === lessonKey);

    if (lesson) {
      return { language, module, lesson };
    }
  }

  return null;
};
