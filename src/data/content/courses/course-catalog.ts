export type Course = {
    id: string;
    title: string;
    description: string;
    icon: string; // lucide icon name
    color: string; // gradient colors for bg
    iconColor: string; // icon text color
    iconBg: string; // icon background color
    borderColor: string; // border color
    level: string; // Beginner, Intermediate, Advanced
    topics: string[]; // Key topics covered
    slug: string;
};

export const courses: Course[] = [
    {
        id: "java-programming",
        title: "Java Programming",
        description: "Go from a Java class to a tested Spring Boot API with collections, concurrency, JDBC and transactions.",
        icon: "Coffee",
        color: "from-orange-500/10 to-red-500/10",
        iconColor: "text-orange-600",
        iconBg: "bg-orange-100",
        borderColor: "border-orange-100",
        level: "Beginner to Advanced",
        topics: ["JVM", "OOP", "Collections", "Streams", "Concurrency", "JDBC", "Spring Boot", "REST", "JUnit"],
        slug: "java",
    },
    {
        id: "python-programming",
        title: "Python Development",
        description: "Learn Python for Web Development, Data Science, and Automation. From Basics to Building Real-World Applications.",
        icon: "Braces",
        color: "from-blue-500/10 to-cyan-500/10",
        iconColor: "text-blue-600",
        iconBg: "bg-blue-100",
        borderColor: "border-blue-100",
        level: "Beginner to Intermediate",
        topics: ["Data Structures", "Django/Flask", "APIs", "Data Analysis"],
        slug: "python",
    },
    {
        id: "data-structures",
        title: "Data Structures & Algorithms",
        description: "Build Problem-Solving Skills. Master DSA for Technical Interviews and Efficient Code.",
        icon: "Layers",
        color: "from-pink-500/10 to-rose-500/10",
        iconColor: "text-pink-600",
        iconBg: "bg-pink-100",
        borderColor: "border-pink-100",
        level: "Beginner to Advanced",
        topics: ["Arrays", "Graphs", "Dynamic Programming", "Sorting"],
        slug: "dsa",
    },
    {
        id: "system-design",
        title: "System Design",
        description: "Trace requests through load balancers, caches and message queues. Explore the trade-offs of distributed systems.",
        icon: "Network",
        color: "from-indigo-500/10 to-purple-500/10",
        iconColor: "text-indigo-600",
        iconBg: "bg-indigo-100",
        borderColor: "border-indigo-100",
        level: "Advanced",
        topics: ["Microservices", "Load Balancing", "Caching", "Message Queues"],
        slug: "system-design",
    },
    {
        id: "javascript",
        title: "JavaScript & Web Dev",
        description: "Build Interactive Web Applications. From Vanilla JavaScript to Modern Frameworks and Full-Stack Development.",
        icon: "Zap",
        color: "from-yellow-500/10 to-orange-500/10",
        iconColor: "text-yellow-600",
        iconBg: "bg-yellow-100",
        borderColor: "border-yellow-100",
        level: "Beginner to Advanced",
        topics: ["DOM Manipulation", "Async JS", "APIs", "Frontend Tools"],
        slug: "javascript",
    },
    {
        id: "react",
        title: "React & Frontend",
        description: "Build Modern User Interfaces with React. Master Components, Hooks, State Management, and Performance Optimization.",
        icon: "Atom",
        color: "from-cyan-500/10 to-blue-500/10",
        iconColor: "text-cyan-600",
        iconBg: "bg-cyan-100",
        borderColor: "border-cyan-100",
        level: "Intermediate",
        topics: ["Components", "Hooks", "State Management", "Next.js"],
        slug: "react",
    },
    {
        id: "databases",
        title: "Databases & SQL",
        description: "Build a book reservation service with PostgreSQL and Java. Learn SQL, data modeling, transactions, indexing and JDBC.",
        icon: "Database",
        color: "from-emerald-500/10 to-teal-500/10",
        iconColor: "text-emerald-600",
        iconBg: "bg-emerald-100",
        borderColor: "border-emerald-100",
        level: "Beginner to Advanced",
        topics: ["PostgreSQL", "SQL joins", "Transactions", "Indexes", "Java JDBC"],
        slug: "databases",
    },
    {
        id: "devops",
        title: "DevOps & Cloud",
        description: "Master Deployment, Containerization, and Cloud Infrastructure. Docker, Kubernetes, CI/CD, and AWS.",
        icon: "Server",
        color: "from-violet-500/10 to-purple-500/10",
        iconColor: "text-violet-600",
        iconBg: "bg-violet-100",
        borderColor: "border-violet-100",
        level: "Intermediate to Advanced",
        topics: ["Docker", "Kubernetes", "AWS", "CI/CD Pipelines"],
        slug: "devops",
    },
];

export function getCourses(): Course[] {
    return courses;
}

export function getCourseBySlug(slug: string): Course | undefined {
    return courses.find((c) => c.slug === slug);
}
