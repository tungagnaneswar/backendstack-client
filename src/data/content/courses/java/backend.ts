import type { Course } from "../index";

interface Example {
  slug: string;
  title: string;
  goal: string;
  topic: string;
  explain: string;
  code: string;
  output: string;
  practice: string;
  setup?: string;
  reference?: string;
}

function lesson(example: Example): Course {
  const { slug, title, goal, topic, explain, code, output, practice, setup, reference } = example;
  const file = code.match(/public (?:class|record) (\w+)/)?.[1];
  const command = setup ?? "Save the file as `" + file + ".java` and run `java " + file + ".java` with JDK 21.";
  return {
    slug, title, description: goal, category: "Java Programming", author: "BackendStack",
    date: "2026-12-18", readTime: code.length > 650 ? "5 min read" : "3 min read",
    keywords: ["Java 21", title, topic],
    sections: [
      { id: "concept", title: topic, content: explain },
      { id: "example", title: "Worked example", content: [command, "```java\n" + code + "\n```"].join("\n\n") },
      { id: "result", title: "Trace the result", content: output },
      { id: "practice", title: "Try it yourself", content: practice + "\n\n" + (reference ?? "[Java learning guides](https://dev.java/learn/)") },
    ],
  };
}

export const gettingStarted = [
  lesson({
    slug: "first-java-program", title: "Run your first Java program",
    goal: "Compile and run a small program that prints a book reservation.",
    topic: "From a source file to a running class",
    explain: "Install a JDK 21 distribution and check that both `java -version` and `javac -version` show version 21. Use a plain text editor or an IDE.\n\nA source file holds the instructions you write. The compiler turns them into a class file containing bytecode. The Java launcher starts the JVM and calls the main method. The argument array contains text typed after the class name.",
    setup: "Save this file as `Reserve.java`. Open a terminal in the same directory.",
    code: `public class Reserve {
    public static void main(String[] args) {
        String title = args.length == 0 ? "Dune" : args[0];
        System.out.println("Reserved " + title);
    }
}`,
    output: "Run `javac Reserve.java` to create `Reserve.class`. Then run `java Reserve` to print `Reserved Dune`. With `java Reserve Solaris`, the argument array contains one string, so the program prints `Reserved Solaris`. Counting starts at zero.\n\nIf the launcher cannot find Reserve, check the current directory and capitalization. Recompile after editing the file.",
    practice: "Pass a title containing spaces. Compare `java Reserve The Hobbit` with `java Reserve \"The Hobbit\"`. The quotes keep the title together as a single argument.",
  }),
  lesson({
    slug: "variables-and-decisions", title: "Variables, types and decisions",
    goal: "Represent inventory with numbers and decide whether a request can be accepted.",
    topic: "Make the conditions explicit",
    explain: "An int stores whole numbers. A boolean stores true or false. Local variables must have a value before you read them. Use a final local variable when the binding should stay the same.\n\nA reservation must request at least one copy and cannot exceed the stock. The logical AND operator requires both comparisons to succeed. If the first fails, Java skips the second.",
    code: `public class Inventory {
    public static void main(String[] args) {
        int stock = 3;
        final int requested = 2;
        boolean allowed = requested > 0 && requested <= stock;
        if (allowed) {
            stock -= requested;
        }
        System.out.println(allowed + " / " + stock);
    }
}`,
    output: "The program prints `true / 1`. The comparisons run before the assignment. A request for four prints `false / 3` and leaves stock unchanged. A negative request would increase stock if the lower bound were missing.",
    practice: "Test requests of −1, 0, 1, 3 and 4. Write down the expected stock first. Then change <= to < and find the boundary case that breaks.",
  }),
  lesson({
    slug: "arrays-loops-methods", title: "Arrays, loops and methods",
    goal: "Turn a batch of reservation requests into one reusable calculation.",
    topic: "Separate the rule from the input",
    explain: "An array holds a fixed number of values of the same type. A for-each loop visits each element in order. A method gives a calculation a name and defines its inputs and result.\n\nHere the policy is all or nothing for each request. A request that is too large leaves the remaining copies available for the next person.",
    code: `public class Batch {
    static int remaining(int stock, int[] requests) {
        for (int quantity : requests) {
            if (quantity <= 0 || quantity > stock) continue;
            stock -= quantity;
        }
        return stock;
    }

    public static void main(String[] args) {
        int[] requests = {2, 4, 1};
        System.out.println(remaining(5, requests));
    }
}`,
    output: "Five copies become three after the first request. Four exceeds three, so continue skips the subtraction. The final request takes one. The result is `2`. The method takes linear time and uses constant extra space.",
    practice: "Try an empty array and a batch containing only invalid quantities. Then move the largest request first. Explain why the order can change which requests succeed.",
  }),
];

export const modernJava = [
  lesson({
    slug: "collections-and-generics", title: "Collections and generics",
    goal: "Choose a List, Set or Map to count requests by title.",
    topic: "Choose the collection by the question",
    explain: "A List preserves encounter order and allows duplicates. A Set answers membership questions. A Map associates a key with one value. Generic type arguments let the compiler check what belongs in each collection.\n\nUse a LinkedHashMap here so the printed report follows the order in which titles first appeared. An ordinary HashMap does not promise that order.",
    code: `import java.util.*;

public class Counts {
    static <T> Map<T, Integer> count(List<T> items) {
        Map<T, Integer> totals = new LinkedHashMap<>();
        for (T item : items) {
            totals.merge(item, 1, Integer::sum);
        }
        return totals;
    }

    public static void main(String[] args) {
        System.out.println(count(List.of("Dune", "Solaris", "Dune")));
    }
}`,
    output: "The first Dune inserts 1. The second calls Integer.sum with the old count and 1. The output is `{Dune=2, Solaris=1}`. T stands for the element type and becomes String at this call site. Map values use Integer because type arguments require reference types.",
    practice: "Pass a list of integer book IDs and predict the new return type. Then count distinct titles by reading the size of the resulting map.",
  }),
  lesson({
    slug: "records-and-equality", title: "Records, equality and validation",
    goal: "Model an API request as a small value with explicit rules.",
    topic: "Validate when a value is created",
    explain: "A record declares components and supplies accessors, equality, hashing and a string representation. Its fields are final. A referenced mutable object can still change, so defensively copy mutable collections when you need a stable snapshot.\n\nA compact constructor checks the arguments before Java assigns the fields. Normalizing whitespace here makes equivalent requests compare consistently.",
    code: `public record Request(String title, int copies) {
    public Request {
        if (title == null || title.isBlank() || copies < 1) {
            throw new IllegalArgumentException("Invalid reservation");
        }
        title = title.strip();
    }

    public static void main(String[] args) {
        var first = new Request(" Dune ", 2);
        var second = new Request("Dune", 2);
        System.out.println(first.equals(second));
        System.out.println(first == second);
    }
}`,
    output: "The record instances contain equal values and print `true` for equals. They were allocated separately, so the identity check prints `false`. The accessor first.copies() returns 2.",
    practice: "Create an invalid request with zero copies. Verify that its construction fails. Add an upper bound of five copies and test both five and six.",
  }),
  lesson({
    slug: "lambdas-and-streams", title: "Lambdas, streams and Optional",
    goal: "Find the first available book without changing the original catalog.",
    topic: "Build a pipeline with a defined result",
    explain: "A lambda expresses a small operation such as testing whether stock is positive. Filter keeps matching entries. Map transforms each remaining book into its title. These stages are lazy. The terminal operation findFirst asks for a result and can stop as soon as a match appears.",
    code: `import java.util.List;

public class Catalog {
    record Book(String title, int stock) {}

    public static void main(String[] args) {
        var books = List.of(new Book("Dune", 0), new Book("Solaris", 2));
        var title = books.stream()
            .filter(book -> book.stock() > 0)
            .map(Book::title)
            .findFirst();
        System.out.println(title.orElse("No stock"));
    }
}`,
    output: "The first book fails the predicate. The next passes, and its accessor supplies `Solaris`. The return type is Optional<String>. When no book is available, orElse supplies the fallback. Calling get on an empty Optional would throw.",
    practice: "Change both stock values to zero. Then use filter followed by count to report how many titles are available. Keep inventory updates out of the pipeline.",
  }),
  lesson({
    slug: "java-file-io", title: "File I/O and resource ownership",
    goal: "Read a catalog line by line and close the input reliably.",
    topic: "Give each open resource an owner",
    explain: "A file stream may keep an operating system handle open after the terminal operation finishes. A try-with-resources block closes the stream when control leaves the block, including when the pipeline throws. Files.lines reads progressively, which avoids retaining the entire input in memory.",
    code: `import java.nio.file.*;
import java.io.IOException;

public class ImportBooks {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("catalog", ".txt");
        try {
            Files.writeString(file, "Dune\\n\\nSolaris\\n");
            try (var lines = Files.lines(file)) {
                long count = lines.filter(s -> !s.isBlank()).count();
                System.out.println(count);
            }
        } finally {
            Files.deleteIfExists(file);
        }
    }
}`,
    output: "The blank line is filtered out and the program prints `2`. The inner block closes the reader. The outer finally block then removes only the temporary file created by this run.",
    practice: "Add a duplicate title and compare count with distinct().count(). Explain why removing duplicates can increase memory use on a large input.",
  }),
];
const springGuide = "[Spring REST guide](https://spring.io/guides/gs/rest-service/)";
const testGuide = "[Spring testing guide](https://spring.io/guides/gs/testing-web/)";
const jdbcGuide = "[Spring JDBC guide](https://spring.io/guides/gs/relational-data-access/)";
const codeBlock = (language: string, source: string) => "```" + language + "\n" + source + "\n```";

export const backendJava = [
  lesson({
    slug: "atomic-inventory", title: "Protect shared state under concurrency",
    goal: "Prevent two concurrent reservations from claiming the last copy.",
    topic: "The gap between checking and updating",
    explain: "Two threads can both observe a stock of one before either writes a new value. Making a field volatile gives visibility guarantees but leaves the check and the update as separate actions. An atomic compare-and-set changes one value only if it still matches the value previously observed.",
    code: `import java.util.concurrent.atomic.AtomicInteger;

public class LastCopy {
    private final AtomicInteger stock = new AtomicInteger(1);

    boolean reserve() {
        int seen;
        do {
            seen = stock.get();
            if (seen <= 0) return false;
        } while (!stock.compareAndSet(seen, seen - 1));
        return true;
    }

    public static void main(String[] args) throws Exception {
        var shelf = new LastCopy();
        Runnable attempt = () -> System.out.println(shelf.reserve());
        var a = Thread.startVirtualThread(attempt);
        var b = Thread.startVirtualThread(attempt);
        a.join();
        b.join();
    }
}`,
    output: "You get one true and one false in either order. If a competing thread wins the update, the losing thread rereads stock. It sees zero and stops. A successful compare-and-set is the instant the reservation takes effect.\n\nThis approach protects one value inside one process. Separate service instances need a shared authority such as the database in the JDBC lesson.",
    practice: "Start with three copies and launch ten attempts. Count successful operations after joining every thread. Which invariant would fail if each service instance owned a separate counter?",
  }),
  lesson({
    slug: "virtual-threads-java-21", title: "Virtual threads and bounded concurrency",
    goal: "Run blocking work concurrently while limiting access to a scarce resource.",
    topic: "Separate task count from resource capacity",
    explain: "A virtual thread is scheduled by the JVM. It suits tasks that spend time waiting for I/O. Extra threads cannot add CPU cores or database connections. A semaphore can limit the number of tasks that enter a particular section at once.",
    code: `import java.util.concurrent.*;

public class Lookups {
    static String lookup(String title, Semaphore slots)
            throws InterruptedException {
        slots.acquire();
        try {
            Thread.sleep(20); // Simulate waiting for a remote catalog.
            return title;
        } finally {
            slots.release();
        }
    }

    public static void main(String[] args) throws Exception {
        var slots = new Semaphore(1);
        try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
            var a = pool.submit(() -> lookup("Dune", slots));
            var b = pool.submit(() -> lookup("Solaris", slots));
            System.out.println(a.get() + " / " + b.get());
        }
    }
}`,
    output: "Both tasks can start, but only one holds the permit at a time. The print statement reads the futures in a fixed order and prints `Dune / Solaris` regardless of which lookup finishes first. The finally block releases the acquired permit even if sleep is interrupted.",
    practice: "Increase the permit count to two and log entry and exit from the protected section. Look for overlapping work. In a real service, use deadlines and a queue limit so waiting callers cannot accumulate forever.",
    reference: "[Oracle guide to virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)",
  }),
  lesson({
    slug: "http-request-response", title: "Design an HTTP reservation request",
    goal: "Specify what a client sends, what it receives and which requests may safely be repeated.",
    topic: "Choose a resource and a method",
    explain: "A GET for /books/7 reads availability. A POST to /books/7/reservations asks the server to create a reservation. A successful creation can return status 201 with a Location header pointing to the new resource. Invalid input can return 400, a missing book 404, and an inventory conflict 409. Document those choices so callers know what to do.",
    code: `import java.net.URI;
import java.net.http.HttpRequest;
import java.time.Duration;

public class ClientRequest {
    public static void main(String[] args) {
        var request = HttpRequest.newBuilder(
                URI.create("http://localhost:8080/books/7/reservations"))
            .timeout(Duration.ofSeconds(3))
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("{\\"copies\\":1}"))
            .build();
        System.out.println(request.method() + " " + request.uri().getPath());
    }
}`,
    output: "The output is `POST /books/7/reservations`. Building the request does not send it. The body describes one copy, the header identifies its format, and the path names the book. If a real request times out, the server may already have committed the write.",
    practice: "Sketch a retry policy. For a write, assign a unique request ID, persist the result with that ID in the same transaction, and reuse it on retry. Decide how to reject a repeated ID with a different payload.",
  }),
  lesson({
    slug: "jdbc-prepared-statements", title: "Reserve stock with JDBC",
    goal: "Use a parameterized SQL update and its affected-row count to enforce an inventory rule.",
    topic: "Let the database decide",
    explain: "Reading stock and updating it in separate statements leaves a window for another writer. Put the stock check in the update itself. JDBC binds values to numbered placeholders, starting at one. The SQL stays separate from request data.\n\nThis example uses H2 in memory. The table disappears when the connection closes. In a service, obtain connections from a DataSource and manage schema changes separately.",
    setup: "Use a JDK 21 project with the H2 JDBC driver on the runtime classpath. Save this as `ReserveSql.java` and run its main method.",
    code: `import java.sql.*;

public class ReserveSql {
    public static void main(String[] args) throws SQLException {
        try (var db = DriverManager.getConnection("jdbc:h2:mem:books");
             var schema = db.createStatement()) {
            schema.execute("create table book(id int primary key, stock int not null)");
            schema.execute("insert into book values (7, 1)");

            String sql = "update book set stock = stock - 1 " +
                         "where id = ? and stock > 0";
            try (var reserve = db.prepareStatement(sql)) {
                reserve.setInt(1, 7);
                System.out.println(reserve.executeUpdate());
                System.out.println(reserve.executeUpdate());
            }
        }
    }
}`,
    output: "The first update affects one row. The second affects zero because the stock condition is now false. A missing ID would also affect zero rows. A caller cannot infer which condition failed from that count alone.",
    practice: "Support a quantity greater than one. Validate that it is positive, bind it to the subtraction and the minimum-stock check, then test an exact match and an excessive request.",
    reference: "[JDBC prepared statements](https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html)",
  }),
  lesson({
    slug: "dependency-injection", title: "Design a service with constructor injection",
    goal: "Keep a reservation rule testable without starting a web server or database.",
    topic: "Pass dependencies to the service",
    explain: "The service needs one operation, a way to take a copy if available. An interface states that contract. The constructor makes the dependency explicit. A database adapter can implement the operation using the previous SQL update. A test can supply a small replacement with a known result.",
    code: `import java.util.Objects;

public class Booking {
    interface Stock {
        boolean takeOne(long id);
    }

    private final Stock stock;

    Booking(Stock stock) {
        this.stock = Objects.requireNonNull(stock);
    }

    boolean reserve(long id) {
        if (id <= 0) throw new IllegalArgumentException("Invalid book ID");
        return stock.takeOne(id);
    }

    public static void main(String[] args) {
        Booking service = new Booking(id -> id == 7);
        System.out.println(service.reserve(7));
        System.out.println(service.reserve(9));
    }
}`,
    output: "The result is true followed by false. The lambda is a test double, so repeated calls for ID 7 always succeed. It checks how the service delegates and cannot prove database correctness. Spring can supply a matching bean through the same constructor.",
    practice: "Pass a fake that throws AssertionError whenever called. Send a negative ID and check that the service rejects it before reaching the fake.",
    reference: "[Spring dependency injection](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html)",
  }),
  lesson({
    slug: "spring-boot-rest-api", title: "Build a Spring Boot REST endpoint",
    goal: "Run a local catalog service and compare success and missing-resource responses.",
    topic: "From route to JSON",
    explain: "Use [Spring Initializr](https://start.spring.io/) to generate a Java 21 Maven project with Spring Web. Use the package `example.books`. Keep the generated application class, which starts the application and scans its package for components. Put this controller beside it.\n\nA controller maps HTTP input to a Java method. The record defines the JSON fields, and ResponseEntity controls the status. This first endpoint uses a fixed book so you can test routing independently of storage.",
    setup: "Save as `src/main/java/example/books/BooksController.java`. Run the generated application in your IDE or start it with `./mvnw spring-boot:run` on Unix or `.\\mvnw.cmd spring-boot:run` in PowerShell.",
    code: `package example.books;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class BooksController {
    record Book(long id, String title) {}

    @GetMapping("/books/{id}")
    public ResponseEntity<Book> find(@PathVariable("id") long id) {
        if (id != 7) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(new Book(id, "Dune"));
    }
}`,
    output: "Open `http://localhost:8080/books/7` to see a 200 response with the fields id and title. Request /books/8 and inspect the 404 status. The controller returns a body only for the known book.\n\nA request for /books/abc fails numeric conversion before the method runs. This differs from a valid numeric ID that the catalog does not contain.",
    practice: "Add a second book. Replace the fixed branch with a small injected catalog and keep both response shapes unchanged. The following lessons add a separate write endpoint.",
    reference: springGuide,
  }),
  lesson({
    slug: "spring-transactions", title: "Keep related writes in one transaction",
    goal: "Decrement stock and insert a reservation together, or leave both tables unchanged.",
    topic: "Choose a transaction boundary",
    explain: "Continue the Spring Boot project. Add the JDBC starter and H2 Database to the project dependencies. Spring Boot can configure an embedded DataSource, a JdbcTemplate and transaction management for this setup. Put the schema below in `src/main/resources/schema.sql`. Use an in-memory database for these exercises only.\n\n" +
      codeBlock("sql", `create table book (
  id bigint primary key,
  stock int not null check (stock >= 0)
);
insert into book values (7, 1);
create table reservation (
  id varchar(36) primary key,
  book_id bigint not null references book(id)
);`),
    setup: "Create `ReservationService.java` next to BooksController. The controller in the next lesson calls this bean through Spring’s transaction proxy.",
    code: `package example.books;

import java.util.UUID;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReservationService {
    private final JdbcTemplate db;

    public ReservationService(JdbcTemplate db) {
        this.db = db;
    }

    @Transactional
    public String reserve(long bookId) {
        int rows = db.update("update book set stock = stock - 1 " +
            "where id = ? and stock > 0", bookId);
        if (rows == 0) throw new Unavailable();

        String id = UUID.randomUUID().toString();
        db.update("insert into reservation(id, book_id) values (?, ?)",
            id, bookId);
        return id;
    }

    static class Unavailable extends RuntimeException {}
}`,
    output: "On success, both writes commit. An unchecked database exception escaping the method rolls back both writes under the default Spring rules. Catching and ignoring that error could leave stock reduced without a reservation. A call on a manually constructed instance bypasses the Spring proxy.",
    practice: "In a disposable test database, deliberately fail the second write. After the call exits, verify the stock is still one and no reservation exists. Then restore the insert and test the successful path.",
    reference: jdbcGuide + "\n\n[Spring transaction rollback](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html)",
  }),
  lesson({
    slug: "spring-validation-errors", title: "Validate requests and return useful errors",
    goal: "Expose the transaction as an HTTP endpoint with predictable success and failure responses.",
    topic: "Check the input before changing state",
    explain: "The request body is a record with one field. This version accepts exactly one copy. The controller validates the request and delegates the state change. It translates an unavailable book into a conflict without returning database exception details.\n\nA missing row and an exhausted row both produce zero updates in this example. The API intentionally groups them under a single unavailable result. The GET endpoint from the earlier lesson is still a fixed demonstration.",
    setup: "Add `ReservationsController.java` to the same package. Restart the application with a fresh in-memory database.",
    code: `package example.books;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class ReservationsController {
    record Input(int copies) {}
    private final ReservationService service;

    public ReservationsController(ReservationService service) {
        this.service = service;
    }

    @PostMapping("/books/{id}/reservations")
    public ResponseEntity<Map<String, String>> create(
            @PathVariable("id") long id, @RequestBody Input input) {
        if (id < 1 || input.copies() != 1) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid request"));
        }
        return ResponseEntity.status(201).body(Map.of("id", service.reserve(id)));
    }

    @ExceptionHandler(ReservationService.Unavailable.class)
    public ResponseEntity<Map<String, String>> unavailable() {
        return ResponseEntity.status(409).body(Map.of("error", "Book unavailable"));
    }
}`,
    output: "Run the request below from a second terminal. In Windows PowerShell, use curl.exe with the appropriate shell quoting or use the PowerShell example.\n\n" +
      codeBlock("bash", `curl -i -H 'Content-Type: application/json' -d '{"copies":1}' http://localhost:8080/books/7/reservations`) + "\n\n" +
      codeBlock("powershell", `Invoke-RestMethod -Method Post -Uri http://localhost:8080/books/7/reservations -ContentType application/json -Body '{"copies":1}'`) +
      "\n\nThe first valid POST creates a reservation and returns 201 with its ID. The next returns 409 because the single copy is gone. Use a fresh database to repeat the exercise.",
    practice: "Send zero copies and check for 400. Confirm that a subsequent valid request can still take the last copy. Explain why blindly retrying a POST after losing the response is risky.",
    reference: springGuide,
  }),
  lesson({
    slug: "spring-boot-integration-tests", title: "Test a complete reservation with JUnit",
    goal: "Exercise the API contract and check that invalid and repeated requests leave the database consistent.",
    topic: "Test the observable result",
    explain: "Use the generated Spring Boot test starter. The test starts the application context and builds a MockMvc client against it. It goes through Spring MVC without opening a network port. It uses the embedded H2 schema from the transaction lesson. Always point tests at a disposable database.\n\nStart each test with one copy. An invalid request should leave that copy untouched. A valid request consumes it, and a further attempt must fail.",
    setup: "Save as `src/test/java/example/books/ReservationsTest.java`. Run `./mvnw test` or `.\\mvnw.cmd test` from the project root.",
    code: `package example.books;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:reservation_test;DB_CLOSE_DELAY=-1")
class ReservationsTest {
    @Test
    void onlyOneCopy(@Autowired WebApplicationContext context,
                     @Autowired JdbcTemplate db) throws Exception {
        var mvc = MockMvcBuilders.webAppContextSetup(context).build();
        db.update("delete from reservation");
        db.update("update book set stock = 1 where id = 7");
        String path = "/books/7/reservations";
        mvc.perform(post(path).contentType("application/json")
            .content("{\\"copies\\":0}")).andExpect(status().isBadRequest());
        mvc.perform(post(path).contentType("application/json")
            .content("{\\"copies\\":1}")).andExpect(status().isCreated());
        mvc.perform(post(path).contentType("application/json")
            .content("{\\"copies\\":1}")).andExpect(status().isConflict());
        assertEquals(1, db.queryForObject(
            "select count(*) from reservation", Integer.class));
        assertEquals(0, db.queryForObject(
            "select stock from book where id = 7", Integer.class));
    }
}`,
    output: "The expected statuses are 400, 201 and 409 in order. The final two assertions check one stored reservation and zero stock. A controller that returns 201 without saving anything fails this test.",
    practice: "Add a case for an unknown book. Then consider two clients calling the endpoint simultaneously. Sequential requests do not establish concurrency safety. Run an additional integration test with two transactions against the same database engine you use in production and verify that only one can claim the last copy.",
    reference: testGuide,
  }),
];
