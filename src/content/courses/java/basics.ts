import type { Article } from "../../articles/index";

export type CourseModule = {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  sections: {
    id: string;
    title: string;
    content: string;
    codeExample?: string;
    tips?: string[];
  }[];
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
};

export const javaBasicsModules: CourseModule[] = [
  {
    id: "module-1",
    title: "Getting Started with Java",
    description: "Learn the fundamentals and set up your Java environment",
    duration: "2 hours",
    difficulty: "Beginner",
    sections: [
      {
        id: "intro",
        title: "What You'll Learn",
        content: `In this module, you'll discover why Java is one of the most powerful and widely-used programming languages. We'll cover:
        
- The history and purpose of Java
- How Java works (Compilation and the JVM)
- Setting up your Java environment
- Writing and running your first Java program
- Understanding the Java development workflow`,
      },
      {
        id: "history",
        title: "A Brief History of Java",
        content: `**Java was created in 1995** by James Gosling and his team at Sun Microsystems (now acquired by Oracle). 

The goal was simple but revolutionary: **"Write Once, Run Anywhere" (WORA)**. Before Java, programmers had to write separate code for Windows, Mac, and Linux. Java changed everything by introducing the **Java Virtual Machine (JVM)**, which allows the same code to run on any operating system.

Today, **over 9 million Java developers** worldwide use it for everything from mobile apps (Android) to massive enterprise systems (banking, insurance, e-commerce).`,
      },
      {
        id: "setup",
        title: "Setting Up Java",
        content: `To start coding in Java, you need to install the **JDK (Java Development Kit)**.

**Steps:**
1. Visit https://www.oracle.com/java/technologies/downloads/
2. Download the latest JDK (Java 21 or latest stable version)
3. Run the installer and follow the prompts
4. Set the JAVA_HOME environment variable to your JDK installation path
5. Verify installation by opening terminal/command prompt and typing: \`java -version\`

**Popular IDEs for Java:**
- IntelliJ IDEA (most popular for professionals)
- Eclipse (free and lightweight)
- VS Code with Java extensions
- NetBeans (free and beginner-friendly)`,
        codeExample: `// Verify Java installation
// Open terminal/command prompt and run:
java -version
javac -version`,
      },
      {
        id: "first-program",
        title: "Your First Java Program",
        content: `Let's write the classic "Hello, World!" program. This will teach you the basic structure of a Java program.`,
        codeExample: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
        tips: [
          "The class name must match the filename (HelloWorld.java)",
          "Java is case-sensitive: use 'class' not 'Class'",
          "Every statement must end with a semicolon (;)",
          "main() is the entry point of your program",
        ],
      },
      {
        id: "compilation",
        title: "How Java Compilation Works",
        content: `**The Three-Step Process:**

1. **Write** → Create a .java file with your code
2. **Compile** → Use \`javac\` to convert .java into .class (Bytecode)
3. **Run** → Use \`java\` command to execute the .class file on the JVM

**The Beauty of Java:**
The Bytecode (.class) is platform-independent. Whether you compile on Windows, Mac, or Linux, the same .class file runs perfectly on any operating system with a JVM installed.`,
        codeExample: `// In terminal, navigate to your file location

// Step 1: Compile
javac HelloWorld.java
// Creates HelloWorld.class

// Step 2: Run
java HelloWorld
// Output: Hello, World!`,
      },
    ],
    quiz: [
      {
        question: "What does WORA stand for in Java?",
        options: [
          "Write Once, Read Anywhere",
          "Write Once, Run Anywhere",
          "Work On Real Apps",
          "Web Open-source Resource Architecture",
        ],
        correctAnswer: 1,
        explanation: "WORA means Write Once, Run Anywhere, which is Java's core philosophy that allows code to run on any platform.",
      },
      {
        question: "Which component translates Java code into Bytecode?",
        options: ["JVM", "JDK", "Javac compiler", "Runtime environment"],
        correctAnswer: 2,
        explanation: "The javac compiler converts .java source files into .class Bytecode files.",
      },
    ],
  },
  {
    id: "module-2",
    title: "Variables and Data Types",
    description: "Master variables, data types, and memory management",
    duration: "3 hours",
    difficulty: "Beginner",
    sections: [
      {
        id: "variables-intro",
        title: "Understanding Variables",
        content: `A **variable** is a named container that stores a value. Think of it as a labeled box where you put data.

**Why Variables Matter:**
- Store information your program needs
- Make code reusable and flexible
- Make code more readable

**Naming Rules:**
- Must start with a letter, underscore (_), or dollar sign ($)
- Cannot contain spaces
- Cannot be a Java keyword (like class, public, static)
- Use camelCase for naming: \`firstName\`, \`ageInYears\`, \`totalScore\`
- Be descriptive: \`age\` is better than \`a\``,
        codeExample: `// Valid variable names
String firstName = "John";
int age = 25;
double salary = 50000.50;
boolean isActive = true;

// Invalid variable names (these will cause errors)
// int 2name = 5;  // Can't start with number
// String my-name = "John";  // Hyphens not allowed
// public int public = 10;  // 'public' is a keyword`,
      },
      {
        id: "primitive-types",
        title: "Primitive Data Types",
        content: `Java has **8 primitive data types** that store simple values. These are the building blocks of all Java programs.

**Integer Types (for whole numbers):**
- \`byte\`: 8-bit (-128 to 127) - smallest, used for memory efficiency
- \`short\`: 16-bit (-32,768 to 32,767) - rarely used
- \`int\`: 32-bit (-2.1B to 2.1B) - most common for integers
- \`long\`: 64-bit (very large numbers) - suffix with 'L'

**Decimal Types (for numbers with decimals):**
- \`float\`: 32-bit decimal - suffix with 'f'
- \`double\`: 64-bit decimal - most common for decimals

**Other Types:**
- \`boolean\`: true or false - used for conditions
- \`char\`: Single character - enclosed in single quotes`,
        codeExample: `// Integer types
byte age = 25;
short population = 5000;
int salary = 50000;
long largeNumber = 123456789L;

// Decimal types
float price = 19.99f;
double pi = 3.14159;

// Boolean and character
boolean isJavaFun = true;
char grade = 'A';`,
        tips: [
          "Use 'int' for whole numbers unless you need a very large number",
          "Use 'double' for decimal numbers (more precise than float)",
          "Remember 'L' suffix for long and 'f' suffix for float",
          "boolean values are essential for decision-making in programs",
        ],
      },
      {
        id: "reference-types",
        title: "Reference Data Types",
        content: `Unlike primitives, **reference types** store a reference (address) to objects in memory, not the value itself.

**Common Reference Types:**
- \`String\`: Text/words
- \`Array\`: Collections of values
- \`Custom classes\`: Objects you create

**Strings vs Primitives:**
A String is not a primitive type. It's a class that represents text. Strings are immutable (cannot be changed after creation).`,
        codeExample: `// String examples
String name = "Alice";
String message = "Hello, Java!";
String emptyString = "";

// Strings have useful methods
String text = "Hello";
int length = text.length();  // 5
String upper = text.toUpperCase();  // "HELLO"
String lower = text.toLowerCase();  // "hello"

// String concatenation
String firstName = "John";
String lastName = "Doe";
String fullName = firstName + " " + lastName;  // "John Doe"`,
        tips: [
          "Use double quotes for Strings: \"text\"",
          "Use single quotes for characters: 'A'",
          "Strings are case-sensitive: \"Java\" ≠ \"java\"",
          "String objects are immutable in Java",
        ],
      },
      {
        id: "variable-scope",
        title: "Variable Scope and Lifetime",
        content: `**Scope** determines where a variable can be accessed in your code. Variables have different lifetimes depending on where they're declared.

**Types of Scope:**
1. **Local variables**: Declared inside a method, accessible only within that method
2. **Instance variables**: Declared in a class but outside methods, accessible throughout the object
3. **Static (class) variables**: Shared by all objects of a class
4. **Parameters**: Variables passed to methods

**Key Rule:**
A variable is accessible from its declaration point until the end of the block (marked by \`}\`) in which it's declared.`,
        codeExample: `public class ScopeExample {
    // Instance variable - accessible throughout the class
    int instanceVar = 10;
    
    // Static variable - shared by all objects
    static int staticVar = 20;
    
    public void myMethod() {
        // Local variable - only accessible in this method
        int localVar = 30;
        System.out.println(localVar);  // ✓ Works
        System.out.println(instanceVar);  // ✓ Works
    }
    
    public static void main(String[] args) {
        // System.out.println(localVar);  // ✗ Error! Not in scope
        System.out.println(staticVar);  // ✓ Works
    }
}`,
      },
      {
        id: "type-conversion",
        title: "Type Conversion",
        content: `Sometimes you need to convert one data type to another. Java allows two types of conversions:

**Widening Conversion (Automatic):**
Converting from smaller type to larger type. Java does this automatically without data loss.
\`byte → short → int → long → float → double\`

**Narrowing Conversion (Manual):**
Converting from larger type to smaller type. You must explicitly cast, as data may be lost.`,
        codeExample: `// Widening - automatic, no risk of data loss
int intValue = 100;
double doubleValue = intValue;  // ✓ Automatically converts
System.out.println(doubleValue);  // 100.0

// Narrowing - must use casting, risk of data loss
double price = 99.99;
int intPrice = (int) price;  // ✓ Explicitly cast
System.out.println(intPrice);  // 99 (decimal part lost)

// String to number conversion
String numberStr = "42";
int number = Integer.parseInt(numberStr);  // Converts "42" to 42
double decimal = Double.parseDouble("3.14");  // Converts "3.14" to 3.14`,
        tips: [
          "Widening is safe and automatic",
          "Narrowing requires explicit casting and may lose data",
          "Use Integer.parseInt() and Double.parseDouble() to convert Strings to numbers",
        ],
      },
    ],
    quiz: [
      {
        question: "Which data type is best for storing large decimal numbers?",
        options: ["float", "double", "long", "int"],
        correctAnswer: 1,
        explanation: "double provides better precision for decimal numbers and is the default choice for floating-point arithmetic.",
      },
      {
        question: "What will be the output of the following code? int x = 5; double y = x; System.out.println(y);",
        options: ["5", "5.0", "Compilation error", "Runtime error"],
        correctAnswer: 1,
        explanation: "Widening conversion is automatic in Java, so int 5 becomes double 5.0.",
      },
    ],
  },
  {
    id: "module-3",
    title: "Operators and Expressions",
    description: "Learn operators, arithmetic, logic, and comparison operations",
    duration: "2.5 hours",
    difficulty: "Beginner",
    sections: [
      {
        id: "arithmetic-operators",
        title: "Arithmetic Operators",
        content: `Arithmetic operators perform mathematical calculations on numeric values.

**Operator Precedence** (BODMAS/PEMDAS):
1. Parentheses: \`()\`
2. Multiplication/Division: \`*\`, \`/\`, \`%\` (left to right)
3. Addition/Subtraction: \`+\`, \`-\` (left to right)`,
        codeExample: `// Basic arithmetic operators
int a = 20, b = 10;

int sum = a + b;           // 30
int difference = a - b;    // 10
int product = a * b;       // 200
int quotient = a / b;      // 2
int remainder = a % b;     // 0

// Operator precedence
int result = 10 + 5 * 2;   // 20 (multiplication first)
int result2 = (10 + 5) * 2; // 30 (parentheses first)

// Shorthand operators
int x = 5;
x += 3;   // x = x + 3 → x = 8
x -= 2;   // x = x - 2 → x = 6
x *= 2;   // x = x * 2 → x = 12
x /= 3;   // x = x / 3 → x = 4`,
        tips: [
          "Integer division truncates the decimal: 7 / 2 = 3 (not 3.5)",
          "Modulus (%) returns the remainder of division",
          "Use parentheses to make calculation order clear",
          "Remember BODMAS for operator precedence",
        ],
      },
      {
        id: "comparison-operators",
        title: "Comparison Operators",
        content: `Comparison operators compare two values and return a boolean (true or false). These are essential for decision-making in programs.`,
        codeExample: `int a = 15, b = 10;

boolean equal = (a == b);        // false
boolean notEqual = (a != b);     // true
boolean greater = (a > b);       // true
boolean less = (a < b);          // false
boolean greaterOrEqual = (a >= b); // true
boolean lessOrEqual = (a <= b);    // false

// Comparing strings (use .equals())
String name1 = "Java";
String name2 = "Java";
boolean same = name1.equals(name2);  // true (compares content)
boolean sameIgnoreCase = name1.equalsIgnoreCase("java"); // true`,
        tips: [
          "Use == for primitives, .equals() for objects like Strings",
          "Use != for 'not equal' comparison",
          "Comparison results are boolean values (true or false)",
        ],
      },
      {
        id: "logical-operators",
        title: "Logical Operators",
        content: `Logical operators combine multiple conditions to create more complex decision logic.

**Logical AND (&&)**: Both conditions must be true
**Logical OR (||)**: At least one condition must be true
**Logical NOT (!)**: Reverses the boolean value`,
        codeExample: `boolean a = true, b = false;

// AND - both must be true
boolean andResult = (a && b);  // false

// OR - at least one must be true
boolean orResult = (a || b);   // true

// NOT - reverses the value
boolean notResult = !a;        // false

// Real-world example
int age = 25;
boolean hasLicense = true;

if (age >= 18 && hasLicense) {
    System.out.println("You can drive!");
}

// Using OR
int score = 45;
if (score < 35 || score > 90) {
    System.out.println("Grade needs review!");
}`,
        tips: [
          "&& has higher precedence than ||",
          "Use parentheses to make logic clear",
          "Short-circuit evaluation: && and || stop early if result is determined",
          "!true = false, !false = true",
        ],
      },
      {
        id: "increment-decrement",
        title: "Increment and Decrement",
        content: `Special operators for adding or subtracting 1 from a variable. They have two forms: pre and post.

**Pre-increment/decrement** (++x or --x): Changes value, then uses it
**Post-increment/decrement** (x++ or x--): Uses value, then changes it`,
        codeExample: `int x = 5;

// Post-increment (use first, then increment)
int a = x++;  // a = 5, x becomes 6
System.out.println(a);  // 5
System.out.println(x);  // 6

// Pre-increment (increment first, then use)
x = 5;
int b = ++x;  // x becomes 6, b = 6
System.out.println(b);  // 6
System.out.println(x);  // 6

// In loops (usually no difference)
for (int i = 0; i < 5; i++) {  // i++ increments after each iteration
    System.out.println(i);  // 0 1 2 3 4
}`,
        tips: [
          "In loops, i++ and ++i behave the same way",
          "Pre-increment is slightly more efficient in some cases",
          "Use increment/decrement to change counter values",
        ],
      },
    ],
    quiz: [
      {
        question: "What is the result of 10 + 5 * 2?",
        options: ["30", "20", "25", "35"],
        correctAnswer: 1,
        explanation: "Multiplication has higher precedence than addition, so 5 * 2 = 10 first, then 10 + 10 = 20.",
      },
      {
        question: "Which statement is true about post-increment?",
        options: [
          "It increments before using the value",
          "It uses the value, then increments",
          "It doesn't increment at all",
          "It's faster than pre-increment",
        ],
        correctAnswer: 1,
        explanation: "Post-increment (x++) returns the current value first, then increments x for the next operation.",
      },
    ],
  },
  {
    id: "module-4",
    title: "Control Flow: Decision Making",
    description: "Master if-else statements and switch-case conditionals",
    duration: "3 hours",
    difficulty: "Beginner",
    sections: [
      {
        id: "if-else",
        title: "If-Else Statements",
        content: `**If-else** statements let your program make decisions based on conditions.

**Syntax:**
- \`if\`: Execute code if condition is true
- \`else if\`: Check another condition if first is false
- \`else\`: Execute if all conditions are false`,
        codeExample: `int age = 20;

// Simple if
if (age >= 18) {
    System.out.println("You are an adult");
}

// If-else
if (age >= 65) {
    System.out.println("Senior citizen");
} else if (age >= 18) {
    System.out.println("Adult");
} else {
    System.out.println("Minor");
}

// Multiple conditions
int score = 85;
if (score >= 90) {
    System.out.println("Grade: A");
} else if (score >= 80) {
    System.out.println("Grade: B");
} else if (score >= 70) {
    System.out.println("Grade: C");
} else {
    System.out.println("Grade: F");
}`,
        tips: [
          "Use {} even for single statement blocks for clarity",
          "Java is case-sensitive: if not If",
          "Each else-if adds another condition check",
          "Only one block executes, even if multiple conditions are true",
        ],
      },
      {
        id: "ternary-operator",
        title: "Ternary Operator (? :)",
        content: `The **ternary operator** is a concise way to write simple if-else statements.

**Syntax:** \`condition ? value_if_true : value_if_false\`

It's called "ternary" because it takes 3 operands: the condition, true value, and false value.`,
        codeExample: `int age = 20;

// Traditional if-else
String status;
if (age >= 18) {
    status = "Adult";
} else {
    status = "Minor";
}

// Same logic with ternary operator
String status2 = (age >= 18) ? "Adult" : "Minor";

// Can be nested
int score = 85;
String result = (score >= 90) ? "Excellent" : 
                (score >= 80) ? "Good" : 
                (score >= 70) ? "Average" : "Poor";

System.out.println(result);  // "Good"`,
        tips: [
          "Use ternary for simple, single-decision cases",
          "For complex logic, use regular if-else for readability",
          "Ternary operator is concise but don't overuse nested ternary",
        ],
      },
      {
        id: "switch-case",
        title: "Switch-Case Statement",
        content: `**Switch-case** statements are efficient when checking one variable against many values.

**Key Points:**
- Each \`case\` is a possible value
- \`break\` exits the switch (prevents fall-through)
- \`default\` is like the final \`else\``,
        codeExample: `int day = 3;
String dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName = "Invalid day";
}

System.out.println(dayName);  // "Wednesday"

// Switch with String (Java 7+)
String fruit = "apple";
switch (fruit) {
    case "apple":
        System.out.println("Red fruit");
        break;
    case "banana":
        System.out.println("Yellow fruit");
        break;
    default:
        System.out.println("Unknown fruit");
}`,
        tips: [
          "Always include break; unless you want fall-through behavior",
          "default case is optional but recommended",
          "Switch works with int, String, and enum types",
          "Each case label must be a constant or literal",
        ],
      },
    ],
    quiz: [
      {
        question: "What will this code print? int x = 5; String result = (x > 3) ? \"Yes\" : \"No\"; System.out.println(result);",
        options: ["Yes", "No", "5", "true"],
        correctAnswer: 0,
        explanation: "The condition x > 3 is true (5 > 3), so it returns the first value: \"Yes\".",
      },
      {
        question: "What is the purpose of 'break;' in a switch statement?",
        options: [
          "To pause the program",
          "To exit the switch statement and avoid fall-through",
          "To throw an error",
          "To continue to the next case",
        ],
        correctAnswer: 1,
        explanation: "break; exits the switch statement. Without it, execution continues to the next case (fall-through).",
      },
    ],
  },
  {
    id: "module-5",
    title: "Loops: Repetition",
    description: "Master for, while, and do-while loops for repetitive tasks",
    duration: "2.5 hours",
    difficulty: "Beginner",
    sections: [
      {
        id: "for-loop",
        title: "For Loop",
        content: `The **for loop** is used when you know exactly how many times you need to repeat code.

**Syntax:** \`for (initialization; condition; increment) { ... }\`

The for loop has three parts:
1. **Initialization**: Set starting value (usually a counter)
2. **Condition**: Check if loop should continue
3. **Increment**: Update counter after each iteration`,
        codeExample: `// Print numbers 1 to 5
for (int i = 1; i <= 5; i++) {
    System.out.println(i);  // 1 2 3 4 5
}

// Print even numbers 0 to 10
for (int i = 0; i <= 10; i += 2) {
    System.out.println(i);  // 0 2 4 6 8 10
}

// Countdown from 5 to 1
for (int i = 5; i >= 1; i--) {
    System.out.println(i);  // 5 4 3 2 1
}

// Nested loops (loop inside loop)
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        System.out.print(i + "-" + j + " ");
    }
    System.out.println();
}
// Output:
// 1-1 1-2 1-3
// 2-1 2-2 2-3
// 3-1 3-2 3-3`,
        tips: [
          "Use meaningful variable names: i for simple counters, x for nested loops",
          "Remember: i++ runs AFTER each iteration",
          "Nested loops multiply: 3×3 loop runs 9 times",
          "Arrays are commonly iterated with for loops",
        ],
      },
      {
        id: "while-loop",
        title: "While Loop",
        content: `The **while loop** repeats while a condition is true. Use when you don't know exactly how many iterations needed.

**Syntax:** \`while (condition) { ... }\`

The condition is checked BEFORE each iteration. If it's false initially, the loop never runs.`,
        codeExample: `// Count from 1 to 5
int i = 1;
while (i <= 5) {
    System.out.println(i);
    i++;  // Don't forget to increment!
}

// Keep asking user until they enter "quit"
java.util.Scanner scanner = new java.util.Scanner(System.in);
String input = "";
while (!input.equals("quit")) {
    System.out.print("Enter something (or 'quit' to exit): ");
    input = scanner.nextLine();
    if (!input.equals("quit")) {
        System.out.println("You entered: " + input);
    }
}

// Infinite loop (be careful!)
// while (true) {
//     System.out.println("This repeats forever");
// }`,
        tips: [
          "Always update the condition variable inside the loop",
          "Forgetting to update variables causes infinite loops",
          "Use while when the number of iterations is unpredictable",
          "Condition is checked before running loop body",
        ],
      },
      {
        id: "do-while-loop",
        title: "Do-While Loop",
        content: `The **do-while loop** is like while, but the condition is checked AFTER each iteration. This means the loop body always runs at least once.

**Syntax:**
\`\`\`
do {
    // code
} while (condition);
\`\`\``,
        codeExample: `// At least one iteration guaranteed
int x = 1;
do {
    System.out.println(x);
    x++;
} while (x <= 5);  // 1 2 3 4 5

// Menu that runs at least once
String choice = "";
java.util.Scanner scanner = new java.util.Scanner(System.in);
do {
    System.out.println("=== Menu ===");
    System.out.println("1. Play");
    System.out.println("2. Settings");
    System.out.println("3. Exit");
    System.out.print("Choose option: ");
    choice = scanner.nextLine();
} while (!choice.equals("3"));

// Compare while vs do-while
int count = 0;
// while (count < 0) {
//     System.out.println(count);  // Never runs
// }

int count2 = 0;
do {
    System.out.println(count2);  // Runs once even though condition is false
} while (count2 < 0);`,
        tips: [
          "Use do-while when you need at least one execution",
          "Common for menu systems and input validation",
          "Remember the semicolon (;) after while condition",
          "Condition is checked AFTER running loop body",
        ],
      },
      {
        id: "loop-control",
        title: "Loop Control: Break and Continue",
        content: `**Break** and **continue** statements give you control over loop execution.

- **break**: Exit the loop immediately
- **continue**: Skip to the next iteration`,
        codeExample: `// Using break - exit when condition met
for (int i = 1; i <= 10; i++) {
    if (i == 5) {
        break;  // Exit loop when i equals 5
    }
    System.out.println(i);  // 1 2 3 4
}

// Using continue - skip current iteration
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        continue;  // Skip when i equals 3
    }
    System.out.println(i);  // 1 2 4 5
}

// Finding first number divisible by 7
for (int i = 1; i <= 100; i++) {
    if (i % 7 == 0) {
        System.out.println("First number divisible by 7: " + i);
        break;
    }
}

// Skip even numbers
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;  // Skip even numbers
    }
    System.out.println(i);  // 1 3 5 7 9 (odd numbers)
}`,
        tips: [
          "break exits the current loop (or switch)",
          "continue skips to next iteration",
          "Use for search/termination conditions",
          "break with label can exit nested loops",
        ],
      },
      {
        id: "for-each-loop",
        title: "Enhanced For Loop (For-Each)",
        content: `The **enhanced for loop** (for-each) simplifies iteration over arrays and collections.

**Syntax:** \`for (Type element : array) { ... }\`

Great for when you just need the element values, not the index.`,
        codeExample: `// Traditional for loop
int[] numbers = {10, 20, 30, 40};
for (int i = 0; i < numbers.length; i++) {
    System.out.println(numbers[i]);
}

// Enhanced for loop (simpler!)
for (int number : numbers) {
    System.out.println(number);  // Same output: 10 20 30 40
}

// With Strings
String[] fruits = {"apple", "banana", "orange"};
for (String fruit : fruits) {
    System.out.println(fruit);  // apple banana orange
}

// Note: Can't modify index or remove elements easily
// Use traditional for loop if you need to modify array`,
        tips: [
          "For-each is cleaner when you don't need the index",
          "Use traditional for loop when you need index access",
          "Cleaner syntax makes code more readable",
          "Works with arrays and collections",
        ],
      },
    ],
    quiz: [
      {
        question: "How many times will this code print 'Hello'? for (int i = 0; i < 5; i++) { System.out.println(\"Hello\"); }",
        options: ["4 times", "5 times", "6 times", "0 times"],
        correctAnswer: 1,
        explanation: "i starts at 0 and the condition is i < 5, so i goes through values 0, 1, 2, 3, 4 = 5 times.",
      },
      {
        question: "What's the main difference between while and do-while loops?",
        options: [
          "while is faster",
          "do-while always runs at least once",
          "while works with arrays better",
          "There is no difference",
        ],
        correctAnswer: 1,
        explanation: "In do-while, the condition is checked after the first iteration, so the loop body always executes at least once.",
      },
    ],
  },
];

// Export individual modules for easier access
export const gettingStartedWithJava = javaBasicsModules[0];
export const variablesAndDataTypes = javaBasicsModules[1];
export const operatorsAndExpressions = javaBasicsModules[2];
export const controlFlowDecisions = javaBasicsModules[3];
export const loopsRepetition = javaBasicsModules[4];
