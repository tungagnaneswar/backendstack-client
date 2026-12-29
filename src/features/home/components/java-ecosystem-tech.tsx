"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  Pause,
  Play,
  Workflow,
  GitBranch,
  Gauge,
  Box,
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
    icon: Server,
    iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    description:
      "Spring Boot configures common parts of a Java application for you. This example enables virtual threads and limits how many database connections the application can use.",
    keyFeatures: [
      "Use virtual threads to handle requests",
      "Share a pool of up to 20 database connections",
      "Wait up to 20 seconds for an available connection",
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
    courseLink: "/courses/java/spring-boot-rest-api",
    courseLabel: "Build a Spring Boot REST API",
  },
  {
    id: "spring-security",
    name: "Spring Security",
    version: "v6.3 / Jakarta EE 10",
    category: "Frameworks & Web",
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
    courseLink: "/courses/java/spring-boot-integration-tests",
    courseLabel: "Spring Boot integration tests",
  },
  {
    id: "quarkus",
    name: "Quarkus",
    version: "v3.12 / Supersonic",
    category: "Frameworks & Web",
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
    courseLink: "/courses/system-design/scaling-and-load-balancing",
    courseLabel: "Scaling and load balancing",
  },

  // 2. Persistence & Caching
  {
    id: "postgresql-hikari",
    name: "PostgreSQL & HikariCP",
    version: "v16 / Hikari 5.1",
    category: "Persistence & Caching",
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
    courseLink: "/courses/databases/database-architecture-optimization",
    courseLabel: "Database architecture and optimization",
  },
  {
    id: "hibernate-jpa",
    name: "Hibernate 6 & JPA",
    version: "Jakarta JPA 3.1",
    category: "Persistence & Caching",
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
    courseLink: "/courses/databases/intermediate-sql-joins-aggregations",
    courseLabel: "SQL joins and aggregations",
  },
  {
    id: "redis-redisson",
    name: "Redis & Redisson",
    version: "v7.2 / Redisson 3.32",
    category: "Persistence & Caching",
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
    courseLink: "/courses/system-design/databases-and-caching",
    courseLabel: "Databases and caching",
  },

  // 3. Streaming & Concurrency
  {
    id: "apache-kafka",
    name: "Apache Kafka",
    version: "v3.7 / KRaft Mode",
    category: "Streaming & Concurrency",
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
    courseLink: "/courses/system-design/message-queues-and-microservices",
    courseLabel: "Message queues and microservices",
  },
  {
    id: "project-loom",
    name: "Project Loom & Virtual Threads",
    version: "OpenJDK 21 / JEP 444",
    category: "Streaming & Concurrency",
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
    courseLink: "/courses/java/multithreading-in-java",
    courseLabel: "Multithreading in Java",
  },
  {
    id: "netty",
    name: "Netty",
    version: "v4.1.111 / Non-blocking",
    category: "Streaming & Concurrency",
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
    courseLink: "/courses/system-design/scaling-and-load-balancing",
    courseLabel: "Scaling and load balancing",
  },

  // 4. Testing & Tooling
  {
    id: "testcontainers",
    name: "Testcontainers",
    version: "v1.20 / Cloud-Native",
    category: "Testing & Tooling",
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
    courseLink: "/courses/java/exception-handling-in-java",
    courseLabel: "Exception handling",
  },
  {
    id: "junit-assertj",
    name: "JUnit 5 & AssertJ",
    version: "JUnit 5.10 / AssertJ 3.25",
    category: "Testing & Tooling",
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
    courseLink: "/courses/java/class-vs-object",
    courseLabel: "Classes and objects",
  },
  {
    id: "jmh",
    name: "JMH (Microbenchmarks)",
    version: "v1.37 / OpenJDK Tooling",
    category: "Testing & Tooling",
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
    courseLink: "/courses/java/how-java-works-internally",
    courseLabel: "How Java works internally",
  },

  // 5. Runtimes & Cloud
  {
    id: "openjdk-21",
    name: "OpenJDK 21 LTS",
    version: "LTS Standard",
    category: "Runtimes & Cloud",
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
    courseLabel: "Java programming",
  },
  {
    id: "hotspot-zgc",
    name: "HotSpot & Generational ZGC",
    version: "JDK 21 / JEP 439",
    category: "Runtimes & Cloud",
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
    courseLink: "/courses/java/jvm-vs-jre-vs-jdk",
    courseLabel: "JVM, JRE and JDK",
  },
  {
    id: "graalvm-native",
    name: "GraalVM Native Image",
    version: "v21 / Mandrel AOT",
    category: "Runtimes & Cloud",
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
    courseLink: "/courses/java/how-java-works-internally",
    courseLabel: "How Java works internally",
  },
  {
    id: "maven-gradle",
    name: "Maven & Gradle",
    version: "Maven 3.9 / Gradle 8.8",
    category: "Runtimes & Cloud",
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
    courseLink: "/courses/java/jvm-vs-jre-vs-jdk",
    courseLabel: "JVM, JRE and JDK",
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

const AUTO_CYCLE_MS = 10000;

function highlightSnippetLine(line: string) {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return <span className="text-slate-400 italic">{line}</span>;
  }
  const tokens = line.split(
    /(@[A-Z]\w*|\b(?:public|class|interface|record|private|static|final|void|var|new|return|switch|case|try|finally|if|else|throws|import|spring|threads|virtual|datasource|hikari)\b|"[^"]*"|\b\d+[a-zA-Z]?\b|\b[A-Z]\w*\b)/g
  );
  return tokens.map((token, idx) => {
    if (idx % 2 === 0 || !token) return token;
    if (token.startsWith("@")) return <span key={idx} className="text-amber-300">{token}</span>;
    if (/^"/.test(token)) return <span key={idx} className="text-emerald-300">{token}</span>;
    if (/^\d/.test(token)) return <span key={idx} className="text-amber-200">{token}</span>;
    if (/^[A-Z]/.test(token)) return <span key={idx} className="text-teal-200">{token}</span>;
    return <span key={idx} className="text-sky-300">{token}</span>;
  });
}

export function JavaEcosystemTechSection() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>("All");
  const [selectedTechId, setSelectedTechId] = useState<string>(SUPPORTIVE_TECHNOLOGIES[0].id);
  const [autoCycle, setAutoCycle] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTech = useMemo(() => {
    return SUPPORTIVE_TECHNOLOGIES.filter(
      (tech) => selectedCategory === "All" || tech.category === selectedCategory
    );
  }, [selectedCategory]);

  const activeTech =
    filteredTech.find((t) => t.id === selectedTechId) ?? filteredTech[0] ?? SUPPORTIVE_TECHNOLOGIES[0];
  const ActiveIcon = activeTech.icon;

  useEffect(() => {
    if (!autoCycle || prefersReduced || filteredTech.length <= 1) {
      return;
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    const stopTour = () => setAutoCycle(false);
    desktop.addEventListener("change", stopTour);
    const timer = window.setInterval(() => {
      setSelectedTechId((prev) => {
        const idx = filteredTech.findIndex((t) => t.id === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % filteredTech.length;
        return filteredTech[nextIdx].id;
      });
    }, AUTO_CYCLE_MS);
    return () => {
      desktop.removeEventListener("change", stopTour);
      window.clearInterval(timer);
    };
  }, [autoCycle, prefersReduced, filteredTech]);

  const handleSelectTech = (id: string) => {
    setAutoCycle(false);
    setSelectedTechId(id);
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
    <section
      className="py-14 lg:py-20"
      aria-labelledby="reference"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 id="reference">Explore the Java stack</h2>
          <button
            type="button"
            onClick={() => setAutoCycle((prev) => !prev)}
            className="hidden items-center gap-2 py-2 text-sm font-semibold text-primary hover:underline lg:motion-safe:flex"
          >
            {autoCycle ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            {autoCycle ? "Pause tour" : "Play tour"}
          </button>
        </div>
        <div className="mb-6 hidden flex-wrap items-center gap-2 lg:flex">
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setAutoCycle(false);
                  setSelectedCategory(category);
                  const first = SUPPORTIVE_TECHNOLOGIES.find(tech => category === "All" || tech.category === category);
                  if (first) setSelectedTechId(first.id);
                }}
                className={`relative px-3 py-2 rounded-lg border text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? "text-primary-foreground border-transparent"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-muted/70"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="stack-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-primary"
                  />
                )}
                <span className="relative">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <select
            className="w-full min-w-0 rounded-lg border border-border bg-card p-3 font-semibold lg:hidden"
            aria-label="Choose a technology"
            value={activeTech.id}
            onChange={(event) => {
              setSelectedCategory("All");
              handleSelectTech(event.target.value);
            }}
          >
            {SUPPORTIVE_TECHNOLOGIES.map(tech => (
              <option value={tech.id} key={tech.id}>{tech.name}</option>
            ))}
          </select>
          <div className="hidden gap-2 lg:col-span-5 lg:grid lg:grid-cols-2">
            {filteredTech.map((tech) => {
              const isSelected = tech.id === activeTech.id;
              const ItemIcon = tech.icon;
              return (
                <button
                  key={tech.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTech(tech.id)}
                  className={`group relative overflow-hidden flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary/40 bg-primary/[0.06] shadow-xs"
                      : "border-border bg-card hover:border-foreground/20 hover:bg-muted/40"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="stack-tech-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl ring-1 ring-primary/35 pointer-events-none"
                    />
                  )}

                  <span className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${tech.iconBg}`}>
                    <ItemIcon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="relative min-w-0">
                    <p className={`text-[13px] font-semibold leading-snug ${isSelected ? "text-primary" : "text-foreground"}`}>
                      {tech.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{tech.version}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 lg:col-span-7" onFocus={() => setAutoCycle(false)}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={activeTech.id}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${activeTech.iconBg}`}>
                      <ActiveIcon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">{activeTech.name}</h3>
                      <p className="text-xs font-medium text-muted-foreground">{activeTech.version}</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">{activeTech.description}</p>

                <ul className="space-y-2 border-t border-border/70 pt-4">
                  {activeTech.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="overflow-hidden rounded-xl bg-[#172721] dark:bg-[#181818] text-slate-100">
                  <div className="flex items-center justify-between border-b border-white/10 bg-white/3 px-4 py-2.5 text-xs text-slate-300">
                    <span className="font-mono truncate">{activeTech.snippetLabel}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(activeTech.id, activeTech.snippetCode)}
                      aria-label={"Copy " + activeTech.name + " example"}
                      className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium hover:bg-white/10 cursor-pointer shrink-0"
                    >
                      {copiedId === activeTech.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre tabIndex={0} aria-label={activeTech.snippetLabel} className="overflow-x-auto px-4 py-3.5 font-mono text-xs leading-6 text-slate-200">
                    <code>
                      {activeTech.snippetCode.split("\n").map((line, lineIdx) => (
                        <span key={lineIdx} className="block">
                          <span className="mr-4 hidden select-none text-slate-400 sm:inline-block" aria-hidden>
                            {lineIdx + 1}
                          </span>
                          {highlightSnippetLine(line)}
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
                  <span className="text-xs font-medium text-muted-foreground">Related course or lesson</span>
                  <Link
                    prefetch={false}
                    href={activeTech.courseLink}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4"
                  >
                    <span>{activeTech.courseLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
