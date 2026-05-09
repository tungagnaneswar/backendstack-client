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

export const pythonBasicsModules: CourseModule[] = [
  {
    "id": "module-1",
    "title": "Introduction to Python",
    "description": "Learn the basics of Python, setup your environment, and write your first program.",
    "duration": "2 hours",
    "difficulty": "Beginner",
    "sections": [
      {
        "id": "intro",
        "title": "What is Python?",
        "content": "Python is a high-level, interpreted programming language known for its readability and versatility. It is widely used in web development, data science, automation, and more.",
        "codeExample": "print('Welcome to Python!')"
      },
      {
        "id": "setup",
        "title": "Setting up Python",
        "content": "To get started, download Python from python.org and install it. Use an IDE like VS Code or PyCharm.",
        "codeExample": "# Check python version\npython --version"
      },
      {
        "id": "first-program",
        "title": "Your First Program",
        "content": "The classic 'Hello World' program in Python is extremely simple.",
        "codeExample": "print('Hello, World!')"
      },
      {
        "id": "variables",
        "title": "Variables",
        "content": "Variables in Python don't require explicit declaration to reserve memory space. The declaration happens automatically when you assign a value.",
        "codeExample": "name = 'Alice'\nage = 30\nprint(name, age)"
      },
      {
        "id": "data-types",
        "title": "Basic Data Types",
        "content": "Python has various standard data types: Numbers (int, float), String, List, Tuple, Dictionary.",
        "codeExample": "x = 10 # int\ny = 20.5 # float\nname = 'John' # str\nis_valid = True # bool"
      }
    ],
    "quiz": [
      {
        "question": "Which of these is used to output text to the console in Python?",
        "options": [
          "console.log()",
          "print()",
          "echo",
          "System.out.println()"
        ],
        "correctAnswer": 1,
        "explanation": "Python uses the print() function to output text."
      }
    ]
  },
  {
    "id": "module-2",
    "title": "Operators and Expressions",
    "description": "Learn about different operators in Python.",
    "duration": "2 hours",
    "difficulty": "Beginner",
    "sections": [
      {
        "id": "arithmetic",
        "title": "Arithmetic Operators",
        "content": "Used to perform mathematical operations like addition, subtraction, multiplication, etc.",
        "codeExample": "a = 10\nb = 3\nprint(a + b) # 13\nprint(a / b) # 3.333...\nprint(a // b) # 3 (Floor Division)"
      },
      {
        "id": "comparison",
        "title": "Comparison Operators",
        "content": "Used to compare values. They return True or False.",
        "codeExample": "x = 5\ny = 8\nprint(x == y) # False\nprint(x < y) # True"
      },
      {
        "id": "logical",
        "title": "Logical Operators",
        "content": "Used to combine conditional statements: and, or, not.",
        "codeExample": "x = 5\nprint(x > 3 and x < 10) # True"
      },
      {
        "id": "assignment",
        "title": "Assignment Operators",
        "content": "Used to assign values to variables.",
        "codeExample": "x = 5\nx += 3 # x is now 8"
      },
      {
        "id": "identity-membership",
        "title": "Identity & Membership",
        "content": "Identity operators (is, is not) compare memory locations. Membership (in, not in) check if a sequence is present.",
        "codeExample": "x = ['apple', 'banana']\nprint('apple' in x) # True"
      }
    ]
  },
  {
    "id": "module-3",
    "title": "Control Flow",
    "description": "Learn how to control the flow of your program using conditions and loops.",
    "duration": "3 hours",
    "difficulty": "Beginner",
    "sections": [
      {
        "id": "if-else",
        "title": "If...Else Statements",
        "content": "Used for decision making. Python uses indentation to define code blocks.",
        "codeExample": "age = 18\nif age >= 18:\n    print('Adult')\nelse:\n    print('Minor')"
      },
      {
        "id": "elif",
        "title": "Elif Statement",
        "content": "Used to check multiple conditions.",
        "codeExample": "score = 85\nif score >= 90:\n    print('A')\nelif score >= 80:\n    print('B')\nelse:\n    print('C')"
      },
      {
        "id": "while-loop",
        "title": "While Loops",
        "content": "Execute a set of statements as long as a condition is true.",
        "codeExample": "i = 1\nwhile i < 6:\n    print(i)\n    i += 1"
      },
      {
        "id": "for-loop",
        "title": "For Loops",
        "content": "Used for iterating over a sequence (like a list, tuple, dictionary, set, or string).",
        "codeExample": "fruits = ['apple', 'banana', 'cherry']\nfor x in fruits:\n    print(x)"
      },
      {
        "id": "break-continue",
        "title": "Break and Continue",
        "content": "break stops the loop. continue stops the current iteration and continues with the next.",
        "codeExample": "for i in range(5):\n    if i == 3:\n        continue\n    print(i)"
      }
    ]
  },
  {
    "id": "module-4",
    "title": "Strings and Number Methods",
    "description": "Deep dive into operations available on strings and numbers.",
    "duration": "2 hours",
    "difficulty": "Beginner",
    "sections": [
      {
        "id": "string-slicing",
        "title": "String Slicing",
        "content": "Return a range of characters by using the slice syntax.",
        "codeExample": "b = 'Hello, World!'\nprint(b[2:5]) # llo"
      },
      {
        "id": "string-methods",
        "title": "String Methods",
        "content": "Python has a set of built-in methods that you can use on strings.",
        "codeExample": "a = ' Hello, World! '\nprint(a.strip()) # returns 'Hello, World!'\nprint(a.lower())\nprint(a.replace('H', 'J'))"
      },
      {
        "id": "string-formatting",
        "title": "String Formatting",
        "content": "Use f-strings to format output easily.",
        "codeExample": "age = 36\ntxt = f'My name is John, I am {age}'\nprint(txt)"
      },
      {
        "id": "numbers-math",
        "title": "Numbers and Math",
        "content": "Python has a built-in math module that extends mathematical functions.",
        "codeExample": "import math\nprint(math.sqrt(64)) # 8.0\nprint(math.pi)"
      },
      {
        "id": "random-numbers",
        "title": "Random Numbers",
        "content": "Python does not have a random() function, but it has a built-in module called random.",
        "codeExample": "import random\nprint(random.randrange(1, 10))"
      }
    ]
  },
  {
    "id": "module-5",
    "title": "Lists and Tuples",
    "description": "Learn about Python's built-in ordered data structures.",
    "duration": "3 hours",
    "difficulty": "Intermediate",
    "sections": [
      {
        "id": "lists-intro",
        "title": "Introduction to Lists",
        "content": "Lists are used to store multiple items in a single variable. Lists are ordered and changeable.",
        "codeExample": "thislist = ['apple', 'banana', 'cherry']\nprint(thislist[1]) # banana"
      },
      {
        "id": "list-methods",
        "title": "List Methods",
        "content": "Python provides methods to add, remove, or modify items in a list.",
        "codeExample": "fruits = ['apple']\nfruits.append('banana')\nfruits.insert(1, 'orange')\nfruits.remove('apple')"
      },
      {
        "id": "list-comprehension",
        "title": "List Comprehension",
        "content": "Offers a shorter syntax when you want to create a new list based on the values of an existing list.",
        "codeExample": "fruits = ['apple', 'banana', 'cherry']\nnewlist = [x for x in fruits if 'a' in x]\nprint(newlist)"
      },
      {
        "id": "tuples-intro",
        "title": "Introduction to Tuples",
        "content": "Tuples are used to store multiple items. They are ordered and unchangeable.",
        "codeExample": "thistuple = ('apple', 'banana', 'cherry')\nprint(thistuple[0])"
      },
      {
        "id": "tuple-unpacking",
        "title": "Tuple Unpacking",
        "content": "Extracting values back into variables is called 'unpacking'.",
        "codeExample": "fruits = ('apple', 'banana', 'cherry')\n(green, yellow, red) = fruits\nprint(green) # apple"
      }
    ]
  },
  {
    "id": "module-6",
    "title": "Dictionaries and Sets",
    "description": "Learn about Python's unordered data structures.",
    "duration": "3 hours",
    "difficulty": "Intermediate",
    "sections": [
      {
        "id": "dicts-intro",
        "title": "Introduction to Dictionaries",
        "content": "Dictionaries are used to store data values in key:value pairs. They are ordered (since 3.7) and changeable.",
        "codeExample": "thisdict = {\n  'brand': 'Ford',\n  'model': 'Mustang',\n  'year': 1964\n}\nprint(thisdict['model'])"
      },
      {
        "id": "dict-methods",
        "title": "Dictionary Methods",
        "content": "Useful methods to manipulate dictionary elements.",
        "codeExample": "car = {'brand': 'Ford', 'model': 'Mustang'}\ncar.update({'year': 2020})\nx = car.keys()\ny = car.values()"
      },
      {
        "id": "nested-dicts",
        "title": "Nested Dictionaries",
        "content": "A dictionary can contain dictionaries.",
        "codeExample": "myfamily = {\n  'child1' : {'name' : 'Emil', 'year' : 2004},\n  'child2' : {'name' : 'Tobias', 'year' : 2007}\n}"
      },
      {
        "id": "sets-intro",
        "title": "Introduction to Sets",
        "content": "Sets are unordered, unchangeable, and unindexed. No duplicate members are allowed.",
        "codeExample": "thisset = {'apple', 'banana', 'cherry'}\nthisset.add('orange')"
      },
      {
        "id": "set-operations",
        "title": "Set Operations",
        "content": "Perform mathematical set operations like union, intersection, etc.",
        "codeExample": "set1 = {'a', 'b' , 'c'}\nset2 = {1, 2, 3}\nset3 = set1.union(set2)"
      }
    ]
  },
  {
    "id": "module-7",
    "title": "Functions",
    "description": "Learn to write reusable code blocks using functions.",
    "duration": "3 hours",
    "difficulty": "Intermediate",
    "sections": [
      {
        "id": "func-intro",
        "title": "Defining Functions",
        "content": "A function is a block of code which only runs when it is called.",
        "codeExample": "def my_function():\n  print('Hello from a function')\n\nmy_function()"
      },
      {
        "id": "func-args",
        "title": "Arguments and Parameters",
        "content": "Information can be passed into functions as arguments.",
        "codeExample": "def my_function(fname):\n  print(fname + ' Refsnes')\n\nmy_function('Emil')"
      },
      {
        "id": "func-return",
        "title": "Return Values",
        "content": "To let a function return a value, use the return statement.",
        "codeExample": "def my_function(x):\n  return 5 * x\n\nprint(my_function(3))"
      },
      {
        "id": "lambda-func",
        "title": "Lambda Functions",
        "content": "A lambda function is a small anonymous function.",
        "codeExample": "x = lambda a, b : a * b\nprint(x(5, 6))"
      },
      {
        "id": "args-kwargs",
        "title": "*args and **kwargs",
        "content": "Use *args for a variable number of positional arguments and **kwargs for keyword arguments.",
        "codeExample": "def my_func(*args, **kwargs):\n  print(args)\n  print(kwargs)"
      }
    ]
  },
  {
    "id": "module-8",
    "title": "Object Oriented Programming",
    "description": "Understand classes, objects, and inheritance in Python.",
    "duration": "4 hours",
    "difficulty": "Advanced",
    "sections": [
      {
        "id": "classes-intro",
        "title": "Classes and Objects",
        "content": "Python is an object oriented programming language. Almost everything is an object.",
        "codeExample": "class MyClass:\n  x = 5\n\np1 = MyClass()\nprint(p1.x)"
      },
      {
        "id": "init-func",
        "title": "The __init__() Function",
        "content": "All classes have a function called __init__(), executed when the class is being initiated.",
        "codeExample": "class Person:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\np1 = Person('John', 36)\nprint(p1.name)"
      },
      {
        "id": "class-methods",
        "title": "Class Methods",
        "content": "Objects can also contain methods. Methods in objects are functions that belong to the object.",
        "codeExample": "class Person:\n  def __init__(self, name):\n    self.name = name\n  def myfunc(self):\n    print('Hello my name is ' + self.name)"
      },
      {
        "id": "inheritance",
        "title": "Inheritance",
        "content": "Inheritance allows us to define a class that inherits all the methods and properties from another class.",
        "codeExample": "class Student(Person):\n  pass\n\nx = Student('Mike')\nx.myfunc()"
      },
      {
        "id": "polymorphism",
        "title": "Polymorphism",
        "content": "The word 'polymorphism' means 'many forms', and in programming it refers to methods/functions/operators with the same name that can be executed on many objects or classes.",
        "codeExample": "class Car:\n  def move(self): print('Drive')\nclass Boat:\n  def move(self): print('Sail')"
      }
    ]
  },
  {
    "id": "module-9",
    "title": "File Handling and Exceptions",
    "description": "Learn how to read/write files and handle errors gracefully.",
    "duration": "3 hours",
    "difficulty": "Intermediate",
    "sections": [
      {
        "id": "file-read",
        "title": "Reading Files",
        "content": "The key function for working with files in Python is the open() function.",
        "codeExample": "f = open('demofile.txt', 'r')\nprint(f.read())"
      },
      {
        "id": "file-write",
        "title": "Writing to Files",
        "content": "To write to an existing file, you must add a parameter to the open() function: 'a' for append, 'w' for write.",
        "codeExample": "f = open('demofile.txt', 'a')\nf.write('Now the file has more content!')\nf.close()"
      },
      {
        "id": "file-delete",
        "title": "Deleting Files",
        "content": "To delete a file, you must import the OS module, and run its os.remove() function.",
        "codeExample": "import os\nos.remove('demofile.txt')"
      },
      {
        "id": "try-except",
        "title": "Try...Except",
        "content": "The try block lets you test a block of code for errors. The except block lets you handle the error.",
        "codeExample": "try:\n  print(x)\nexcept:\n  print('An exception occurred')"
      },
      {
        "id": "finally",
        "title": "Else and Finally",
        "content": "You can use the else keyword to define a block of code to be executed if no errors were raised. The finally block executes regardless.",
        "codeExample": "try:\n  print('Hello')\nexcept:\n  print('Something went wrong')\nfinally:\n  print('The try except is finished')"
      }
    ]
  },
  {
    "id": "module-10",
    "title": "Advanced Python Concepts",
    "description": "Deep dive into more complex Python features.",
    "duration": "4 hours",
    "difficulty": "Advanced",
    "sections": [
      {
        "id": "iterators",
        "title": "Iterators",
        "content": "An iterator is an object that contains a countable number of values.",
        "codeExample": "mytuple = ('apple', 'banana', 'cherry')\nmyit = iter(mytuple)\nprint(next(myit))\nprint(next(myit))"
      },
      {
        "id": "generators",
        "title": "Generators",
        "content": "A generator is a function that returns an iterator that produces a sequence of values when iterated over. Useful for large datasets.",
        "codeExample": "def my_generator():\n  yield 1\n  yield 2\n  yield 3\n\nfor val in my_generator():\n  print(val)"
      },
      {
        "id": "decorators",
        "title": "Decorators",
        "content": "Decorators allow you to modify the behavior of a function or class.",
        "codeExample": "def my_decorator(func):\n  def wrapper():\n    print('Before func')\n    func()\n    print('After func')\n  return wrapper"
      },
      {
        "id": "regex",
        "title": "Regular Expressions (RegEx)",
        "content": "A RegEx is a sequence of characters that forms a search pattern.",
        "codeExample": "import re\ntxt = 'The rain in Spain'\nx = re.search('^The.*Spain$', txt)\nprint(x)"
      },
      {
        "id": "modules-packages",
        "title": "Modules and Packages",
        "content": "Consider a module to be the same as a code library. A package is a collection of modules.",
        "codeExample": "import mymodule\nmymodule.greeting('Jonathan')"
      }
    ]
  }
];
