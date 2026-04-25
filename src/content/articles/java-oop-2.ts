import type { Article } from "./index";

export const polymorphism: Article = {
  slug: "polymorphism-in-java",
  title: "Polymorphism",
  description: "Understand Polymorphism in Java. Learn how a single entity can take multiple forms, making your code highly flexible and reusable.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Polymorphism", "Java Polymorphism", "Compile time polymorphism", "Runtime polymorphism"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Think of water. It can be a solid (ice), a liquid (water), or a gas (steam). It's the same fundamental substance, but it takes on different forms depending on the temperature.

In Java, **Polymorphism** (which literally means "many forms") is the ability of a single method, object, or variable to take on multiple forms and behave differently based on the situation.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `Polymorphism is one of the four main pillars of Object-Oriented Programming (OOP). It allows you to define one interface or method and have multiple implementations. 

There are two main types in Java:
1. **Compile-time Polymorphism (Static Binding):** Achieved using Method Overloading.
2. **Runtime Polymorphism (Dynamic Binding):** Achieved using Method Overriding.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Polymorphism allows you to write generic, flexible code. For example, instead of writing separate methods like \`feedDog()\`, \`feedCat()\`, and \`feedBird()\`, you can write a single \`feed(Animal a)\` method. The code will automatically figure out how to feed the specific animal passed to it.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `**Runtime Polymorphism** is the most powerful form. It works through a concept called "Upcasting".
When a Parent class reference variable points to a Child class object (\`Animal myPet = new Dog();\`), and you call a method (\`myPet.makeSound()\`), the JVM waits until the program is actually running to figure out which specific \`makeSound()\` to execute (the Dog's version).`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Think of a **Smartphone**.
It has a generic "Delivery Application" on it. 
If you use it to order food (Zomato), the delivery mechanism changes to bikes and food boxes. 
If you use it to order furniture (Amazon), the delivery mechanism changes to large trucks. 
The action ("Deliver") is polymorphic—it changes its behavior based on the object (Food vs Furniture).`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
class Animal {
    void makeSound() {
        System.out.println("Generic animal sound...");
    }
}

class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Woof Woof!");
    }
}

class Cat extends Animal {
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Upcasting: Parent reference pointing to Child object
        Animal myAnimal1 = new Dog();
        Animal myAnimal2 = new Cat();

        // Polymorphism in action
        myAnimal1.makeSound(); // Outputs: Woof Woof!
        myAnimal2.makeSound(); // Outputs: Meow!
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Flexibility:** Your methods can process a wide variety of object types.
- **Extensibility:** You can add new child classes (like \`Lion\`) without touching the existing code that processes \`Animal\`s.
- **Simplicity:** Keeps your code clean by reusing the same method names.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Confusing the Reference Type with the Object Type:** In \`Animal a = new Dog()\`, \`a\` is an Animal reference, but the actual object in memory is a Dog. You can only call methods that exist in \`Animal\`, but the Dog's *overridden version* of those methods will run.
- **Trying to override static or private methods:** Runtime polymorphism relies on overriding, and you cannot override \`static\` or \`private\` methods.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: What is Upcasting?**
> Upcasting is casting a subtype (child) to a supertype (parent), e.g., \`Parent p = new Child();\`. It happens automatically and is required for runtime polymorphism.

**Q: Can we achieve runtime polymorphism with data members (variables)?**
> No. Method overriding applies only to methods, not variables. Variables are bound at compile-time.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Polymorphism allows objects to be treated as instances of their parent class rather than their actual class. This lets you write one piece of flexible code that can handle many different types of objects dynamically at runtime.`
    }
  ]
};

export const encapsulation: Article = {
  slug: "encapsulation-in-java",
  title: "Encapsulation",
  description: "Learn Encapsulation in Java. Discover how to protect your object's internal state and hide sensitive data from unauthorized access.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["Encapsulation", "Data Hiding", "Java OOPs", "Getters and Setters"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Think of a medical capsule. The actual medicine (the powder) is safely enclosed inside a hard outer shell. You can swallow the capsule, but you cannot directly touch the powder inside.

In Java, **Encapsulation** is that outer shell. It wraps up your data (variables) and the code that operates on it (methods) into a single unit (the Class), protecting the data from outside interference.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `Encapsulation is an OOP concept that binds together the data and functions that manipulate the data. It is achieved by:
1. Declaring all the variables of a class as \`private\`.
2. Providing \`public\` setter and getter methods to modify and view the variables values.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Without encapsulation, any other part of your program could change your object's data to invalid values. For example, if you have an \`Employee\` object, someone could set \`salary = -50000\`. By encapsulating the salary variable, you can write logic inside the \`setSalary()\` method to reject negative numbers.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `You lock the doors by making variables \`private\`. This means no other class can see or touch them. Then, you provide "windows" (public methods) so other classes can ask for the data or request to change it safely.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
class BankAccount {
    // 1. Private data (Hidden from outside world)
    private double balance;

    // Constructor
    public BankAccount(double initialBalance) {
        if (initialBalance >= 0) {
            this.balance = initialBalance;
        }
    }

    // 2. Public Getter (Read-only access)
    public double getBalance() {
        return balance;
    }

    // 3. Public Setter (Controlled write access)
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited: $" + amount);
        } else {
            System.out.println("Error: Deposit amount must be positive.");
        }
    }
}

public class Main {
    public static void main(String[] args) {
        BankAccount account = new BankAccount(100);
        
        // account.balance = 5000; // ❌ ERROR! balance has private access
        
        account.deposit(50);     // ✅ Valid
        account.deposit(-20);    // ❌ Safely rejected by our logic
        
        System.out.println("Current Balance: $" + account.getBalance());
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Data Hiding:** The user doesn't know *how* the class stores data internally.
- **Control:** You have absolute control over what data is stored in your objects.
- **Read/Write Control:** You can make a variable read-only (by providing only a getter) or write-only (by providing only a setter).`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: What is the difference between Encapsulation and Abstraction?**
> Encapsulation is about **hiding data** to protect it (security/control). Abstraction is about **hiding complexity** to make it easier to use (simplicity).

**Q: How do we achieve Encapsulation?**
> By making instance variables \`private\` and providing \`public\` getter and setter methods.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Encapsulation protects an object's internal state. You make variables private and control access to them using public methods, ensuring data cannot be corrupted by external code.`
    }
  ]
};

export const abstraction: Article = {
  slug: "abstraction-in-java",
  title: "Abstraction",
  description: "Demystify Abstraction in Java. Learn how hiding complex implementation details makes your code incredibly easy to use.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Abstraction", "Abstract class", "Java OOPs", "Hiding complexity"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `When you drive a car, you press the accelerator pedal, and the car goes faster. You don't need to know how the fuel pump injects petrol, how the spark plugs ignite, or how the pistons turn the wheels. 

The car gives you a simple interface (the pedal) and hides the complex engine mechanism. This is **Abstraction**.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `Abstraction is an OOP principle that focuses on hiding the complex, internal implementation details of a system and exposing only the essential, high-level features to the user.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `If developers had to understand the intricate details of every single piece of code they used, no software would ever get built. Abstraction allows developers to use complex systems (like connecting to a Database or generating a PDF) simply by calling a method like \`connect()\` or \`print()\`, without worrying about the thousands of lines of code underneath.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `In Java, Abstraction is achieved in two ways:
1. **Abstract Classes:** Provide partial abstraction (0 to 100%).
2. **Interfaces:** Provide full abstraction (traditionally 100%).`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
// Abstract Class (Hiding the complexity)
abstract class CoffeeMachine {
    // Hidden complex logic
    private void boilWater() { System.out.println("Boiling water at 100C..."); }
    private void brewBeans() { System.out.println("Brewing Arabica beans..."); }
    
    // Abstract method that specific machines must implement
    abstract void addIngredients();
    
    // The simple interface exposed to the user
    public void makeCoffee() {
        boilWater();
        brewBeans();
        addIngredients();
        System.out.println("Coffee is ready!");
    }
}

class CappuccinoMachine extends CoffeeMachine {
    @Override
    void addIngredients() {
        System.out.println("Adding frothy milk and sugar.");
    }
}

public class Main {
    public static void main(String[] args) {
        CoffeeMachine myMachine = new CappuccinoMachine();
        
        // The user just calls makeCoffee(). They don't know about boiling or brewing.
        myMachine.makeCoffee(); 
    }
}
\`\`\``
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Can we create an object of an abstract class?**
> No, abstract classes are incomplete blueprints. You cannot instantiate them with \`new\`.

**Q: Can an abstract class have constructors?**
> Yes! Even though you can't instantiate it directly, its constructor is called when a child class is instantiated.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Abstraction hides the internal complexity of a system and exposes only what the user needs to interact with. It makes code easier to use and maintain.`
    }
  ]
};

export const stringInJava: Article = {
  slug: "string-in-java",
  title: "String in Java",
  description: "Everything you need to know about Strings in Java. Discover the String Pool, immutability, and essential String methods.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "8 min read",
  keywords: ["Java String", "String Pool", "Immutable string", "String methods"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Almost every application in the world processes text. Usernames, passwords, emails, error messages—they are all text. In Java, we handle text using the \`String\` class.

But Strings in Java are not just simple variables; they are incredibly sophisticated objects with their own special rules, memory areas, and behaviors.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `A String in Java is an object that represents a sequence of characters. It is backed by an array of characters (or bytes in newer Java versions). 
The most important rule about Java Strings: **They are Immutable.** Once you create a String object, its value can never, ever be changed.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Because Strings are used everywhere, Java goes out of its way to optimize how they use memory. If you don't understand how Strings work internally, you might write code that wastes massive amounts of RAM or causes weird bugs when comparing text.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `**The String Constant Pool (SCP):**
To save memory, Java maintains a special area in the Heap called the String Pool. 
If you write \`String s1 = "Hello";\`, Java creates the "Hello" object in the Pool. 
If you then write \`String s2 = "Hello";\`, Java does *not* create a new object. It just points \`s2\` to the existing "Hello" in the Pool!

**Immutability:**
If you try to change \`s1\` (\`s1 = s1 + " World";\`), Java does not modify the original "Hello" object. Instead, it creates a brand new "Hello World" object and updates \`s1\` to point to it.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
public class StringDemo {
    public static void main(String[] args) {
        // Created using literal (Goes to String Pool)
        String s1 = "Java";
        String s2 = "Java"; // Points to the exact same object as s1!

        // Created using 'new' (Goes to normal Heap area, NOT the pool)
        String s3 = new String("Java");

        // The '==' operator checks memory location
        System.out.println(s1 == s2); // true (same location in pool)
        System.out.println(s1 == s3); // false (different locations)

        // The '.equals()' method checks actual text content
        System.out.println(s1.equals(s3)); // true (both contain "Java")
    }
}
\`\`\``
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Using \`==\` to compare text:** This is the #1 bug beginners write. \`==\` compares memory addresses. ALWAYS use \`.equals()\` to see if the text is the same.
- **Creating Strings in loops:** Doing \`str = str + "a";\` inside a loop creates thousands of dead objects in memory because Strings are immutable. Use \`StringBuilder\` instead.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Why are Strings immutable in Java?**
> Security (passwords and database URLs can't be altered by reference), Thread Safety (multiple threads can read the same String safely), and Caching (allows the String Pool to exist without corrupting data).

**Q: Where is the String Pool located?**
> Before Java 7, it was in the PermGen space. From Java 7 onwards, it was moved to the main Heap memory.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Strings are immutable objects stored in a memory-saving cache called the String Pool. Never compare text with \`==\`; always use \`.equals()\`.`
    }
  ]
};

export const javaOopArticles2 = [polymorphism, encapsulation, abstraction, stringInJava];
