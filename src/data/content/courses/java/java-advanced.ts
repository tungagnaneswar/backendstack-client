import type { Course } from "../index";

export const controlConstructors: Course = {
    slug: "control-constructors-in-java",
    title: "Control Constructors",
    description: "Learn how to control object creation in Java using constructors — including copy constructors, constructor chaining, private constructors, and the Singleton pattern.",
    category: "Java Programming",
    author: "Gnanadhan",
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: "8 min read",
    keywords: ["Control Constructors", "Constructor chaining", "Copy constructor", "Private constructor", "Singleton pattern", "Java"],
    sections: [
        {
            id: "easy-intro",
            title: "Easy Introduction",
            content: `Imagine you own a luxury car showroom. You don't just let anyone walk in and build a car however they want. You **control** how each car is assembled — some customers pick a preset model, some customize certain features, and some VIPs get an exact copy of an existing car.

In Java, **Control Constructors** is all about taking charge of how your objects are created. Instead of blindly using \`new\`, you use techniques like constructor chaining, copy constructors, and private constructors to enforce rules, avoid duplication, and even restrict object creation entirely.`
        },
        {
            id: "what-is-it",
            title: "What is it?",
            content: `Control Constructors refer to advanced constructor techniques that give you fine-grained control over object creation:

1. **Constructor Chaining** — One constructor calls another constructor within the same class using \`this()\`, or calls the parent class constructor using \`super()\`.
2. **Copy Constructor** — A constructor that creates a new object as a copy of an existing object.
3. **Private Constructor** — A constructor marked \`private\` so that no external class can create objects directly.
4. **Singleton Pattern** — Uses a private constructor to guarantee only ONE instance of a class ever exists.`
        },
        {
            id: "why-important",
            title: "Why it is important?",
            content: `Without controlling constructors, your code can become chaotic:
- **Duplicate code** across multiple constructors (violating DRY principle).
- **Invalid objects** created with missing or wrong data.
- **Uncontrolled instances** — sometimes you NEED to restrict how many objects exist (e.g., a database connection pool manager).

Mastering constructor control is what separates a beginner Java developer from an intermediate one. It's also a **favorite interview topic**.`
        },
        {
            id: "how-it-works",
            title: "How it works",
            content: `### Constructor Chaining with \`this()\`
When you have multiple constructors, instead of repeating initialization logic, one constructor calls another:
- \`this()\` must be the **first statement** in the constructor.
- It avoids code duplication and centralizes validation logic.

### Constructor Chaining with \`super()\`
A child class constructor calls the parent class constructor using \`super()\`:
- \`super()\` must also be the **first statement**.
- If you don't write \`super()\`, Java automatically inserts a no-argument \`super()\` call.

### Copy Constructor
Java doesn't have a built-in copy constructor like C++, but you can write one manually — a constructor that takes an object of the same class as a parameter and copies its fields.

### Private Constructor
By making a constructor \`private\`, you prevent external classes from using \`new\`. This is the foundation of the **Singleton** and **Factory** design patterns.`
        },
        {
            id: "real-world-example",
            title: "Real-world example",
            content: `**Constructor Chaining:** When you order a pizza, the default is a Medium cheese pizza. If you say "Large", the system just upgrades the size but keeps the default cheese. If you say "Large Pepperoni", it upgrades both. Each option builds on the previous defaults — that's chaining.

**Copy Constructor:** A photocopy machine. You put an original document in, and it produces an exact copy — a new, independent document with the same content.

**Singleton:** Think of the **President of a country**. There can only be ONE president at a time. No matter how many times you "request" a president, you always get the same person. That's the Singleton pattern.`
        },
        {
            id: "code-example",
            title: "Code example",
            content: `\`\`\`java
// === CONSTRUCTOR CHAINING ===
class Pizza {
    String size;
    String topping;
    boolean extraCheese;

    // Full constructor
    Pizza(String size, String topping, boolean extraCheese) {
        this.size = size;
        this.topping = topping;
        this.extraCheese = extraCheese;
    }

    // Chained: defaults to no extra cheese
    Pizza(String size, String topping) {
        this(size, topping, false);
    }

    // Chained: defaults to "Cheese" topping
    Pizza(String size) {
        this(size, "Cheese");
    }

    // Chained: defaults to "Medium"
    Pizza() {
        this("Medium");
    }
}

// === COPY CONSTRUCTOR ===
class Student {
    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    // Copy Constructor
    Student(Student other) {
        this.name = other.name;
        this.age = other.age;
    }
}

// === SINGLETON PATTERN ===
class DatabaseConnection {
    private static DatabaseConnection instance;

    // Private constructor — no one else can call new
    private DatabaseConnection() {
        System.out.println("Connection created.");
    }

    public static DatabaseConnection getInstance() {
        if (instance == null) {
            instance = new DatabaseConnection();
        }
        return instance;
    }
}

public class Main {
    public static void main(String[] args) {
        // Chaining
        Pizza p1 = new Pizza();            // Medium, Cheese, no extra cheese
        Pizza p2 = new Pizza("Large", "Pepperoni", true);

        // Copy
        Student s1 = new Student("Rahul", 21);
        Student s2 = new Student(s1); // Exact copy of s1

        // Singleton
        DatabaseConnection db1 = DatabaseConnection.getInstance();
        DatabaseConnection db2 = DatabaseConnection.getInstance();
        System.out.println(db1 == db2); // true — same object!
    }
}
\`\`\``
        },
        {
            id: "key-advantages",
            title: "Key advantages",
            content: `- **DRY Principle:** Constructor chaining eliminates repeated initialization code.
- **Safe Copies:** Copy constructors let you duplicate objects without sharing references (avoiding accidental mutations).
- **Controlled Creation:** Private constructors let YOU decide how and when objects are created.
- **Design Patterns:** These techniques are the foundation for Singleton, Factory, and Builder patterns — essential for real-world Java projects.`
        },
        {
            id: "common-mistakes",
            title: "Common mistakes",
            content: `- **Calling \`this()\` and \`super()\` together:** You cannot have both \`this()\` and \`super()\` in the same constructor. Only one can be the first statement.
- **Shallow copy in Copy Constructor:** If your object contains reference types (like an ArrayList), copying the reference means both objects share the same list. You need a **deep copy** to make them truly independent.
- **Thread-unsafe Singleton:** The basic Singleton shown above is not thread-safe. In multi-threaded apps, two threads could create two instances simultaneously. Use \`synchronized\` or the "Bill Pugh" approach.`
        },
        {
            id: "interview-questions",
            title: "Interview questions",
            content: `**Q: Can you use \`this()\` and \`super()\` in the same constructor?**
> No. Both must be the first statement, so only one is allowed per constructor.

**Q: What is the difference between a Copy Constructor and \`clone()\`?**
> A Copy Constructor is a regular constructor you write yourself — it's clean and type-safe. \`clone()\` uses the \`Cloneable\` interface which is considered broken by many experts (including Joshua Bloch in "Effective Java").

**Q: How do you make a Singleton thread-safe?**
> Use \`synchronized\` on the \`getInstance()\` method, or use the Bill Pugh Singleton (inner static helper class), or use an \`enum\` Singleton.`
        },
        {
            id: "quick-summary",
            title: "Quick summary",
            content: `Control Constructors give you power over how objects are born. Use constructor chaining (\`this()\` / \`super()\`) to avoid duplicate code, copy constructors to clone objects safely, and private constructors to restrict or control object creation (Singleton, Factory patterns).`
        },
        {
            id: "faq",
            title: "FAQ",
            content: `**Can a class have both \`this()\` chaining and \`super()\` calls?**
Yes, but not in the same constructor. One constructor can use \`this()\` to chain to another, and the final constructor in the chain can call \`super()\`.

**When should I use a Copy Constructor vs a Builder pattern?**
Use a Copy Constructor when you want a simple clone of an existing object. Use the Builder pattern when constructing complex objects with many optional parameters.`
        }
    ]
};

export const multithreading: Course = {
    slug: "multithreading-in-java",
    title: "Multithreading",
    description: "Master Multithreading in Java. Learn how to run multiple tasks simultaneously using Threads, Runnable, synchronization, and thread lifecycle.",
    category: "Java Programming",
    author: "Gnanadhan",
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: "10 min read",
    keywords: ["Multithreading", "Java threads", "Runnable", "synchronized", "Thread lifecycle", "Concurrency"],
    sections: [
        {
            id: "easy-intro",
            title: "Easy Introduction",
            content: `Imagine a restaurant kitchen. If there's only **one chef**, customers wait forever because the chef cooks one dish at a time. But if there are **multiple chefs** working simultaneously — one grilling, one chopping, one plating — orders get completed much faster.

In Java, **Multithreading** is like having multiple chefs. Instead of your program doing one thing at a time (single-threaded), it can perform multiple tasks **concurrently** — downloading a file while updating the UI while processing data — all at once.`
        },
        {
            id: "what-is-it",
            title: "What is it?",
            content: `A **Thread** is the smallest unit of execution within a program. Every Java program has at least one thread — the **main thread**.

**Multithreading** is the ability to run multiple threads simultaneously within a single program. Each thread runs independently but shares the same memory space (heap) of the process.

Java provides two ways to create threads:
1. **Extending the \`Thread\` class**
2. **Implementing the \`Runnable\` interface** (preferred)`
        },
        {
            id: "why-important",
            title: "Why it is important?",
            content: `Modern applications MUST be multi-threaded:
- **Web servers** handle thousands of requests simultaneously — each request runs on its own thread.
- **Mobile apps** must keep the UI responsive while loading data in the background.
- **Games** need to render graphics, process input, and play sound all at the same time.
- **Big Data** tools process massive datasets by splitting work across multiple threads.

Without multithreading, your program would freeze every time it performs a long-running task like reading a file or calling an API.`
        },
        {
            id: "how-it-works",
            title: "How it works",
            content: `### Thread Lifecycle
A thread goes through these states:

1. **New** — Thread object is created but \`start()\` hasn't been called.
2. **Runnable** — \`start()\` is called. The thread is ready to run and waiting for CPU time.
3. **Running** — The thread is actively executing its \`run()\` method.
4. **Blocked/Waiting** — The thread is paused (waiting for a lock, sleeping, or waiting for another thread).
5. **Terminated (Dead)** — The \`run()\` method has completed. The thread cannot be restarted.

### Key Rules
- Always call \`start()\`, never call \`run()\` directly. Calling \`run()\` executes the code on the current thread (no new thread is created).
- The **Thread Scheduler** (part of JVM) decides which thread runs when. You cannot control the exact order.
- Threads share **Heap memory** but have their own **Stack memory**.`
        },
        {
            id: "real-world-example",
            title: "Real-world example",
            content: `Think of a **music streaming app** like Spotify:
- **Thread 1:** Streams and decodes the audio data from the server.
- **Thread 2:** Updates the progress bar and song timer on the UI.
- **Thread 3:** Pre-loads the next song in the queue.
- **Thread 4:** Logs your listening history to the server.

All four tasks happen at the same time. If Spotify were single-threaded, the entire app would freeze every time it loaded a new song.`
        },
        {
            id: "code-example",
            title: "Code example",
            content: `\`\`\`java
// === METHOD 1: Extending Thread class ===
class MyThread extends Thread {
    @Override
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println(Thread.currentThread().getName() + " - Count: " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) { e.printStackTrace(); }
        }
    }
}

// === METHOD 2: Implementing Runnable (Preferred) ===
class MyTask implements Runnable {
    @Override
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println(Thread.currentThread().getName() + " - Task: " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) { e.printStackTrace(); }
        }
    }
}

// === SYNCHRONIZATION EXAMPLE ===
class BankAccount {
    private int balance = 1000;

    // synchronized ensures only ONE thread can execute this at a time
    public synchronized void withdraw(int amount) {
        if (balance >= amount) {
            System.out.println(Thread.currentThread().getName() + " withdrawing: " + amount);
            balance -= amount;
            System.out.println("Remaining balance: " + balance);
        } else {
            System.out.println("Insufficient funds for " + Thread.currentThread().getName());
        }
    }
}

public class Main {
    public static void main(String[] args) {
        // Method 1
        MyThread t1 = new MyThread();
        t1.setName("Thread-A");
        t1.start();

        // Method 2
        Thread t2 = new Thread(new MyTask(), "Thread-B");
        t2.start();

        // Synchronization demo
        BankAccount account = new BankAccount();
        Thread user1 = new Thread(() -> account.withdraw(700), "Alice");
        Thread user2 = new Thread(() -> account.withdraw(700), "Bob");
        user1.start();
        user2.start();
    }
}
\`\`\``
        },
        {
            id: "key-advantages",
            title: "Key advantages",
            content: `- **Performance:** Utilize multiple CPU cores to execute tasks in parallel.
- **Responsiveness:** Keep the UI alive while background tasks run.
- **Resource Sharing:** Threads within the same process share memory, making communication efficient.
- **Scalability:** Server applications can handle thousands of concurrent connections using thread pools.`
        },
        {
            id: "common-mistakes",
            title: "Common mistakes",
            content: `- **Calling \`run()\` instead of \`start()\`:** \`t.run()\` does NOT create a new thread. It just runs the method on the current thread like a normal method call.
- **Race Conditions:** When two threads read and write the same variable without synchronization, you get unpredictable results. Always use \`synchronized\` or locks for shared data.
- **Deadlock:** Two threads each holding a lock that the other needs, causing both to wait forever. Avoid by always acquiring locks in a consistent order.
- **Not handling InterruptedException:** When a thread is sleeping or waiting, it can be interrupted. Always handle this exception properly.`
        },
        {
            id: "interview-questions",
            title: "Interview questions",
            content: `**Q: What is the difference between \`extends Thread\` and \`implements Runnable\`?**
> \`Runnable\` is preferred because Java doesn't support multiple inheritance. If you extend \`Thread\`, you can't extend any other class. With \`Runnable\`, your class can still extend another class.

**Q: What is the difference between \`sleep()\` and \`wait()\`?**
> \`sleep()\` pauses the current thread for a specified time but does NOT release the lock. \`wait()\` releases the lock and waits until another thread calls \`notify()\` or \`notifyAll()\` on the same object.

**Q: What is a Daemon thread?**
> A Daemon thread runs in the background (e.g., Garbage Collector). The JVM exits when only Daemon threads are left — it doesn't wait for them to finish. Set a thread as daemon using \`t.setDaemon(true)\` before calling \`start()\`.

**Q: What is a Thread Pool?**
> Instead of creating a new thread for every task (expensive), a Thread Pool reuses a fixed number of pre-created threads. Java provides \`ExecutorService\` for this.`
        },
        {
            id: "quick-summary",
            title: "Quick summary",
            content: `Multithreading allows a Java program to execute multiple tasks concurrently. Create threads by extending \`Thread\` or implementing \`Runnable\`. Use \`synchronized\` to protect shared data from race conditions. Always call \`start()\` (not \`run()\`) to launch a new thread.`
        },
        {
            id: "faq",
            title: "FAQ",
            content: `**How many threads can I create in Java?**
There's no hard limit in Java itself, but the OS and available memory impose practical limits. For most applications, use a Thread Pool (\`ExecutorService\`) instead of creating thousands of individual threads.

**Is multithreading always faster?**
Not always. If your task is CPU-bound and you have a single-core CPU, multithreading adds overhead from context switching. Multithreading shines when you have I/O-bound tasks or multiple CPU cores.`
        }
    ]
};

export const exceptionHandling: Course = {
    slug: "exception-handling-in-java",
    title: "Exception Handling",
    description: "Master Exception Handling in Java. Learn try-catch-finally, checked vs unchecked exceptions, custom exceptions, and best practices for writing robust code.",
    category: "Java Programming",
    author: "Gnanadhan",
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: "9 min read",
    keywords: ["Exception Handling", "try catch", "throws", "Custom Exception", "Checked Unchecked", "Java error handling"],
    sections: [
        {
            id: "easy-intro",
            title: "Easy Introduction",
            content: `Imagine you're driving on a highway and suddenly there's a pothole. If you have no steering control, you crash. But if you're prepared, you swerve around it and keep driving safely.

In Java, **Exceptions** are those potholes — unexpected problems that occur while your program is running (like dividing by zero, accessing a null object, or reading a missing file). **Exception Handling** is your steering wheel — it lets your program detect the problem, handle it gracefully, and keep running instead of crashing.`
        },
        {
            id: "what-is-it",
            title: "What is it?",
            content: `An **Exception** is an event that disrupts the normal flow of a program's execution. It is an object that the JVM creates when something goes wrong at runtime.

**Exception Handling** is the mechanism to catch these errors and respond to them — instead of letting the program crash with an ugly error message.

Java's exception hierarchy:
- \`Throwable\` (root)
  - \`Error\` — Serious problems the application should NOT try to handle (e.g., \`OutOfMemoryError\`, \`StackOverflowError\`).
  - \`Exception\` — Problems the application CAN and SHOULD handle.
    - **Checked Exceptions** — Must be handled at compile-time (e.g., \`IOException\`, \`SQLException\`).
    - **Unchecked Exceptions (RuntimeException)** — Occur at runtime (e.g., \`NullPointerException\`, \`ArrayIndexOutOfBoundsException\`).`
        },
        {
            id: "why-important",
            title: "Why it is important?",
            content: `Without exception handling, a single unexpected error crashes your entire application. Imagine:
- A banking app crashing mid-transaction because of a network error — your money disappears.
- A web server going down because one user submitted an invalid form.

Exception handling ensures your program:
1. **Doesn't crash** — It catches errors and continues running.
2. **Gives meaningful feedback** — Instead of a stack trace, users see "Invalid input, please try again."
3. **Cleans up resources** — Files, database connections, and sockets get properly closed even when errors occur.`
        },
        {
            id: "how-it-works",
            title: "How it works",
            content: `Java provides five keywords for exception handling:

1. **\`try\`** — Wrap risky code inside a try block.
2. **\`catch\`** — Define what to do if a specific exception occurs.
3. **\`finally\`** — Code that ALWAYS runs, whether an exception occurred or not (cleanup code).
4. **\`throw\`** — Manually throw an exception using \`throw new ExceptionType()\`.
5. **\`throws\`** — Declare in the method signature that this method might throw an exception (passes responsibility to the caller).

### The Flow
1. JVM executes the code inside \`try\`.
2. If an exception occurs, JVM stops the try block and jumps to the matching \`catch\` block.
3. If no exception occurs, the \`catch\` block is skipped.
4. The \`finally\` block executes regardless — exception or not.`
        },
        {
            id: "real-world-example",
            title: "Real-world example",
            content: `**ATM Machine:**
- You insert your card and request ₹50,000 (\`try\` block).
- The machine checks your balance. If insufficient, it shows "Insufficient Funds" instead of crashing (\`catch\` block for InsufficientBalanceException).
- If the network fails mid-transaction, it shows "Transaction failed, please try again" (\`catch\` block for NetworkException).
- Regardless of success or failure, the ATM **always ejects your card** (\`finally\` block).`
        },
        {
            id: "code-example",
            title: "Code example",
            content: `\`\`\`java
// === BASIC TRY-CATCH-FINALLY ===
public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int result = 10 / 0; // ArithmeticException!
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Error: Cannot divide by zero!");
            System.out.println("Details: " + e.getMessage());
        } finally {
            System.out.println("Cleanup done. This always executes.");
        }
    }
}

// === MULTIPLE CATCH BLOCKS ===
public class MultiCatch {
    public static void main(String[] args) {
        try {
            int[] nums = {1, 2, 3};
            System.out.println(nums[10]); // ArrayIndexOutOfBoundsException
        } catch (ArithmeticException e) {
            System.out.println("Math error!");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index error: " + e.getMessage());
        } catch (Exception e) {
            System.out.println("Some other error occurred.");
        }
    }
}

// === THROW & THROWS ===
class Validator {
    // 'throws' declares that this method might throw an exception
    public static void validateAge(int age) throws IllegalArgumentException {
        if (age < 18) {
            // 'throw' manually creates and throws an exception
            throw new IllegalArgumentException("Age must be 18 or above. Got: " + age);
        }
        System.out.println("Access granted!");
    }
}

// === CUSTOM EXCEPTION ===
class InsufficientFundsException extends Exception {
    private double amount;

    public InsufficientFundsException(double amount) {
        super("Insufficient funds. Shortfall: $" + amount);
        this.amount = amount;
    }

    public double getShortfall() {
        return amount;
    }
}

class BankAccount {
    private double balance = 500;

    public void withdraw(double amount) throws InsufficientFundsException {
        if (amount > balance) {
            throw new InsufficientFundsException(amount - balance);
        }
        balance -= amount;
        System.out.println("Withdrawn: $" + amount + " | Remaining: $" + balance);
    }
}
\`\`\``
        },
        {
            id: "key-advantages",
            title: "Key advantages",
            content: `- **Program Stability:** Your application continues running even when unexpected errors occur.
- **Separation of Concerns:** Error-handling code is separated from normal business logic, making code cleaner.
- **Propagation:** Exceptions can travel up the call stack until a suitable handler is found.
- **Custom Exceptions:** You can create domain-specific exceptions that carry meaningful context about what went wrong.`
        },
        {
            id: "common-mistakes",
            title: "Common mistakes",
            content: `- **Catching generic \`Exception\`:** Don't write \`catch (Exception e)\` everywhere. Catch specific exceptions so you know exactly what went wrong.
- **Empty catch blocks:** Writing \`catch (Exception e) { }\` silently swallows errors. At minimum, log the exception.
- **Using exceptions for flow control:** Don't use try-catch instead of if-else for normal logic. Exceptions are for *exceptional* situations, not regular conditions.
- **Not closing resources:** Always use **try-with-resources** for files, streams, and connections to ensure they're closed even if an exception occurs.`
        },
        {
            id: "interview-questions",
            title: "Interview questions",
            content: `**Q: What is the difference between Checked and Unchecked exceptions?**
> **Checked exceptions** (subclasses of \`Exception\` but NOT \`RuntimeException\`) must be handled at compile time — either with try-catch or declared with \`throws\`. **Unchecked exceptions** (subclasses of \`RuntimeException\`) are not checked at compile time.

**Q: What is the difference between \`throw\` and \`throws\`?**
> \`throw\` is used inside a method to actually throw an exception object. \`throws\` is used in the method signature to declare that the method might throw certain exceptions.

**Q: Can \`finally\` block be skipped?**
> Only in extreme cases: if \`System.exit()\` is called, or if the JVM crashes, or if the thread is killed. In normal circumstances, \`finally\` ALWAYS runs.

**Q: What is try-with-resources?**
> Introduced in Java 7, it automatically closes resources (classes implementing \`AutoCloseable\`) when the try block exits. Example: \`try (FileReader fr = new FileReader("file.txt")) { ... }\``
        },
        {
            id: "quick-summary",
            title: "Quick summary",
            content: `Exception Handling prevents your Java program from crashing when unexpected errors occur. Use \`try-catch-finally\` to handle exceptions gracefully, \`throw\` to create exceptions manually, and \`throws\` to declare them. Always catch specific exceptions, never leave catch blocks empty, and use try-with-resources for auto-closing resources.`
        },
        {
            id: "faq",
            title: "FAQ",
            content: `**Should I create custom exceptions or use built-in ones?**
Use built-in exceptions when they fit (like \`IllegalArgumentException\`). Create custom exceptions when you need domain-specific error types that carry additional context relevant to your application.

**Can I have a try block without catch?**
Yes, but only if you have a \`finally\` block. \`try-finally\` (without catch) is valid — the exception will propagate up but the finally block still runs.`
        }
    ]
};

export const javaAdvancedCourses = [controlConstructors, multithreading, exceptionHandling];
