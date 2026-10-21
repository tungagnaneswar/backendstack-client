"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  SectionWrapper, 
  StaggerContainer, 
  StaggerItem 
} from "@/shared/ui/motion-wrapper";
import { SectionHeader } from "@/shared/ui/section-header";
import {
  Server,
  Database,
  Cpu,
  Layers,
  Shield,
  Zap,
  CheckCircle2,
  Code2,
  Terminal,
  Copy,
  Check,
  ArrowRight,
  Search,
  Workflow,
  Sparkles,
  GitBranch,
  Gauge,
  Box,
  FileCode,
  CheckCheck
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type TechCategory = 
  | "All"
  | "Frameworks & Web"
  | "Persistence & Caching"
  | "Streaming & Concurrency"
  | "Testing & Tooling"
  | "Runtimes & Cloud";

export interface SupportiveTech {
  id: string;
  name: string;
  version: string;
  category: TechCategory;
  badge: string;
  badgeColor: string;
  icon: LucideIcon;
  iconBg: string;
  description: string;
  keyFeatures: string[];
  snippetLabel: string;
  snippetLanguage: string;
  snippetCode: string;
  courseLink: string;
  courseLabel: string;
}

const SUPPORTIVE_TECHNOLOGIES: SupportiveTech[] = [
  // 1. Frameworks & Web
  {
    id: "spring-boot",
    name: "Spring Boot",
    version: "v3.3 / Java 21",
    category: "Frameworks & Web",
    badge: "Core Enterprise Backbone",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    icon: Server,
    iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    description:
      "The definitive framework for modern Java backends. Powers robust REST APIs, microservices, and auto-configured production setups with minimal boilerplate.",
    keyFeatures: [
      "Native support for Virtual Threads (Loom) via simple flag",
      "Ahead-of-Time (AOT) engine for sub-50ms GraalVM builds",
      "Unified production metrics via Micrometer & Actuator",
    ],
    snippetLabel: "application.yml (Virtual Threads + HikariCP)",
    snippetLanguage: "yaml",
    snippetCode: `spring:
  threads:
    virtual:
      enabled: true
  datasource:
    hikari:
      maximum-pool-size: 20
      connection-timeout: 20000`,
    courseLink: "/courses/system-design",
    courseLabel: "Master in System Design",
  },
  {
    id: "spring-security",
    name: "Spring Security",
    version: "v6.3 / Jakarta EE 10",
    category: "Frameworks & Web",
    badge: "Stateless Auth & RBAC",
    badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    icon: Shield,
    iconBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    description:
      "Enterprise authentication and access control. Built around modern SecurityFilterChain beans, declarative RBAC, and standard OAuth2/OIDC resource server flows.",
    keyFeatures: [
      "Component-based SecurityFilterChain without deprecated adapters",
      "Stateless JWT validation and claim extraction",
      "Granular method security via @PreAuthorize annotations",
    ],
    snippetLabel: "SecurityConfig.java (Stateless JWT Filter)",
    snippetLanguage: "java",
    snippetCode: `@Bean
public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(AbstractHttpConfigurer::disable)
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/public/**").permitAll()
            .anyRequest().authenticated())
        .oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
        .build();
}`,
    courseLink: "/courses/java",
    courseLabel: "Enterprise Security in Java",
  },
  {
    id: "quarkus",
    name: "Quarkus",
    version: "v3.12 / Supersonic",
    category: "Frameworks & Web",
    badge: "Cloud-Native & Serverless",
    badgeColor: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    icon: Zap,
    iconBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    description:
      "Tailored for Kubernetes and containerized microservices. Eliminates runtime reflection at build time for instant startup and minuscule memory footprint.",
    keyFeatures: [
      "Sub-millisecond startup times for scale-to-zero workloads",
      "Unified reactive and imperative programming with Mutiny",
      "Instant continuous dev mode with live reload in <500ms",
    ],
    snippetLabel: "OrderResource.java (Reactive Endpoint)",
    snippetLanguage: "java",
    snippetCode: `@Path("/orders")
@ApplicationScoped
public class OrderResource {
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Uni<List<Order>> listAll() {
        return Order.listAll();
    }
}`,
    courseLink: "/courses/devops",
    courseLabel: "Cloud-Native Java Track",
  },

  // 2. Persistence & Caching
  {
    id: "postgresql-hikari",
    name: "PostgreSQL & HikariCP",
    version: "v16 / Hikari 5.1",
    category: "Persistence & Caching",
    badge: "ACID Relational Core",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    icon: Database,
    iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    description:
      "The relational database standard for enterprise Java, paired with HikariCP — the fastest zero-overhead connection pool in the JVM ecosystem.",
    keyFeatures: [
      "Bytecode-optimized thread-safe connection pooling",
      "Native support for JSONB, partial indexes, and partitioning",
      "Automated schema versioning via Flyway & Liquibase",
    ],
    snippetLabel: "DataSourceConfig.java (Hikari Pool)",
    snippetLanguage: "java",
    snippetCode: `HikariConfig config = new HikariConfig();
config.setJdbcUrl("jdbc:postgresql://db:5432/orders");
config.setMaximumPoolSize(25);
config.setLeakDetectionThreshold(5000);
HikariDataSource ds = new HikariDataSource(config);`,
    courseLink: "/courses/databases",
    courseLabel: "Database Engineering Track",
  },
  {
    id: "hibernate-jpa",
    name: "Hibernate 6 & JPA",
    version: "Jakarta JPA 3.1",
    category: "Persistence & Caching",
    badge: "ORM & Query Optimization",
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    icon: Layers,
    iconBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    description:
      "Transforms relational tables into domain models with optimized SQL generation, first/second-level caching, and protection against lost updates.",
    keyFeatures: [
      "Semantic Query Model (SQM) generating dialect-tuned SQL",
      "Optimistic locking using @Version preventing race conditions",
      "Entity graph fetching (@NamedEntityGraph) solving N+1 queries",
    ],
    snippetLabel: "Account.java (Optimistic Locking)",
    snippetLanguage: "java",
    snippetCode: `@Entity
@Table(name = "accounts")
public class Account {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Version
    private Long version; // Concurrency protection

    @Column(nullable = false)
    private BigDecimal balance;
}`,
    courseLink: "/courses/databases",
    courseLabel: "Advanced JPA & ORM",
  },
  {
    id: "redis-redisson",
    name: "Redis & Redisson",
    version: "v7.2 / Redisson 3.32",
    category: "Persistence & Caching",
    badge: "Distributed Locks & Cache",
    badgeColor: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    icon: Gauge,
    iconBg: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
    description:
      "In-memory data grid used across distributed Java microservices for sub-millisecond caching, distributed locks, session persistence, and rate-limiting.",
    keyFeatures: [
      "Distributed locks (RLock) with automatic lease watchdog",
      "Declarative caching with Spring Cache (@Cacheable / TTL)",
      "Distributed token-bucket rate limiting across instances",
    ],
    snippetLabel: "InventoryLock.java (Distributed RLock)",
    snippetLanguage: "java",
    snippetCode: `RLock lock = redissonClient.getLock("order:sku:4821");
if (lock.tryLock(5, 30, TimeUnit.SECONDS)) {
    try {
        inventoryService.deductStock(order);
    } finally {
        lock.unlock();
    }
}`,
    courseLink: "/courses/system-design",
    courseLabel: "Distributed Caching in System Design",
  },

  // 3. Streaming & Concurrency
  {
    id: "apache-kafka",
    name: "Apache Kafka",
    version: "v3.7 / KRaft Mode",
    category: "Streaming & Concurrency",
    badge: "Distributed Event Log",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    icon: Workflow,
    iconBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    description:
      "High-throughput distributed event streaming platform handling millions of events/sec. Forms the immutable append-only backbone for modern asynchronous microservices.",
    keyFeatures: [
      "Decoupled event pipelines with partition-level ordering",
      "Spring for Apache Kafka with automatic consumer rebalancing",
      "Idempotent producers & transactional outbox patterns",
    ],
    snippetLabel: "OrderConsumer.java (Kafka Listener)",
    snippetLanguage: "java",
    snippetCode: `@KafkaListener(
    topics = "orders.v1",
    groupId = "fulfillment-svc",
    concurrency = "3"
)
public void onOrderEvent(@Payload OrderEvent event, Acknowledgment ack) {
    fulfillmentService.process(event);
    ack.acknowledge();
}`,
    courseLink: "/courses/system-design",
    courseLabel: "Event-Driven Architecture Guide",
  },
  {
    id: "project-loom",
    name: "Project Loom & Virtual Threads",
    version: "OpenJDK 21 / JEP 444",
    category: "Streaming & Concurrency",
    badge: "High-Throughput I/O",
    badgeColor: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    icon: Cpu,
    iconBg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    description:
      "Lightweight user-mode threads scheduled by the JVM runtime. Replaces complex reactive code with clean, intuitive synchronous code while scaling to millions of concurrent tasks.",
    keyFeatures: [
      "Automatic unmounting from OS carrier threads during blocking I/O",
      "Structured Concurrency (JEP 453) treating workflows as single units",
      "Near-zero memory footprint compared to 1MB OS thread stacks",
    ],
    snippetLabel: "ParallelTasks.java (Virtual Thread Executor)",
    snippetLanguage: "java",
    snippetCode: `// Run 10,000 parallel blocking tasks with minimal OS memory
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    IntStream.range(0, 10_000).forEach(i -> {
        executor.submit(() -> remoteService.fetchStatus(i));
    });
} // Automatically joins and completes cleanly`,
    courseLink: "/articles",
    courseLabel: "Virtual Threads Architectural Guide",
  },
  {
    id: "netty",
    name: "Netty",
    version: "v4.1.111 / Non-blocking",
    category: "Streaming & Concurrency",
    badge: "Async Network Protocol",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    icon: Box,
    iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    description:
      "Asynchronous, event-driven network framework. Underpins high-performance Java infrastructure including Spring WebFlux, gRPC Java, Cassandra drivers, and API gateways.",
    keyFeatures: [
      "Zero-copy buffer slicing via ByteBuf allocations",
      "Pipeline-based protocol codec handlers (HTTP/2, WebSocket)",
      "High-throughput event loops avoiding OS thread context switching",
    ],
    snippetLabel: "NettyServerBootstrap.java (Event Loop)",
    snippetLanguage: "java",
    snippetCode: `EventLoopGroup bossGroup = new NioEventLoopGroup(1);
EventLoopGroup workerGroup = new NioEventLoopGroup();
ServerBootstrap b = new ServerBootstrap();
b.group(bossGroup, workerGroup)
 .channel(NioServerSocketChannel.class)
 .childHandler(new HttpChannelInitializer());`,
    courseLink: "/courses/system-design",
    courseLabel: "High-Throughput Networking",
  },

  // 4. Testing & Tooling
  {
    id: "testcontainers",
    name: "Testcontainers",
    version: "v1.20 / Cloud-Native",
    category: "Testing & Tooling",
    badge: "Zero-Mock Integration Tests",
    badgeColor: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    icon: CheckCircle2,
    iconBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    description:
      "Orchestrates real Docker containers directly from JUnit 5 tests. Replaces fragile in-memory H2 databases with actual production PostgreSQL, Kafka, and Redis instances.",
    keyFeatures: [
      "Zero-mock integration testing guaranteeing exact SQL parity",
      "@ServiceConnection automatically injects connection properties",
      "Automatic cleanup and teardown of disposable containers",
    ],
    snippetLabel: "OrderRepoIT.java (Real PostgreSQL Container)",
    snippetLanguage: "java",
    snippetCode: `@SpringBootTest
@Testcontainers
class OrderRepositoryIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> postgres = 
        new PostgreSQLContainer<>("postgres:16-alpine");

    @Test
    void verifiesRealPostgresBehavior() { ... }
}`,
    courseLink: "/courses/java",
    courseLabel: "Production Integration Testing",
  },
  {
    id: "junit-assertj",
    name: "JUnit 5 & AssertJ",
    version: "JUnit 5.10 / AssertJ 3.25",
    category: "Testing & Tooling",
    badge: "Modern Test Suite",
    badgeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    icon: Code2,
    iconBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    description:
      "The gold standard testing foundation for modern Java. Features fluent assertion chaining, parameterized tests, and extensible lifecycle hooks.",
    keyFeatures: [
      "Fluent, human-readable assertion chains with AssertJ",
      "Parameterized testing with @CsvSource and @MethodSource",
      "Lifecycle extension points via TestWatcher & BeforeEachCallback",
    ],
    snippetLabel: "AccountTest.java (Fluent Assertions)",
    snippetLanguage: "java",
    snippetCode: `@ParameterizedTest
@ValueSource(strings = {"ACTIVE", "VERIFIED"})
void shouldAcceptLegitimateStatuses(String status) {
    var result = accountService.validateState(status);
    assertThat(result.isValid()).isTrue();
    assertThat(result.getErrors()).isEmpty();
}`,
    courseLink: "/courses/java",
    courseLabel: "Core Java Testing Patterns",
  },
  {
    id: "jmh",
    name: "JMH (Microbenchmarks)",
    version: "v1.37 / OpenJDK Tooling",
    category: "Testing & Tooling",
    badge: "Nanosecond Precision",
    badgeColor: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    icon: Terminal,
    iconBg: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
    description:
      "The official OpenJDK harness for benchmarking Java code down to nanoseconds. Eliminates false positives from JIT dead-code elimination and steady-state warm-up.",
    keyFeatures: [
      "Prevents dead-code elimination using Blackhole consumers",
      "Nanosecond throughput and average execution time profiling",
      "GC allocation profiling to identify hidden object thrashing",
    ],
    snippetLabel: "PatternBenchmark.java (JMH Microbenchmark)",
    snippetLanguage: "java",
    snippetCode: `@Benchmark
@BenchmarkMode(Mode.AverageTime)
@OutputTimeUnit(TimeUnit.NANOSECONDS)
public void benchmarkPatternMatching(Blackhole bh) {
    String label = formatter.format(sampleTransaction);
    bh.consume(label);
}`,
    courseLink: "/articles",
    courseLabel: "Read Benchmarking Guide",
  },

  // 5. Runtimes & Cloud
  {
    id: "openjdk-21",
    name: "OpenJDK 21 LTS",
    version: "LTS Standard",
    category: "Runtimes & Cloud",
    badge: "Core Platform Standard",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    icon: Cpu,
    iconBg: "bg-primary/10 text-primary border-primary/20",
    description:
      "The official reference implementation of modern Java SE. Incorporates exhaustive pattern matching, sealed class hierarchies, sequenced collections, and record types.",
    keyFeatures: [
      "Exhaustive pattern matching for switch and Record Patterns",
      "Sequenced Collections for uniform first/last element access",
      "Foreign Function & Memory API (JEP 454) calling native libraries",
    ],
    snippetLabel: "PatternMatching.java (Java 21 Record Pattern)",
    snippetLanguage: "java",
    snippetCode: `// Exhaustive compiler-verified pattern matching
public String route(Transaction tx) {
    return switch (tx) {
        case CardPayment(var id, var amount) -> "Card: " + amount;
        case CryptoPayment(var hash, var net) -> "Crypto: " + hash;
        case WirePayment(var iban) -> "Wire: " + iban;
    };
}`,
    courseLink: "/courses/java",
    courseLabel: "Java 21 Foundations Course",
  },
  {
    id: "hotspot-zgc",
    name: "HotSpot & Generational ZGC",
    version: "JDK 21 / JEP 439",
    category: "Runtimes & Cloud",
    badge: "Sub-ms Garbage Collector",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    icon: Gauge,
    iconBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    description:
      "The industry-leading runtime engine featuring C1/C2 JIT compilation and Generational ZGC for guaranteed sub-millisecond stop-the-world garbage collection pauses.",
    keyFeatures: [
      "Sub-millisecond pause times regardless of heap size (8MB to 16TB)",
      "Concurrent generational collection without freezing threads",
      "Color pointers and load barriers enabling live heap compaction",
    ],
    snippetLabel: "Production JVM Flags (Low-Pause ZGC)",
    snippetLanguage: "bash",
    snippetCode: `# Production Low-Pause High-Throughput Flags
java -XX:+UseZGC \\
     -XX:+ZGenerational \\
     -XX:+AlwaysPreTouch \\
     -Xms8g -Xmx8g \\
     -XX:+UseStringDeduplication \\
     -jar service.jar`,
    courseLink: "/articles",
    courseLabel: "JVM & Low-Pause GC Deep Dive",
  },
  {
    id: "graalvm-native",
    name: "GraalVM Native Image",
    version: "v21 / Mandrel AOT",
    category: "Runtimes & Cloud",
    badge: "Ahead-of-Time Binary",
    badgeColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    icon: Box,
    iconBg: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    description:
      "AOT compiler that translates Java bytecode into standalone native machine executables. Delivers instantaneous cold boots and 85% memory reductions for containers.",
    keyFeatures: [
      "Sub-25ms cold startup for serverless and Kubernetes workloads",
      "Drastic memory reduction (30MB RSS vs 350MB JVM heap)",
      "Closed-world static analysis removing unused dead bytecode",
    ],
    snippetLabel: "Native Build Command (Maven)",
    snippetLanguage: "bash",
    snippetCode: `# Compile to standalone native binary
./mvnw clean native:compile -Pnative

# Resulting binary: target/payment-service (38MB)
# Cold start latency: 0.024s | RSS: 32MB`,
    courseLink: "/courses/devops",
    courseLabel: "GraalVM on Kubernetes",
  },
  {
    id: "maven-gradle",
    name: "Maven & Gradle",
    version: "Maven 3.9 / Gradle 8.8",
    category: "Runtimes & Cloud",
    badge: "Build Lifecycle & BOM",
    badgeColor: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20",
    icon: GitBranch,
    iconBg: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20",
    description:
      "The build automation backbone managing dependency mediation, version BOMs (Bill of Materials), multi-module architectures, and CI/CD pipelines.",
    keyFeatures: [
      "Bill of Materials (BOM) management preventing dependency hell",
      "Incremental compilation and build cache for rapid turnarounds",
      "Automated unit & integration test orchestration in CI/CD",
    ],
    snippetLabel: "pom.xml (Bill of Materials Import)",
    snippetLanguage: "xml",
    snippetCode: `<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-dependencies</artifactId>
            <version>3.3.4</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>`,
    courseLink: "/courses/devops",
    courseLabel: "DevOps & Build Pipelines",
  },
];

const CATEGORIES: TechCategory[] = [
  "All",
  "Frameworks & Web",
  "Persistence & Caching",
  "Streaming & Concurrency",
  "Testing & Tooling",
  "Runtimes & Cloud",
];

export function JavaEcosystemTechSection() {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSnippetId, setExpandedSnippetId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTech = useMemo(() => {
    return SUPPORTIVE_TECHNOLOGIES.filter((tech) => {
      const matchesCategory =
        selectedCategory === "All" || tech.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        tech.name.toLowerCase().includes(query) ||
        tech.description.toLowerCase().includes(query) ||
        tech.keyFeatures.some((f) => f.toLowerCase().includes(query)) ||
        tech.badge.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const toggleSnippet = (id: string) => {
    setExpandedSnippetId((prev) => (prev === id ? null : id));
  };

  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback if clipboard permission is restricted
    }
  };

  return (
    <SectionWrapper className="section-padding bg-background border-t border-border relative">
      <div className="container-page max-w-7xl mx-auto">
        <SectionHeader
          badge="Production Infrastructure"
          title="Supportive Technologies under the"
          gradientText="Java Ecosystem"
          subtitle="Real enterprise systems are never built in isolation. Master the verified frameworks, data stores, event brokers, and runtimes that power production Java."
        />

        {/* Filter Controls: Category Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 sm:mb-10">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/60 border border-border w-full md:w-auto overflow-x-auto no-scrollbar">
            {CATEGORIES.map((category) => {
              const count =
                category === "All"
                  ? SUPPORTIVE_TECHNOLOGIES.length
                  : SUPPORTIVE_TECHNOLOGIES.filter((t) => t.category === category).length;
              const isSelected = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? "bg-card text-foreground shadow-xs border border-border font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/80"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                      isSelected
                        ? "bg-primary/10 text-primary font-bold"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tech, e.g. Loom, Kafka, ZGC..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-card border border-border placeholder:text-muted-foreground/70 focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground hover:text-foreground px-1 py-0.5"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Supportive Technologies Cards Grid */}
        <StaggerContainer
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.05}
        >
          {filteredTech.map((tech) => {
            const isSnippetOpen = expandedSnippetId === tech.id;
            const isCopied = copiedId === tech.id;

            return (
              <StaggerItem key={tech.id} className="h-full">
                <div className="group rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between h-full relative">
                  <div>
                    {/* Header: Icon, Tech Name & Spec Badge */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${tech.iconBg}`}
                        >
                          <tech.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                            {tech.name}
                          </h3>
                          <span className="text-[11px] font-semibold text-muted-foreground">
                            {tech.version}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 ${tech.badgeColor}`}
                      >
                        {tech.badge}
                      </span>
                    </div>

                    {/* Architectural Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed mb-5 font-normal">
                      {tech.description}
                    </p>

                    {/* Key Engineering Features */}
                    <div className="space-y-2 mb-5 pt-3 border-t border-border/60">
                      {tech.keyFeatures.map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-[11px] text-foreground/90 font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    {/* Snippet Toggle Button */}
                    <div className="pt-2 mb-3">
                      <button
                        onClick={() => toggleSnippet(tech.id)}
                        className="inline-flex items-center justify-between w-full px-3 py-1.5 rounded-lg bg-muted/60 hover:bg-muted text-[11px] font-semibold text-muted-foreground hover:text-foreground border border-border transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-primary" />
                          <span>
                            {isSnippetOpen ? "Hide Config Snippet" : "Inspect Code / Config"}
                          </span>
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase font-mono">
                          {tech.snippetLanguage}
                        </span>
                      </button>

                      {/* Expandable Code / Config Drawer */}
                      <AnimatePresence>
                        {isSnippetOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden mt-2"
                          >
                            <div className="rounded-xl bg-slate-950 dark:bg-slate-900 border border-slate-800 p-3 text-[11px] font-mono relative">
                              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-slate-400">
                                <span>{tech.snippetLabel}</span>
                                <button
                                  onClick={() => handleCopyCode(tech.id, tech.snippetCode)}
                                  className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                                  title="Copy snippet"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-400" />
                                      <span className="text-emerald-400">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="text-slate-200 overflow-x-auto leading-relaxed scrollbar-thin">
                                <code>{tech.snippetCode}</code>
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Footer Course / Article Bridge Link */}
                    <div className="pt-2 border-t border-border/50 flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Curriculum Bridge
                      </span>
                      <Link
                        href={tech.courseLink}
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary/80 transition-colors group/link"
                      >
                        <span>{tech.courseLabel}</span>
                        <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {filteredTech.length === 0 && (
          <div className="text-center py-12 border border-dashed border-border rounded-2xl bg-card">
            <p className="text-sm font-semibold text-foreground mb-1">
              No matching supportive technologies found
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Try adjusting your search query or reset the category filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Clean Architectural Topology Blueprint */}
        <div className="mt-14 sm:mt-16 rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
          <div className="max-w-3xl mb-6">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-wider mb-2">
              <Workflow className="w-3.5 h-3.5" />
              <span>Production Topology</span>
            </div>
            <h4 className="text-lg font-bold text-foreground">
              How Supportive Technologies Connect in Enterprise Java
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
              Every layer in Gnanadhan's curriculum is mapped to this exact production topology — from client ingress to the HotSpot JVM execution engine.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 pt-2">
            {[
              {
                step: "01. Ingress & Auth",
                tech: "Spring Security 6",
                desc: "Stateless JWT & OAuth2 RBAC",
                border: "border-teal-500/30",
              },
              {
                step: "02. Services & I/O",
                tech: "Spring Boot 3 + Loom",
                desc: "Virtual Thread Concurrency",
                border: "border-primary/30",
              },
              {
                step: "03. Event Streaming",
                tech: "Apache Kafka",
                desc: "Partitioned Event Log",
                border: "border-purple-500/30",
              },
              {
                step: "04. Persistence",
                tech: "Postgres + Redis",
                desc: "ACID Tables & RLock Caches",
                border: "border-blue-500/30",
              },
              {
                step: "05. Verification",
                tech: "Testcontainers",
                desc: "Zero-Mock Integration Tests",
                border: "border-emerald-500/30",
              },
              {
                step: "06. Execution",
                tech: "HotSpot ZGC / GraalVM",
                desc: "Sub-ms GC or Native AOT",
                border: "border-amber-500/30",
              },
            ].map((node) => (
              <div
                key={node.step}
                className={`p-3.5 rounded-xl bg-card border ${node.border} shadow-2xs flex flex-col justify-between`}
              >
                <div>
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                    {node.step}
                  </span>
                  <p className="text-xs font-bold text-foreground leading-tight mb-1">
                    {node.tech}
                  </p>
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  {node.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
