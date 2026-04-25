import type { Article } from "./index";

export const whatIsJava: Article = {
  slug: "what-is-java",
  title: "What is Java?",
  description: "A complete beginner's introduction to Java. Understand what it is, why it's so popular, and how it powers the modern digital world.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["Java", "What is Java", "Introduction to Java", "Java for beginners", "Java basics"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Have you ever wondered what runs inside your Android phone, your favorite banking app, or the games you play? A huge portion of that is powered by **Java**. 

Imagine Java as the "English language" of the computer world. Just like learning English helps you communicate globally, learning Java allows you to communicate with billions of devices worldwide. It is one of the most widely used and respected programming languages in existence.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `Java is a **high-level, object-oriented, and platform-independent** programming language. 

Created by James Gosling at Sun Microsystems in 1995 (now owned by Oracle), it was built with a simple but powerful philosophy: **"Write Once, Run Anywhere" (WORA)**.

This means you can write your Java code on a Windows laptop, and that exact same code will run flawlessly on an Apple Mac, a Linux server, or an Android phone.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Java is the backbone of the internet and enterprise software. 

- **Massive Job Market:** Millions of companies, from startups to tech giants like Google and Amazon, hire Java developers.
- **Enterprise Standard:** It is heavily used in banking, e-commerce, and stock markets because it is incredibly secure and stable.
- **Huge Community:** With over 25 years of history, if you run into a problem in Java, someone else has already solved it and posted the answer online.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `Most programming languages translate code directly into machine language (0s and 1s) specific to the operating system. Java does things differently:

1. **You write code:** You write code in a \`.java\` file.
2. **Compiler:** The Java Compiler translates your code into a special intermediate language called **Bytecode** (\`.class\` file).
3. **JVM (Java Virtual Machine):** The JVM takes this Bytecode and translates it into machine code for the specific device you are using.

Because every operating system has its own JVM, your single Bytecode file can run anywhere!`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Think of Java like a **global streaming service** (like Netflix). 

Netflix produces a movie once (the **Java code**). They don't make a separate movie for TVs, laptops, and phones. Instead, the Netflix app on your device (the **JVM**) plays that single movie perfectly, adapting it to your screen size and system. Java does the exact same thing with software.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `Here is the simplest Java program you can write. It just prints a message to the screen:

\`\`\`java
public class HelloWorld {
    // The main method is where the program starts
    public static void main(String[] args) {
        // This line prints text to the screen
        System.out.println("Welcome to Java Programming!");
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Platform Independent:** Runs on any operating system.
- **Object-Oriented:** Helps organize code cleanly by mimicking real-world objects.
- **Secure:** Does not use explicit pointers, making it harder for hackers to access memory directly.
- **Automatic Memory Management:** Features a "Garbage Collector" that automatically cleans up unused memory.
- **Multithreaded:** Can perform multiple tasks at the exact same time smoothly.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Forgetting Semicolons:** Every statement in Java must end with a semicolon (\`;\`). Missing one will break the code.
- **Case Sensitivity:** \`System\` is not the same as \`system\`. Java is strictly case-sensitive.
- **File Name Mismatch:** The name of the file (e.g., \`HelloWorld.java\`) must exactly match the \`public class\` name inside the file.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Why is Java considered platform-independent?**
> Because Java code is compiled into Bytecode, which can be executed on any system that has a Java Virtual Machine (JVM).

**Q: Is Java 100% Object-Oriented?**
> No, Java is not 100% object-oriented because it uses primitive data types like \`int\`, \`char\`, and \`boolean\` which are not objects.

**Q: What is WORA?**
> It stands for "Write Once, Run Anywhere", the core philosophy of Java.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Java is a secure, popular, and platform-independent language. You write the code, the compiler turns it into Bytecode, and the JVM runs it on any device. It's the go-to language for enterprise apps, Android development, and backend systems.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Do I need to pay to use Java?**
No, Java is free to learn and use for general purpose development.

**Is Java the same as JavaScript?**
No! They are completely different languages. Java is mainly for building backends and apps, while JavaScript is mainly for making websites interactive. The similar name was just a marketing trick in the 90s.

**Is Java hard to learn?**
It has a stricter syntax than Python, meaning it requires you to write a bit more code. However, this strictness makes it easier to spot errors and build a strong foundation in programming.`
    }
  ]
};

export const featuresOfJava: Article = {
  slug: "features-of-java",
  title: "Features of Java",
  description: "Explore the core features that make Java one of the most powerful and widely used programming languages in the world.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Java features", "Characteristics of Java", "Why Java is powerful", "Java basics"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Imagine buying a smartphone. You look for features like a good camera, long battery life, and high security. Similarly, when developers choose a programming language, they look for specific "features." 

Java comes packed with a set of powerful characteristics that have kept it at the top of the software industry for decades.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `The **Features of Java** (also known as Java Buzzwords) are the foundational principles defined by its creators to explain what the language can do. These features dictate how Java behaves, performs, and secures applications.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Understanding these features helps you know *when* and *where* to use Java. If a company needs a highly secure banking system, they choose Java because of its "Robust" and "Secure" features. Knowing these concepts helps you write better code and easily clear interview screening rounds.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `Java's architecture is designed from the ground up to support these features:

- **Simple:** It removes complex features found in older languages like C++ (such as explicit pointers and operator overloading).
- **Object-Oriented:** Everything is modeled as an "Object", making code reusable and organized.
- **Robust (Strong):** It has strong memory management, checks code for errors before it runs, and handles runtime errors gracefully.
- **Secure:** Programs run inside a virtual "sandbox" (the JVM), preventing malicious code from directly attacking the host computer.
- **Multithreaded:** It can break a program into smaller threads and run them simultaneously.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Think of Java's **Robustness** and **Security** like a modern **electric car**. 

If an electric car detects a battery issue, it doesn't just explode; it safely shuts down and alerts the driver (Robustness/Exception Handling). Also, the computer controlling the car's brakes is completely isolated from the car's entertainment system, so a virus in the music player can't affect the brakes (Security/Sandboxing).`
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Portable:** Bytecode can be carried to any system.
- **High Performance:** The Just-In-Time (JIT) compiler speeds up execution significantly.
- **Distributed:** Easily allows computers to work together over the internet (useful for remote servers).
- **Dynamic:** Can link new class libraries, methods, and objects dynamically at runtime.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Confusing Platform-Independent with Fast:** Platform independence adds an extra translation step (Bytecode to Machine code), which historically made Java slightly slower than C, though modern JIT compilers have mostly fixed this.
- **Assuming Java handles ALL security:** Java's environment is secure, but a developer can still write insecure logic (like bad password hashing).`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: What makes Java Robust?**
> Strong type checking, automatic garbage collection, and powerful exception handling mechanisms make Java robust.

**Q: Does Java support explicit pointers? Why?**
> No, Java does not support explicit pointers. This is to ensure security and prevent unauthorized memory access.

**Q: What is a JIT compiler?**
> Just-In-Time (JIT) compiler improves performance by compiling bytecode into native machine code right before execution.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Java's core features include being simple, object-oriented, portable, robust, secure, and multithreaded. These buzzwords describe exactly why Java is the industry standard for building safe and reliable enterprise software.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Is Java completely secure?**
No language is 100% secure, but Java's architecture eliminates many common vulnerabilities found in older languages like C/C++.

**Why is Java called dynamic?**
Because it can adapt to an evolving environment. It allows you to dynamically load classes on demand without recompiling the entire program.`
    }
  ]
};

export const jvmJreJdk: Article = {
  slug: "jvm-vs-jre-vs-jdk",
  title: "JVM vs JRE vs JDK",
  description: "Demystifying the core components of the Java architecture. Understand the exact differences between JVM, JRE, and JDK.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "8 min read",
  keywords: ["JVM", "JRE", "JDK", "Java architecture", "Java virtual machine"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `When you first start learning Java, you immediately get hit with three confusing abbreviations: **JDK, JRE, and JVM**. 

They sound like random alphabet soup, but they are the entire foundation of how Java works. If you want to write a Java program, you need to know exactly what these three tools do and how they fit inside each other.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `These three are the core layers of the Java environment:
- **JVM (Java Virtual Machine):** The engine that actually runs the code.
- **JRE (Java Runtime Environment):** The package containing the JVM plus ready-made code libraries. It's everything you need to *play/run* a Java program.
- **JDK (Java Development Kit):** The complete toolkit. It contains the JRE, plus all the tools you need to *write, compile, and debug* Java code.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `If you don't understand the difference, you won't know what to install on your computer. 
- If you are just a **user** playing a Java-based game (like Minecraft), you only need the JRE.
- If you are a **developer** writing Java code, you *must* install the JDK.
Knowing this architecture is also a guaranteed question in every entry-level Java interview.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `Think of them as nesting dolls (one inside the other):

1. **JVM (The Engine):** It reads the Java Bytecode and translates it into machine code (0s and 1s) for your specific operating system. It exists only when your program is running.
2. **JRE (The Environment):** \`JRE = JVM + Core Libraries (Packages)\`. It provides the physical environment for the JVM to exist in.
3. **JDK (The Kit):** \`JDK = JRE + Development Tools (javac, java, javadoc)\`. The tool \`javac\` (Java Compiler) converts your human-readable \`.java\` files into the Bytecode that the JVM needs.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Let's use a **Restaurant Analogy**:

- **JVM:** The **Stove**. It does the actual cooking (execution).
- **JRE:** The **Kitchen**. It has the stove (JVM), plus the pots, pans, and ingredients (Core Libraries) needed to cook the meal. If you have a kitchen, you can cook and eat food.
- **JDK:** The **Entire Restaurant**. It contains the kitchen (JRE), but also the chefs, recipe books, and menus (Development Tools) needed to invent and create *new* meals.`
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Separation of Concerns:** Users don't have to download heavy development tools (JDK) just to run a program; they only need the JRE.
- **Cross-Platform:** The JVM is platform-dependent (Windows has its own JVM, Mac has its own), which makes Java code platform-independent.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Thinking the JVM is a physical hardware component:** It is a *virtual* machine. It is just software that acts like a computer processor.
- **Installing JRE instead of JDK:** Beginners often install the JRE and wonder why their code editor says "javac command not found". You must install the JDK to write code.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: What is the main difference between JDK and JRE?**
> JRE is used only to execute Java programs, whereas JDK is used to develop and execute Java programs.

**Q: Is the JVM platform-independent?**
> No! The JVM is **platform-dependent**. There are different JVMs for Windows, Linux, and Mac. Because the JVM handles the platform specifics, it allows your Java *code* to be platform-independent.

**Q: What does the 'javac' tool do?**
> It is the Java Compiler, found in the JDK, which converts \`.java\` source files into \`.class\` bytecode files.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `JVM runs the code. JRE provides the libraries for JVM to run. JDK provides the tools to write the code. \`JDK > JRE > JVM\`. As a developer, always install the JDK.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Do I need all three?**
If you are a developer, yes. But installing the JDK automatically gives you the JRE and JVM inside it.

**Can I run Java without a JVM?**
No. The JVM is absolutely mandatory to translate Bytecode into machine code.`
    }
  ]
};

export const howJavaWorks: Article = {
  slug: "how-java-works-internally",
  title: "How Java Works Internally",
  description: "Take a deep dive into the internal workflow of Java. See exactly what happens from the moment you hit 'run' to the execution on the CPU.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "9 min read",
  keywords: ["How Java works", "Java internal architecture", "Bytecode", "JIT compiler", "Classloader"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `You write a few lines of Java code, click a green 'Run' button in your editor, and instantly text pops up on the screen. It feels like magic.

But underneath that button click, Java is performing a beautifully choreographed dance. It is translating, checking, loading, and executing files at lightning speed. Let's peel back the curtain and see exactly how Java goes from human-readable text to machine-level execution.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `The internal working of Java refers to the two-step execution process: **Compilation** and **Interpretation**. 

Unlike older languages like C, which compile directly to machine code, Java compiles into an intermediate state first. This hybrid approach is the secret sauce behind Java's success.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `If your program is running slowly or crashing with memory errors, you can't fix it unless you know how the JVM is handling your code. Understanding the internal workings elevates you from a "coder" to a true "software engineer".`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `Here is the step-by-step life cycle of a Java program:

1. **Writing:** You write source code in a \`.java\` file.
2. **Compilation:** The Java Compiler (\`javac\`) checks for syntax errors. If clean, it converts the code into **Bytecode** and saves it as a \`.class\` file.
3. **Classloader:** The JVM wakes up. A subsystem called the *Classloader* takes your \`.class\` file and loads it into the RAM.
4. **Bytecode Verification:** The JVM checks the Bytecode to ensure it contains no malicious instructions that could harm the operating system.
5. **Execution Engine:** This is where the magic happens. The JVM uses an **Interpreter** to read the Bytecode line by line. Simultaneously, the **JIT (Just-In-Time) Compiler** scans for frequently used code and compiles it directly to machine code to speed things up.
6. **Hardware:** The final 0s and 1s are fed to the CPU, and your program runs.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Imagine a **United Nations Meeting**:

1. You (the **Programmer**) write a speech in English (the **Source Code**).
2. A translator (the **Java Compiler**) writes down an optimized, universal version of your speech (the **Bytecode**).
3. The UN Delegates from France, Japan, and Brazil (the **Operating Systems**) are in the room. 
4. Each delegate has a personal earpiece translator (the **JVM**). The earpiece instantly translates the universal speech into their specific native language (the **Machine Code**).`
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Security:** The Bytecode verifier ensures that bad code is stopped *before* it reaches the hardware.
- **Portability:** Because the compiler stops at Bytecode, you never have to recompile your code when moving from a Windows machine to a Linux server.
- **Performance Optimization:** The JIT compiler learns which parts of your code run the most (hot spots) and optimizes them in real-time.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Thinking Java is strictly interpreted:** Java is **both** compiled (Source to Bytecode) and interpreted (Bytecode to Machine Code).
- **Modifying the .class file:** Never try to edit a \`.class\` file manually. If you want to change the code, edit the \`.java\` file and recompile.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: What is a Classloader in Java?**
> A Classloader is a subsystem of the JVM responsible for loading \`.class\` files into memory dynamically when they are needed.

**Q: Explain the role of the JIT Compiler.**
> The Just-In-Time compiler improves execution speed by compiling frequently executed bytecode into native machine code at runtime, rather than interpreting it line by line every time.

**Q: Is Java compiled or interpreted?**
> Java is a hybrid. It is first compiled into Bytecode, and then that Bytecode is interpreted by the JVM at runtime.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Java works in two main steps. First, the compiler converts your \`.java\` file into a \`.class\` Bytecode file. Second, the JVM loads this Bytecode, verifies it for security, and uses an Interpreter and JIT Compiler to execute it on your computer's CPU.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Can anyone read my Bytecode?**
Yes, Bytecode can be reverse-engineered back into readable Java code using tools called "Decompilers." This is why companies often "obfuscate" their code before releasing it.

**Why is the JIT compiler needed if we have an interpreter?**
Interpreters are slow because they translate code line by line every single time. The JIT compiler memorizes the translation for heavy tasks, making the program run significantly faster.`
    }
  ]
};

export const oopConcepts: Article = {
  slug: "oop-concepts-in-java",
  title: "OOP Concepts in Java",
  description: "A crystal clear explanation of Object-Oriented Programming (OOP) in Java. Master the 4 pillars of OOP with relatable examples.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "12 min read",
  keywords: ["OOP concepts", "Object-Oriented Programming", "Java OOPs", "Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Imagine building a massive LEGO city. If you throw all the bricks into one giant pile, finding the right piece becomes a nightmare. But if you organize them into boxes—one for wheels, one for windows, one for people—building becomes fast, fun, and manageable.

**Object-Oriented Programming (OOP)** is exactly like organizing those LEGOs. Instead of writing thousands of lines of messy code from top to bottom, we group our code into logical, reusable "objects".`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `OOP is a programming paradigm (a style of writing code) that revolves around the concept of **Objects**. An object is a software bundle that has **state** (data/variables) and **behavior** (functions/methods).

Java is heavily built around OOP. In Java, almost everything must be placed inside an Object or a Class.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Without OOP, building complex apps like Netflix, Uber, or a Banking system would be impossible. 

- **Maintainability:** If a bug occurs in the "Payment" object, you know exactly where to look.
- **Reusability:** You can write code for a "User" once, and reuse it for "Customers", "Drivers", and "Admins".
- **Teamwork:** In a team of 50 developers, everyone can work on different objects simultaneously without breaking each other's code.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `OOP relies on **4 Main Pillars**:

1. **Encapsulation:** Wrapping data (variables) and code (methods) together as a single unit, and hiding the sensitive data from outside interference.
2. **Inheritance:** Creating new classes based on existing classes to reuse code (e.g., A \`Dog\` inherits from an \`Animal\`).
3. **Polymorphism:** The ability of an object to take on many forms. A single action can behave differently based on the object performing it.
4. **Abstraction:** Hiding complex implementation details and showing only the essential features to the user.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Let's use a **Smartphone** to understand the 4 pillars:

- **Encapsulation:** The battery and circuits are wrapped inside a sleek metal case. You can't touch the wires directly; you interact with it using buttons and the screen.
- **Inheritance:** An \`iPhone 15\` inherits all the basic phone features (calling, texting) from the original \`MobilePhone\` blueprint, but adds new features like a better camera.
- **Polymorphism:** If you press the "Power Button" (same action) on an iPhone, it locks the screen. If you hold the "Power Button", it opens Siri. The same button does different things based on the context.
- **Abstraction:** When you take a photo, you just tap a button. You don't need to know the complex algorithms calculating light, focus, and shutter speed behind the scenes.`
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Code Reusability:** Write once, use everywhere.
- **Security:** Data hiding (Encapsulation) prevents unauthorized access to internal variables.
- **Scalability:** Easy to add new features without rewriting existing systems.
- **Clear Structure:** Maps perfectly to real-world scenarios.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Everything is Public:** Beginners often make all variables \`public\`, destroying Encapsulation. Always make variables \`private\` and use getter/setter methods.
- **Deep Inheritance Trees:** Creating too many layers of inheritance (Class A inherits B inherits C inherits D) makes the code extremely confusing. Favor simple, shallow relationships.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Name the 4 pillars of OOP.**
> Encapsulation, Inheritance, Polymorphism, and Abstraction.

**Q: Why do we use Encapsulation?**
> To protect the internal state of an object from unintended modification and to hide complexity.

**Q: Can we achieve 100% OOP in Java?**
> No, because Java uses primitive data types (like int, boolean, float) which are not objects.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Object-Oriented Programming (OOP) organizes code into reusable Objects based on real-world entities. By utilizing Encapsulation (hiding data), Inheritance (reusing code), Polymorphism (flexibility), and Abstraction (simplifying usage), OOP allows us to build massively complex and secure software systems.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Is OOP the only way to write code?**
No, there are other paradigms like Procedural Programming (used in C) and Functional Programming. However, OOP is the industry standard for enterprise software.

**Do I have to use all 4 pillars in every program?**
No. You use the pillars as tools when they are needed to solve specific design problems in your application.`
    }
  ]
};

export const javaBasicsArticles = [whatIsJava, featuresOfJava, jvmJreJdk, howJavaWorks, oopConcepts];
