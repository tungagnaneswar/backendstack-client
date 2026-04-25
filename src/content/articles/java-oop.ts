import type { Article } from "./index";

export const classVsObject: Article = {
  slug: "class-vs-object",
  title: "Class vs Object",
  description: "Understand the fundamental difference between a Class and an Object in Java with real-world analogies.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["Class vs Object", "Java class", "Java object", "OOP concepts"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `If you want to build a house, you don't just start stacking bricks. First, you need an architect to draw a **blueprint**. That blueprint defines where the doors go and how many windows there are. Once the blueprint is ready, you can build as many physical houses as you want from it.

In Java, a **Class** is the blueprint, and the **Object** is the actual physical house.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `- **Class:** A logical template or blueprint. It does not take up any memory when created. It just defines what properties (variables) and actions (methods) an object will have.
- **Object:** A physical reality (instance) created from the class. It takes up memory and holds actual data.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `You cannot write a Java program without classes and objects. They are the building blocks of Java. Understanding the difference allows you to create reusable code. Instead of writing code for 100 different students, you write one \`Student\` class and create 100 \`Student\` objects.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `1. You define a **Class** using the \`class\` keyword. You put variables (state) and methods (behavior) inside it.
2. You create an **Object** using the \`new\` keyword. When you do this, the JVM allocates memory for that specific object.
3. You can create infinitely many objects from a single class, and each object will have its own independent copy of the variables.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `**Class:** The design/blueprint of a "Car". It says a car must have a \`color\`, \`brand\`, and a \`drive()\` method. 
**Object:** 
- Object 1: A Red Toyota that is driving.
- Object 2: A Black BMW that is parked.

Both are created from the same "Car" blueprint, but they have different actual data.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
// The Class (Blueprint)
class Car {
    String brand;
    String color;

    void drive() {
        System.out.println("The " + color + " " + brand + " is driving!");
    }
}

public class Main {
    public static void main(String[] args) {
        // Creating Object 1
        Car car1 = new Car(); 
        car1.brand = "Toyota";
        car1.color = "Red";
        car1.drive(); // The Red Toyota is driving!

        // Creating Object 2
        Car car2 = new Car();
        car2.brand = "BMW";
        car2.color = "Black";
        car2.drive(); // The Black BMW is driving!
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Modularity:** Code is contained within specific objects.
- **Memory Efficiency:** The class itself takes no memory; memory is only used when objects are actually needed.
- **Scalability:** Easily generate thousands of objects from a single file.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Calling variables without an object:** If a variable is not \`static\`, you *must* create an object using \`new\` before you can use the variable.
- **Forgetting the \`new\` keyword:** \`Car myCar;\` does not create an object. It only creates a reference. You must do \`Car myCar = new Car();\`.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Can we have a class without an object?**
> Yes. A class can exist purely as a blueprint (like utility classes with only static methods) without ever being instantiated into an object.

**Q: What does the \`new\` keyword do?**
> It dynamically allocates memory for an object at runtime on the Heap area and returns a reference to it.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `A Class is a blueprint (logical). An Object is the actual item built from that blueprint (physical). You write the Class once, and use the \`new\` keyword to create as many Objects as you need.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**How much memory does a class take?**
The class definition itself takes very little metadata memory. The actual memory consumption happens when you create objects.

**Can an object create another object?**
Yes! A method inside one object can absolutely contain the \`new\` keyword to spawn a different object.`
    }
  ]
};

export const constructorInJava: Article = {
  slug: "constructor-in-java",
  title: "Constructor in Java",
  description: "Learn what a constructor is, why it's used, and the different types of constructors in Java.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Java constructor", "Default constructor", "Parameterized constructor", "OOP concepts"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `When a baby is born, it immediately has certain default traits: a weight, a name (usually), and an eye color. It doesn't get these traits weeks later; it gets them the exact second it is born.

In Java, when an Object is "born" (created using the \`new\` keyword), a **Constructor** is the special code that runs automatically to give that object its initial traits and starting data.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `A constructor is a special type of method that is used to initialize the state of an object. 
It has two strict rules:
1. The constructor name **must exactly match** the Class name.
2. It **cannot have a return type** (not even \`void\`).`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Constructors prevent you from creating "empty" or invalid objects. If you have a \`BankAccount\` class, it shouldn't exist without an account number. A constructor forces the programmer to provide the account number the moment the bank account object is created.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `Every time you type \`new ClassName()\`, you are actually calling a constructor. 

There are two main types of constructors:
- **Default Constructor:** Takes no arguments. If you don't write *any* constructor, Java silently creates a hidden default one for you.
- **Parameterized Constructor:** Takes arguments so you can pass specific data right when creating the object.`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Imagine opening a **Bank Account**. 
The bank teller won't create a blank account and ask for your name later. They will ask for your Name and Initial Deposit *at the exact time of creation*. The process of asking for your details while opening the account is the Constructor.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
class Student {
    String name;
    int age;

    // Default Constructor
    Student() {
        System.out.println("A new student is created!");
    }

    // Parameterized Constructor
    Student(String n, int a) {
        name = n;
        age = a;
    }
}

public class Main {
    public static void main(String[] args) {
        // Calls the default constructor
        Student s1 = new Student(); 
        
        // Calls the parameterized constructor
        Student s2 = new Student("Rahul", 21);
        System.out.println(s2.name + " is " + s2.age);
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Initialization:** Ensures every object starts with valid data.
- **Cleaner Code:** Avoids having to create an object and then call 5 different setter methods to initialize it.
- **Constructor Overloading:** You can have multiple constructors in one class, allowing objects to be created in different ways.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Putting 'void' in the constructor:** If you write \`public void Student()\`, Java will treat it as a normal method, NOT a constructor. It will compile, but it won't run when you use \`new\`.
- **Assuming the default constructor is always there:** If you write a parameterized constructor, Java *removes* the hidden default one. If you still want to use \`new Student()\`, you must explicitly write \`Student() {}\`.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Does a constructor return any value?**
> A constructor does not have a return type, but internally, it returns the current instance of the class (the newly created object).

**Q: Can we mark a constructor as static or final?**
> No. Constructors cannot be \`static\`, \`final\`, \`abstract\`, or \`synchronized\`.

**Q: What is Constructor Overloading?**
> Having more than one constructor in a class with different parameter lists.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `A constructor is a special method with the same name as the class and no return type. It is automatically called when an object is created to assign initial values to its variables.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Can a class have no constructors?**
Technically no. If you don't write one, the Java compiler injects a hidden, empty default constructor into the bytecode.

**Can I call a constructor from another constructor?**
Yes! You can use \`this()\` to call one constructor from inside another constructor within the same class.`
    }
  ]
};

export const inheritance: Article = {
  slug: "inheritance-in-java",
  title: "Inheritance",
  description: "Master Inheritance in Java. Learn how classes can inherit properties and behaviors from other classes to maximize code reuse.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "8 min read",
  keywords: ["Inheritance in Java", "extends keyword", "super class", "sub class", "Java OOP"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `Think about a real-world family tree. You inherit certain traits from your parents—like eye color or height. You didn't have to invent those traits from scratch; you just got them for free because of your parent.

In Java, **Inheritance** allows a new class to automatically acquire the properties and methods of an existing class. It is the ultimate tool for avoiding duplicate code.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `Inheritance is an OOP mechanism where one class (Child/Subclass) acquires all the behaviors and attributes of another class (Parent/Superclass). It establishes an **"IS-A"** relationship (e.g., A Dog IS-A Animal).

We achieve inheritance in Java using the \`extends\` keyword.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Without inheritance, if you wanted to build a \`Dog\`, \`Cat\`, and \`Lion\` class, you would have to write the \`eat()\` and \`sleep()\` methods 3 separate times. With inheritance, you write \`eat()\` and \`sleep()\` once in an \`Animal\` class, and the others just inherit it. It saves massive amounts of time and makes updating code a breeze.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `1. You create a **Parent Class** with shared, common logic.
2. You create a **Child Class** and use the \`extends\` keyword.
3. The Child class now has access to all non-private variables and methods of the Parent class, *plus* it can have its own unique methods.

Java supports:
- **Single Inheritance:** A -> B
- **Multilevel Inheritance:** A -> B -> C
- **Hierarchical Inheritance:** A -> B and A -> C`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `Think of **Vehicles**. 

A general \`Vehicle\` class has a method \`startEngine()\`. 
A \`Car\` class \`extends Vehicle\`. The car automatically gets \`startEngine()\`, but it also adds its own specific method \`turnOnAC()\`.
A \`Motorcycle\` class \`extends Vehicle\`. It gets \`startEngine()\`, but adds its own method \`doWheelie()\`.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
// Parent Class
class Animal {
    void eat() {
        System.out.println("This animal is eating...");
    }
}

// Child Class
class Dog extends Animal {
    void bark() {
        System.out.println("Dog is barking: Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog myDog = new Dog();
        
        // Inherited method from Animal class
        myDog.eat();  
        
        // Method from Dog class
        myDog.bark(); 
    }
}
\`\`\``
    },
    {
      id: "key-advantages",
      title: "Key advantages",
      content: `- **Code Reusability:** Write standard logic once in the parent.
- **Method Overriding:** Allows a child class to provide a specific implementation of a method already provided by its parent.
- **Easier Maintenance:** If you need to fix a bug in the shared logic, you fix it in one place (the parent class), and all children are instantly fixed.`
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Multiple Inheritance:** Beginners try to make a class extend two classes at once (\`class A extends B, C\`). **Java does not support multiple inheritance with classes.**
- **Private Access:** A child class does *not* inherit \`private\` variables or methods from the parent. If you need access, the parent must provide public/protected getters.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Why does Java not support multiple inheritance with classes?**
> To avoid the "Diamond Problem" (ambiguity). If class A extended both B and C, and both B and C had a \`print()\` method, the compiler wouldn't know which one to inherit.

**Q: Can we extend a \`final\` class?**
> No. If a class is declared as \`final\`, it cannot be inherited. (e.g., the \`String\` class).

**Q: What is the super class of all classes in Java?**
> The \`Object\` class is the root parent of every single class in Java.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Inheritance lets a Child class automatically receive methods and fields from a Parent class using the \`extends\` keyword. It promotes code reusability and establishes an "IS-A" relationship.`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**How do I inherit from multiple sources if Java doesn't allow multiple inheritance?**
You use **Interfaces**. A class can extend only one class, but it can implement *multiple* interfaces.

**Does a child inherit constructors?**
No, constructors are not inherited. However, the parent's constructor is executed automatically when the child is created.`
    }
  ]
};

export const interfaceVsAbstractClass: Article = {
  slug: "interface-vs-abstract-class",
  title: "Interface vs Abstract Class",
  description: "Stop getting confused between Interfaces and Abstract Classes. Learn exactly when to use which in Java.",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "9 min read",
  keywords: ["Interface", "Abstract Class", "Java interface vs abstract class", "OOP Concepts"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `In Java, sometimes you want to create a blueprint for other classes, but you don't want anyone to actually build a raw version of that blueprint. 

For example, you might want an \`Animal\` blueprint, but you only ever want people to create specific \`Dogs\` or \`Cats\`, never just a generic "Animal". To enforce this rule, we use **Abstract Classes** and **Interfaces**. But how do you choose between the two? Let's clear the confusion.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `- **Abstract Class:** A partially complete class. It can have both full methods (with bodies) and abstract methods (empty methods that the child MUST write). You use the \`abstract\` keyword.
- **Interface:** Traditionally, a 100% incomplete contract. It only contains empty method signatures. Any class that signs this "contract" must provide the actual code for those methods. You use the \`interface\` keyword.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `This is arguably the most common interview question in all of Java programming. 

Choosing the right one determines how flexible your code is. Interfaces allow for multiple inheritance (a class can implement 10 interfaces), while an abstract class provides shared baseline code so you don't repeat yourself.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `**Abstract Class (\`extends\`):**
- Can have instance variables (state).
- Can have constructors.
- Can have fully implemented methods.
- A child can only extend ONE abstract class.

**Interface (\`implements\`):**
- Variables are strictly \`public static final\` (constants).
- Cannot have constructors.
- A class can implement MULTIPLE interfaces.
*(Note: Since Java 8, interfaces can have \`default\` implemented methods, blurring the lines slightly).*`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `**Abstract Class (The Core Identity - "IS A"):**
Imagine a \`Vehicle\` abstract class. A Car "IS A" Vehicle. The abstract class handles shared stuff like the engine serial number and the \`startEngine()\` code. But it leaves \`drive()\` abstract because a Car drives differently than a Boat.

**Interface (A Capability - "CAN DO"):**
Imagine a \`Flyable\` interface. A Bird can fly, an Airplane can fly, and Superman can fly. They share NO base identity (one is an animal, one is a machine, one is an alien). You can't put them in the same Abstract Class. But they all sign the \`Flyable\` contract.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
// --- ABSTRACT CLASS ---
abstract class Animal {
    // Normal method
    void sleep() { System.out.println("Zzz..."); }
    // Abstract method (no body)
    abstract void makeSound(); 
}

// --- INTERFACE ---
interface Pet {
    void play(); // implicitly public and abstract
}

// --- IMPLEMENTATION ---
// Dog IS AN Animal, and CAN DO Pet things
class Dog extends Animal implements Pet {
    
    // Must implement abstract method from Animal
    void makeSound() {
        System.out.println("Woof!");
    }
    
    // Must implement method from Pet interface
    public void play() {
        System.out.println("Catching the frisbee!");
    }
}
\`\`\``
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: When should I use an Abstract Class vs an Interface?**
> Use an Abstract Class when classes share a core identity and you want to share common code and state. Use an Interface to define a role or capability that can be applied to completely unrelated classes (like \`Runnable\` or \`Serializable\`).

**Q: Can an Interface extend another Interface?**
> Yes! An interface can extend another interface using the \`extends\` keyword.

**Q: Can we instantiate an Abstract Class?**
> No, you cannot use the \`new\` keyword on an Abstract Class or an Interface.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Abstract classes allow partial implementation and state, but you can only extend one. Interfaces define a strict contract of capabilities, and you can implement as many as you want. Abstract class = "IS A". Interface = "CAN DO".`
    },
    {
      id: "faq",
      title: "FAQ",
      content: `**Did Java 8 make Abstract Classes useless?**
No. Even though Java 8 added \`default\` methods to interfaces, interfaces still cannot hold object state (instance variables) or have constructors. Abstract classes are still required for base identity and state.`
    }
  ]
};

export const methodOverloadingVsOverriding: Article = {
  slug: "method-overloading-vs-overriding",
  title: "Method Overloading vs Overriding",
  description: "Clear the confusion between Method Overloading (Compile-time polymorphism) and Method Overriding (Runtime polymorphism).",
  category: "Java Programming",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Method Overloading", "Method Overriding", "Polymorphism in Java", "Java interview"],
  sections: [
    {
      id: "easy-intro",
      title: "Easy Introduction",
      content: `In English, the word "Run" means different things. If you "Run" a race, you sprint. If you "Run" a company, you manage it. The action changes based on the context.

In Java, **Polymorphism** allows our methods to do the exact same thing. We achieve this through two very similar-sounding but totally different concepts: **Overloading** and **Overriding**.`
    },
    {
      id: "what-is-it",
      title: "What is it?",
      content: `- **Method Overloading:** Creating multiple methods with the *exact same name* inside the *same class*, but with different parameters.
- **Method Overriding:** A child class providing a specific new implementation for a method that is *already defined* in its parent class.`
    },
    {
      id: "why-important",
      title: "Why it is important?",
      content: `Overloading makes your code cleaner and easier to read. For example, instead of having \`printInt()\`, \`printString()\`, and \`printDouble()\`, you just have \`print()\` and Java figures out which one to use.

Overriding is the backbone of dynamic object-oriented programming. It allows a framework to call a generic method, but execute your specific custom code.`
    },
    {
      id: "how-it-works",
      title: "How it works",
      content: `**Overloading Rules:**
- Must happen in the SAME class.
- Must change the arguments (different number of parameters or different data types).
- Return type does not matter.
- Resolved at **Compile-time** (Static Binding).

**Overriding Rules:**
- Must happen in TWO classes (Parent and Child).
- Must have the EXACT same name and EXACT same arguments.
- Must have the same return type.
- Resolved at **Runtime** (Dynamic Binding).`
    },
    {
      id: "real-world-example",
      title: "Real-world example",
      content: `**Overloading:** 
Your phone's Camera app has a \`capture()\` method. 
If you pass no arguments, it takes a photo: \`capture()\`.
If you pass a time limit, it records a video: \`capture(10)\`. Same name, different inputs.

**Overriding:**
The generic \`Vehicle\` blueprint has a \`honk()\` method that goes "Beep Beep".
But the \`Train\` class (which extends Vehicle) changes that method to go "CHOO CHOO!". It *overrode* the default behavior.`
    },
    {
      id: "code-example",
      title: "Code example",
      content: `\`\`\`java
class MathUtils {
    // OVERLOADING (Same name, different parameters)
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
    double add(double a, double b) { return a + b; }
}

class Animal {
    void makeSound() {
        System.out.println("Some generic animal sound");
    }
}

class Cat extends Animal {
    // OVERRIDING (Same name, same parameters, in a child class)
    @Override
    void makeSound() {
        System.out.println("Meow!");
    }
}
\`\`\``
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      content: `- **Overloading by changing only the return type:** \`int add(int a)\` and \`double add(int a)\` is illegal. The compiler won't know which one to call. You MUST change the parameters.
- **Forgetting @Override:** Always put \`@Override\` above overridden methods. If you make a typo in the method name, the annotation will immediately give you a compiler error, saving you hours of debugging.`
    },
    {
      id: "interview-questions",
      title: "Interview questions",
      content: `**Q: Can we override a static method?**
> No, static methods are bound to the class, not the object. Therefore, they are resolved at compile time and cannot be overridden. (This is called Method Hiding).

**Q: Can we override a private method?**
> No. Private methods are not visible to the child class, so they cannot be overridden.

**Q: What is the difference between Compile-time and Runtime Polymorphism?**
> Overloading is compile-time because the compiler knows exactly which method to call based on the arguments. Overriding is runtime because the JVM decides which method to call based on the actual object created in memory.`
    },
    {
      id: "quick-summary",
      title: "Quick summary",
      content: `Overloading is having multiple methods with the same name but different parameters in the same class. Overriding is a child class replacing a parent class's method with its own exact signature.`
    }
  ]
};

export const javaOopArticles = [classVsObject, constructorInJava, inheritance, interfaceVsAbstractClass, methodOverloadingVsOverriding];
