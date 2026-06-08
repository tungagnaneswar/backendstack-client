export const mockGnanapaths = [
    {
        id: "java-gnanapath",
        slug: "java-gnanapath",
        title: "Java GnanaPath",
        icon: "Coffee",
        color: "text-orange-500",
        bg: "bg-orange-100",
        border: "border-orange-200",
        themeClass: "bg-orange-500",
        level: "Beginner to Advanced",
        duration: "12 Weeks",
        coursesCount: 8,
        projectsCount: 5,
        description: "Master Java from foundational concepts to advanced Spring Boot microservices.",
        learningOutcomes: [
            "Write robust, object-oriented Java code.",
            "Master the Java Collections Framework.",
            "Understand multithreading and concurrency.",
            "Build RESTful APIs with Spring Boot."
        ],
        curriculum: [
            { courseId: "java-basics", title: "Java Fundamentals", type: "course" },
            { courseId: "java-oop", title: "Object Oriented Programming in Java", type: "course" },
            { courseId: "java-collections", title: "Java Collections Framework", type: "course" },
            { courseId: "java-exception-handling", title: "Exception Handling", type: "course" },
            { courseId: "java-multithreading", title: "Multithreading and Concurrency", type: "course" },
            { courseId: "spring-boot-intro", title: "Spring Boot Essentials", type: "course" },
            { courseId: "java-final-project", title: "E-Commerce Backend Project", type: "project" }
        ]
    },
    {
        id: "fullstack-gnanapath",
        slug: "fullstack-gnanapath",
        title: "Full Stack GnanaPath",
        icon: "Zap",
        color: "text-yellow-500",
        bg: "bg-yellow-100",
        border: "border-yellow-200",
        themeClass: "bg-yellow-500",
        level: "Intermediate",
        duration: "16 Weeks",
        coursesCount: 12,
        projectsCount: 8,
        description: "Become a modern full-stack developer with React, Node.js, and PostgreSQL.",
        learningOutcomes: [
            "Build dynamic SPAs with React.",
            "Design scalable backend APIs with Node.js and Express.",
            "Manage relational databases with PostgreSQL.",
            "Deploy full-stack applications to the cloud."
        ],
        curriculum: [
            { courseId: "frontend-basics", title: "HTML, CSS & JavaScript Pro", type: "course" },
            { courseId: "react-essentials", title: "React Frontend Development", type: "course" },
            { courseId: "node-express", title: "Node.js & Express APIs", type: "course" },
            { courseId: "sql-postgres", title: "SQL & PostgreSQL Database Design", type: "course" },
            { courseId: "fullstack-project", title: "Full Stack Social Media App", type: "project" }
        ]
    },
    {
        id: "dsa-gnanapath",
        slug: "dsa-gnanapath",
        title: "DSA GnanaPath",
        icon: "Layers",
        color: "text-pink-500",
        bg: "bg-pink-100",
        border: "border-pink-200",
        themeClass: "bg-pink-500",
        level: "Beginner to Advanced",
        duration: "10 Weeks",
        coursesCount: 6,
        projectsCount: 30, // 30 coding problems
        description: "Crack product-based company interviews by mastering Data Structures and Algorithms.",
        learningOutcomes: [
            "Analyze time and space complexity.",
            "Master core data structures (Arrays, Trees, Graphs).",
            "Learn advanced algorithmic paradigms (DP, Greedy).",
            "Solve hundreds of interview-level problems."
        ],
        curriculum: [
            { courseId: "dsa-basics", title: "Time Complexity & Arrays", type: "course" },
            { courseId: "dsa-linked-lists", title: "Linked Lists & Pointers", type: "course" },
            { courseId: "dsa-trees-graphs", title: "Trees, Tries, & Graphs", type: "course" },
            { courseId: "dsa-dp", title: "Dynamic Programming Masterclass", type: "course" }
        ]
    },
    {
        id: "devops-gnanapath",
        slug: "devops-gnanapath",
        title: "DevOps GnanaPath",
        icon: "Server",
        color: "text-violet-500",
        bg: "bg-violet-100",
        border: "border-violet-200",
        themeClass: "bg-violet-500",
        level: "Advanced",
        duration: "8 Weeks",
        coursesCount: 5,
        projectsCount: 4,
        description: "Learn to automate, deploy, and scale applications using modern DevOps tools.",
        learningOutcomes: [
            "Containerize applications with Docker.",
            "Orchestrate containers with Kubernetes.",
            "Build CI/CD pipelines with GitHub Actions.",
            "Provision infrastructure as code with Terraform."
        ],
        curriculum: [
            { courseId: "linux-basics", title: "Linux Administration", type: "course" },
            { courseId: "docker-k8s", title: "Docker & Kubernetes", type: "course" },
            { courseId: "cicd", title: "CI/CD Pipelines", type: "course" },
            { courseId: "terraform", title: "Infrastructure as Code", type: "course" },
            { courseId: "devops-project", title: "Automated Microservices Deployment", type: "project" }
        ]
    }
];
