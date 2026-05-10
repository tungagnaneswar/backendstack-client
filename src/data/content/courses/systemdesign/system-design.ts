import type { Course } from "../index";

export const introToSystemDesign: Course = {
  slug: "introduction-to-system-design",
  title: "Introduction to System Design",
  description: "Understand the core pillars and trade-offs of system design. Learn what system design is and why it matters.",
  category: "System Design",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "5 min read",
  keywords: ["System Design", "Scalability", "Reliability", "Availability", "Maintainability"],
  sections: [
    {
      id: "what-is-sd",
      title: "What is System Design?",
      content: `System design is the process of defining the architecture, modules, interfaces, and data for a system to satisfy specific requirements. It involves piecing together various technological blocks (databases, servers, caches, queues) so they communicate efficiently and securely.

Think of it like city planning:
- **Roads** = Network infrastructure
- **Houses** = Microservices
- **Warehouses** = Databases
- **Traffic Lights** = Load Balancers

If you plan poorly, you get traffic jams (latency), power outages (downtime), and chaos (data loss).`
    },
    {
      id: "pillars",
      title: "The 4 Pillars of a Great System",
      content: `Whenever you design a system, you are constantly balancing these four non-functional requirements:

### 1. Scalability
Can your system handle growth? If your user base goes from 1,000 to 1,000,000 overnight, will the system survive or crash? Scalability is the ability of the system to handle increasing amounts of work gracefully.

### 2. Reliability (Fault Tolerance)
Will the system perform its function correctly even when things go wrong? Hardware fails, networks drop, and bugs happen. A reliable system expects failures and recovers from them without the user noticing.

### 3. Availability
Is the system up and running right now? Availability is usually measured in "nines" (e.g., 99.99% uptime). High availability means the system is operational and accessible when the user needs it.

### 4. Maintainability
How easy is it for new engineers to understand, modify, and fix the system? A highly maintainable system has clean boundaries, good documentation, and automated testing/deployments.`
    },
    {
      id: "tradeoffs",
      title: "The Golden Rule: Trade-offs",
      content: `The most important phrase in system design is: **"It depends."**

There is no "perfect" architecture. Every choice you make involves a trade-off.
- Want faster reads? *You might have to sacrifice some write speed (Caching).*
- Want absolute data consistency? *You might have to sacrifice some availability or latency (CAP Theorem).*
- Want to decouple your services? *You'll introduce network complexity (Microservices).*

**A Senior Engineer's Job:** Understand the business requirements deeply enough to make the *right* trade-offs for that specific scenario.

> **Tip:** Never assume one technology is the silver bullet for all problems. Always ask clarifying questions about business requirements before designing.`
    }
  ]
};

export const scalingAndLoadBalancing: Course = {
  slug: "scaling-and-load-balancing",
  title: "Scaling & Load Balancing",
  description: "Learn how to scale from 1 user to 1 million users using horizontal and vertical scaling, and load balancers.",
  category: "System Design",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["Scaling", "Load Balancing", "Horizontal Scaling", "Vertical Scaling", "Nginx"],
  sections: [
    {
      id: "vertical-scaling",
      title: "Vertical Scaling (Scaling Up)",
      content: `Vertical scaling simply means buying a **bigger, stronger server**. You add more RAM, a faster CPU, or a larger hard drive to your existing machine.

**Analogy:** You have a small car for deliveries. Business grows, so you buy a massive truck.

### Pros:
- **Simple:** No code changes needed. Just move to a bigger machine.
- **Easy Data Consistency:** Everything is still in one place.

### Cons:
- **Hard Limit:** There is a physical limit to how big a single machine can get.
- **Single Point of Failure (SPOF):** If that one super-server crashes, your entire app is dead.
- **Cost:** High-end enterprise servers are exponentially more expensive.`
    },
    {
      id: "horizontal-scaling",
      title: "Horizontal Scaling (Scaling Out)",
      content: `Horizontal scaling means adding **more servers** to your pool of resources.

**Analogy:** Instead of buying one massive truck, you buy a fleet of 50 standard delivery vans.

### Pros:
- **Infinite Scalability:** You can keep adding servers indefinitely.
- **Resilience:** If one server catches fire, the others keep running. No SPOF.
- **Cost-Effective:** Standard servers (commodity hardware) are cheap.

### Cons:
- **Complexity:** You now have to distribute traffic across many servers.
- **Data Consistency:** Keeping data synced across multiple servers is incredibly hard.`
    },
    {
      id: "load-balancers",
      title: "Load Balancers",
      content: `If you have 50 servers, how do users know which one to talk to? Enter the **Load Balancer (LB)**.

A Load Balancer sits in front of your servers and routes incoming user requests to the appropriate server.

### Common Load Balancing Algorithms:
1. **Round Robin:** Distributes requests sequentially (A, then B, then C, then A...).
2. **Least Connections:** Sends the request to the server with the fewest active connections.
3. **IP Hash:** Uses the user's IP address to determine which server they go to.

### Health Checks
Load Balancers constantly "ping" the servers. If Server B doesn't respond, the LB marks it as "dead" and stops sending traffic to it until it recovers.

\`\`\`nginx
// Conceptual Load Balancer Config (Nginx)
upstream myapp {
    server server1.example.com;
    server server2.example.com;
    server server3.example.com;
}

server {
    listen 80;
    location / {
        proxy_pass http://myapp;
    }
}
\`\`\``
    }
  ]
};

export const databasesAndCaching: Course = {
  slug: "databases-and-caching",
  title: "Databases & Caching",
  description: "Manage data efficiently at a massive scale using SQL, NoSQL, and powerful caching strategies.",
  category: "System Design",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "7 min read",
  keywords: ["Databases", "SQL", "NoSQL", "Caching", "Redis", "CDN"],
  sections: [
    {
      id: "sql-vs-nosql",
      title: "SQL vs NoSQL",
      content: `### 1. SQL (Relational Databases)
*Examples: PostgreSQL, MySQL, SQL Server*

SQL databases store data in strict tables with rows and columns.
- **Best feature:** ACID compliance (Atomicity, Consistency, Isolation, Durability).
- **When to use:** When your data is highly structured, requires complex queries, and absolute data integrity is non-negotiable (e.g., Financial transactions).

### 2. NoSQL (Non-Relational Databases)
*Examples: MongoDB, Cassandra, DynamoDB, Redis*

NoSQL encompasses various types of databases (Document, Key-Value, Graph, Columnar).
- **Best feature:** Flexibility and easy horizontal scaling.
- **When to use:** When you have massive amounts of unstructured data, need rapid prototyping, or require extreme read/write speeds.`
    },
    {
      id: "caching",
      title: "Caching Strategies",
      content: `A cache is a temporary storage layer, usually held in **RAM**, which is incredibly fast but volatile.

### Caching Strategies
1. **Cache-Aside (Lazy Loading):**
   App asks Cache for data. If not there, App asks Database, then stores in Cache.
2. **Write-Through:**
   App writes data to the Cache AND the Database at the exact same time.

### Eviction Policies
- **LRU (Least Recently Used):** Discard the item that hasn't been read in the longest time.
- **LFU (Least Frequently Used):** Discard the item that is requested the least overall.
- **FIFO (First In, First Out):** Delete the oldest data first.`
    }
  ]
};

export const messageQueuesMicroservices: Course = {
  slug: "message-queues-and-microservices",
  title: "Message Queues & Microservices",
  description: "Decouple your systems for resilience and scale with asynchronous processing and microservices.",
  category: "System Design",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "6 min read",
  keywords: ["Message Queues", "Microservices", "Kafka", "Asynchronous Processing"],
  sections: [
    {
      id: "async-processing",
      title: "Synchronous vs Asynchronous",
      content: `**Synchronous:** Waiting for one task to finish before starting the next. If the email server is slow, the user waits.

**Asynchronous:** Moving heavy processing to the background. The user gets an immediate response, while a background worker handles the heavy lifting (like sending an email or processing video).

In system design, we achieve asynchronous processing using **Message Queues**.`
    },
    {
      id: "message-queues",
      title: "Message Queues",
      content: `A Message Queue is a buffer that stores data/events until a service is ready to process them (e.g., Kafka, RabbitMQ).

1. **Producer:** Creates a message ("User signed up!").
2. **Queue:** Holds the message safely.
3. **Consumer:** Reads the message and does the work ("Send Welcome Email").

**Benefits:**
- **Decoupling:** Services don't need to know about each other.
- **Spike Buffering:** Smooths out huge spikes in traffic.
- **Fault Tolerance:** If a consumer crashes, messages stay safely in the queue.`
    },
    {
      id: "microservices",
      title: "Microservices vs Monoliths",
      content: `### The Monolith
Your entire application written in one giant codebase.
- **Pros:** Easy to deploy initially, simple to test.
- **Cons:** A bug in one feature can crash the whole app. Hard to scale specific parts.

### Microservices
Splitting the app into dozens of tiny, independent apps (Payment Service, Inventory Service).
- **Pros:** Independent scaling, fault isolation.
- **Cons:** Extremely complex. Managing network latency and distributed data is difficult.

> **Tip:** Start with a Monolith. Extract Microservices only when the Monolith becomes too painful to manage.`
    }
  ]
};

export const capTheorem: Course = {
  slug: "the-cap-theorem",
  title: "The CAP Theorem",
  description: "Understand the immutable laws of distributed systems and the trade-offs between consistency and availability.",
  category: "System Design",
  author: "Gnanadhan",
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  readTime: "5 min read",
  keywords: ["CAP Theorem", "Distributed Systems", "Consistency", "Availability", "Partition Tolerance"],
  sections: [
    {
      id: "cap-intro",
      title: "What is the CAP Theorem?",
      content: `The CAP Theorem states that a distributed data store can only guarantee **two out of three** characteristics simultaneously:

1. **Consistency (C):** Every read receives the most recent write or an error.
2. **Availability (A):** Every request receives a non-error response, without the guarantee that it contains the most recent write.
3. **Partition Tolerance (P):** The system continues to operate despite network failures between nodes.`
    },
    {
      id: "ap-vs-cp",
      title: "AP vs CP Systems",
      content: `Because networks will always fail occasionally, **Partition Tolerance (P)** is mandatory. You must choose between Consistency and Availability.

### 1. CP Systems (Consistency + Partition Tolerance)
*When the network breaks, the system returns an error rather than stale data.*
- **Example:** A Banking system. You can't withdraw money if the servers can't sync.

### 2. AP Systems (Availability + Partition Tolerance)
*When the network breaks, the system returns the best data it has, even if outdated.*
- **Example:** Social Media Feeds. It's better to show an old post than an error page.`
    }
  ]
};

export const systemDesignLessons = [
  introToSystemDesign,
  scalingAndLoadBalancing,
  databasesAndCaching,
  messageQueuesMicroservices,
  capTheorem
];
