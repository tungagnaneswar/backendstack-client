import { levels } from "./catalog";
import type { Track } from "./tracks";

export const companies = {
  Spotify: "https://engineering.atspotify.com/2023/4/humans-machines-a-look-behind-spotifys-algotorial-playlists",
  Shopify: "https://shopify.engineering/pagination-relative-cursors",
  LinkedIn: "https://engineering.linkedin.com/apache-kafka/how-we_re-improving-and-advancing-kafka-linkedin",
  Netflix: "https://netflixtechblog.com/engineering-ai-discover-e244944cdc38",
};

export { levels, matches, problemPath } from "./catalog";
type Example = {
  input: string;
  output: string;
  explanation: string;
};

export type Problem = {
  track: Track;
  id: string;
  title: string;
  difficulty: typeof levels[number];
  company: keyof typeof companies;
  topics: string[];
  resource: string;
  task: string;
  description: string;
  examples: [Example, Example];
  constraints: string[];
  hints: [string, string];
  solution: string;
};

const java = (slug: string) => "/courses/java/" + slug;
const sql = (slug: string) => "/courses/databases/" + slug;
const orm = "https://docs.jboss.org/hibernate/orm/6.6/introduction/pdf/Hibernate_Introduction.pdf";

export const problems: Problem[] = [
  {
    track: "java",
    id: "track-order",
    title: "Remove repeats from a playlist",
    difficulty: "Easy",
    company: "Spotify",
    topics: ["Collections", "Sets"],
    resource: java("collections-and-generics"),
    task: "Write a Java method that keeps the first occurrence of each non-null track ID in playback order. Leave the input list unchanged.",
    description: "Build a new playlist from left to right. When a track appears again, keep its original position and skip the later copy. A missing ID contributes nothing to the result.",
    examples: [
      {
        input: "ids = [7, 2, 7, 9, 2]",
        output: "[7, 2, 9]",
        explanation: "The second 7 and the last 2 have already played. The first 7 still comes before 2.",
      },
      {
        input: "ids = [null, 4, null, 4]",
        output: "[4]",
        explanation: "Both missing entries are skipped. Only the first 4 remains.",
      },
    ],
    constraints: [
      "The input list can be empty and may contain null elements.",
      "Keep the original list unchanged, even if it is mutable.",
      "Return an empty list when no valid IDs remain.",
    ],
    hints: [
      "Which two operations do you need for each ID to decide whether to keep it?",
      "A LinkedHashSet keeps unique values in insertion order. Skip nulls before adding IDs, then build the output list.",
    ],
    solution: "Skip null IDs, add each remaining ID to a LinkedHashSet, then return a new ArrayList of the set. The set ignores repeated additions and preserves first appearances. Expected O(n) time and O(n) extra space.",
  },
  {
    track: "java",
    id: "event-count",
    title: "Count events by type",
    difficulty: "Easy",
    company: "LinkedIn",
    topics: ["Maps", "Strings"],
    resource: java("string-in-java"),
    task: "Count event names ignoring case and surrounding whitespace. Skip null and blank names. Keys must be lowercase.",
    description: "The same action can arrive with different capitalization or padding. Return a map from the cleaned event name to its total number of occurrences. Preserve spaces inside a name.",
    examples: [
      {
        input: "names = [\" View \", null, \"view\", \"\", \"Post\"]",
        output: "{view=2, post=1}",
        explanation: "The first and third entries both become view. Only Post contributes to the other count.",
      },
      {
        input: "names = [\"  \"]",
        output: "{}",
        explanation: "Removing the spaces leaves no event name, so there is no key to count.",
      },
    ],
    constraints: [
      "The list can be empty. Individual names may be null.",
      "Use lowercase keys with locale-independent casing.",
      "The order of map entries does not matter.",
    ],
    hints: [
      "Clean a name before deciding which counter to increment. Which inputs should you skip entirely?",
      "After checking for null and blank strings, use strip() and toLowerCase(Locale.ROOT). Map.merge can add one to a previous count.",
    ],
    solution: "Create a HashMap<String, Integer>. For each non-null, non-blank name, call counts.merge(name.strip().toLowerCase(Locale.ROOT), 1, Integer::sum). Return the map.",
  },
  {
    track: "java",
    id: "last-watch",
    title: "Keep the latest viewing event",
    difficulty: "Medium",
    company: "Netflix",
    topics: ["Streams", "Maps"],
    resource: java("lambdas-and-streams"),
    task: "Given unordered Watch records with long userId and epochSecond, return each user's latest timestamp. Duplicate events must be harmless.",
    description: "Each pair contains a user ID and a timestamp in seconds. Events can arrive late or more than once. Build a map with one entry per user, using the greatest timestamp you have seen for that user.",
    examples: [
      {
        input: "events = [(2, 10), (1, 20), (2, 4)]",
        output: "{1=20, 2=10}",
        explanation: "User 2’s last arrival has timestamp 4. Their most recent viewing time is still 10.",
      },
      {
        input: "events = [(1, 20), (1, 20)]",
        output: "{1=20}",
        explanation: "Receiving the same event twice leaves the latest time unchanged.",
      },
    ],
    constraints: [
      "Both record fields are Java long values.",
      "Timestamps can be negative or larger than Integer.MAX_VALUE.",
      "An empty history produces an empty map.",
    ],
    hints: [
      "Process each user independently. Which value should survive if the same ID appears again?",
      "Use a maximum as the merge function for repeated keys. Let the first event initialize the value, even when its timestamp is negative.",
    ],
    solution: "Use events.stream().collect(Collectors.toMap(Watch::userId, Watch::epochSecond, Long::max)). Taking the maximum makes the result independent of arrival order.",
  },
  {
    track: "java",
    id: "sku-key",
    title: "Design a product cache key",
    difficulty: "Medium",
    company: "Shopify",
    topics: ["Records", "Equality"],
    resource: java("records-and-equality"),
    task: "Build an immutable Java key from a shop ID and a non-null list of option IDs. Order matters. Later changes to the caller's list must never break cache lookups. Elements are non-null Long values.",
    description: "A cache uses both the shop and the sequence of options to identify a product. Two keys built from equal values must work interchangeably in a hash-based collection, even after the caller edits the original list.",
    examples: [
      {
        input: "Store Key(4, [5, 9]), clear the source list, then look up Key(4, [5, 9]).",
        output: "true",
        explanation: "The stored key must retain the option values it had when it was created.",
      },
      {
        input: "Compare Key(1, [1, 2]) with Key(1, [2, 1]).",
        output: "false",
        explanation: "Reordering the options identifies a different configuration.",
      },
    ],
    constraints: [
      "Option lists can be empty or contain duplicate IDs. The list and its elements are non-null.",
      "Both the shop ID and the ordered options participate in equality.",
      "The accessor must not expose mutable internal state.",
    ],
    hints: [
      "A record keeps the list reference fixed. What happens if another object edits that list?",
      "Make an immutable snapshot with List.copyOf in the compact constructor. Generated record equality can then compare stable values.",
    ],
    solution: "Use record Key(long shop, List<Long> options) { Key { options = List.copyOf(options); } }. The compact constructor snapshots the elements. Generated equality and hashCode use the list contents.",
  },
  {
    track: "java",
    id: "stock-race",
    title: "Reserve the last unit safely",
    difficulty: "Hard",
    company: "Shopify",
    topics: ["Concurrency", "Atomics"],
    resource: java("atomic-inventory"),
    task: "Implement boolean take(AtomicInteger stock) inside a single JVM. Each successful call consumes exactly one unit. Multiple threads can attempt a purchase simultaneously. Start at nonnegative stock.",
    description: "All callers share one inventory counter. A call returns true only if it removes a unit. When two buyers compete for one remaining unit, exactly one may succeed. The other must leave stock at zero.",
    examples: [
      {
        input: "stock = 0, one call to take(stock)",
        output: "false, stock stays 0",
        explanation: "An unsuccessful attempt cannot reduce inventory.",
      },
      {
        input: "stock = 1, one call to take(stock)",
        output: "true, stock becomes 0",
        explanation: "The caller claims the only unit. A later attempt must fail.",
      },
    ],
    constraints: [
      "The initial counter is a nonnegative AtomicInteger shared within one JVM.",
      "A successful call subtracts exactly one. Stock can never become negative.",
      "Browser tests check outcomes. Use a multithreaded JVM test to exercise real contention.",
    ],
    hints: [
      "Two threads can read the same positive value before either changes it. How can one detect the other’s update?",
      "Read the counter and reject zero. Try compareAndSet with the observed value and its decrement. If that fails, read again.",
    ],
    solution: "Loop forever. Read int n = stock.get(). If n <= 0 return false. If stock.compareAndSet(n, n - 1) succeeds, return true. Otherwise repeat. Across servers use a conditional update in shared storage.",
  },

  {
    track: "hibernate",
    id: "playlist-owner",
    title: "Map a playlist and its tracks",
    difficulty: "Easy",
    company: "Spotify",
    topics: ["JPA", "Relationships"],
    resource: sql("design-normalization"),
    task: "A playlist contains ordered entries. Each entry belongs to one playlist and stores a track ID and position. Map the bidirectional relationship without a join table.",
    description: "Model a playlist as a collection of entry rows. Each row records one occurrence of a track, so the same track can occupy multiple positions. Loading the playlist should return entries in playback order.",
    examples: [
      {
        input: "Playlist 8 adds track 4 at positions 1 and 2.",
        output: "Two entry rows for playlist 8, each with a different entry ID.",
        explanation: "The track ID repeats, but the two positions represent separate occurrences.",
      },
      {
        input: "Playlist 3 saves track 9 at position 2, then track 5 at position 1.",
        output: "Reloaded track order = [5, 9]",
        explanation: "Playback order comes from the position field, regardless of insertion order.",
      },
    ],
    constraints: [
      "Each entry belongs to exactly one playlist through a foreign key.",
      "Each position is unique within its playlist. Different playlists may reuse a position.",
      "Use a bidirectional association without an intermediate join table.",
    ],
    hints: [
      "Which table has enough information to identify the playlist for a single occurrence?",
      "Let Entry own the many-to-one link. On Playlist, use mappedBy for the reverse association and order entries by position.",
    ],
    solution: "Give Entry its own @Id. Map Entry.playlist with @ManyToOne and @JoinColumn(name=\"playlist_id\", nullable=false). Map Playlist.entries with @OneToMany(mappedBy=\"playlist\") and @OrderBy(\"position ASC\"). Set both sides and persist both entities. Make (playlist_id, position) unique.",
  },
  {
    track: "hibernate",
    id: "rename",
    title: "Persist a catalog rename",
    difficulty: "Easy",
    company: "Shopify",
    topics: ["JPA", "Dirty checking"],
    resource: orm,
    task: "Rename a managed Product in one transaction without issuing a manual UPDATE. Return false when the ID is missing. Explain when the change reaches the database.",
    description: "Implement rename(id, name) for a product that may or may not exist. A successful change must survive the end of the current session. Verify it by loading the product again after commit.",
    examples: [
      {
        input: "Product 6 is \"Blue mug\". Call rename(6, \"Ocean mug\").",
        output: "true. A new session reads \"Ocean mug\".",
        explanation: "The managed product changed during the transaction and Hibernate wrote the new name when it flushed.",
      },
      {
        input: "Product 99 is missing. Call rename(99, \"Tea cup\").",
        output: "false. No product is inserted or updated.",
        explanation: "A rename only changes an existing product.",
      },
    ],
    constraints: [
      "Run the lookup and change in the same writable transaction.",
      "Assume the new name is valid.",
      "Do not issue a manual UPDATE or insert a missing product.",
    ],
    hints: [
      "Check whether the lookup returned a managed entity before calling its setter.",
      "Call EntityManager.find inside the transaction. Hibernate can detect the changed field when it flushes the persistence context.",
    ],
    solution: "Call Product p = em.find(Product.class, id). Return false for null. Otherwise call p.setName(name) and return true. Hibernate detects the managed change on flush, normally by commit. Test after commit in a fresh persistence context.",
  },
  {
    track: "hibernate",
    id: "feed-queries",
    title: "Remove the author lookup loop",
    difficulty: "Medium",
    company: "LinkedIn",
    topics: ["JPQL", "N+1"],
    resource: sql("orm-query-count"),
    task: "A feed loads 40 posts. Reading a lazy, optional author for each post can issue 40 additional queries. Return every post and its author, including anonymous posts, in one select.",
    description: "Write a JPQL query that loads posts with their optional authors. A serializer will read each author after the query. Explain how to verify that reading those associations causes no additional selects.",
    examples: [
      {
        input: "Post 1 has author Ada. Post 2 has no author.",
        output: "[(1, Ada), (2, null)] in one SELECT",
        explanation: "The post without an author is still part of the feed.",
      },
      {
        input: "40 posts each have a different author. The persistence context starts empty.",
        output: "40 posts with initialized authors in one SELECT",
        explanation: "The statement count stays at one even when none of the authors can be reused from memory.",
      },
    ],
    constraints: [
      "The author association is lazy, optional and to-one.",
      "Return each post once, ordered by ascending post ID.",
      "Verify the statement count with a fresh persistence context.",
    ],
    hints: [
      "An inner join would remove an anonymous post. Which join keeps the post when its author is missing?",
      "Use a left fetch join on the author association. Measure SQL before and after iterating through the returned authors.",
    ],
    solution: "Use select p from Post p left join fetch p.author order by p.id. Fetching this to-one association initializes authors in the same query. Check the SQL count in a fresh session with caching disabled for the test.",
  },
  {
    track: "hibernate",
    id: "version",
    title: "Detect conflicting profile edits",
    difficulty: "Medium",
    company: "Netflix",
    topics: ["Transactions", "Optimistic locking"],
    resource: orm,
    task: "Two sessions load the same profile before either saves. Both change its display name. Keep the first committed update and tell the second client to reload.",
    description: "Add optimistic locking to a Profile entity. A write must apply only when the stored profile still has the version that the editor originally read. Map a stale write to a response that tells the client to refresh.",
    examples: [
      {
        input: "A and B read version 7. A saves \"Maya\". B then saves \"Mia\" using version 7.",
        output: "A succeeds. B receives HTTP 409. Version 8 still contains \"Maya\".",
        explanation: "The first commit advanced the version, so the second edit was based on stale data.",
      },
      {
        input: "B reloads version 8 and submits \"Mia\" with no intervening update.",
        output: "The edit succeeds. Version 9 contains \"Mia\".",
        explanation: "The reloaded version matches the stored version at write time.",
      },
    ],
    constraints: [
      "The two editors use independent persistence contexts and transactions.",
      "Use a numeric version managed by Hibernate.",
      "A failed write must roll back without overwriting the committed name.",
    ],
    hints: [
      "The profile ID identifies the row. What else must match for the update to be safe?",
      "Use @Version and handle an optimistic locking failure outside the transaction, including failures raised at commit.",
    ],
    solution: "Map @Version long version. Hibernate checks the version on update and increments it. The stale update affects zero rows and fails on flush or commit. Roll back the failed transaction and map the optimistic locking failure to HTTP 409 outside that transaction.",
  },
  {
    track: "hibernate",
    id: "order-page",
    title: "Page orders with all line items",
    difficulty: "Hard",
    company: "Shopify",
    topics: ["Pagination", "JPQL"],
    resource: sql("pagination"),
    task: "Return the ten newest orders and all their lines. Avoid one query per order and avoid applying a row limit to a collection fetch join. Assume a stable database snapshot.",
    description: "Build a page of purchases ordered by creation time, newest first. Include each purchase’s entire collection of line items, even when one order alone contains more rows than the page size.",
    examples: [
      {
        input: "12 orders exist. The newest has 14 lines. The next nine each have one.",
        output: "10 orders containing 23 lines in total",
        explanation: "The page size counts orders. All 14 lines of the first order and the nine other lines must be present.",
      },
      {
        input: "Orders 4 and 9 share the newest timestamp. Order 9 has no lines. No other orders exist.",
        output: "Order IDs = [9, 4]. Order 9 has an empty collection.",
        explanation: "The larger ID resolves the tie. An order remains visible even with zero lines.",
      },
    ],
    constraints: [
      "Return at most 10 distinct orders, sorted by createdAt DESC and then id DESC.",
      "Use a stable database snapshot and at most two SELECT statements.",
      "Do not limit rows of a collection fetch join.",
    ],
    hints: [
      "Which result should the limit apply to before Hibernate expands each order into its line items?",
      "Page the order IDs first. Fetch orders with a left fetch join for those IDs, then rebuild the page in the first query’s order.",
    ],
    solution: "Select IDs ordered by createdAt DESC, id DESC with setMaxResults(10). For nonempty IDs run select distinct o from Purchase o left join fetch o.lines where o.id in :ids. Map results by ID and rebuild the first query's order. An IN clause alone gives no ordering guarantee.",
  },

  {
    track: "spring-boot",
    id: "track-response",
    title: "Return a track by ID",
    difficulty: "Easy",
    company: "Spotify",
    topics: ["REST", "HTTP"],
    resource: java("spring-boot-rest-api"),
    task: "Design GET /tracks/{id} for positive IDs. The repository returns Optional<Track>. Return only id and title. Distinguish an unknown track from a server error.",
    description: "Implement a Spring MVC endpoint that reads the track ID from the URL and asks a repository for the matching record. Map a found record to a response object that exposes only the fields a listener needs.",
    examples: [
      {
        input: "GET /tracks/4\nStored track = {id: 4, title: \"Rain\", ownerId: 17}",
        output: "HTTP 200\n{\"id\":4,\"title\":\"Rain\"}",
        explanation: "The response includes the public ID and title. The internal owner ID stays private.",
      },
      {
        input: "GET /tracks/99\nRepository returns Optional.empty()",
        output: "HTTP 404",
        explanation: "The repository completed the lookup successfully and found no track.",
      },
    ],
    constraints: [
      "Assume a positive ID that fits in a Java long.",
      "The repository returns Optional<Track>.",
      "An unexpected repository failure must follow the server error path.",
    ],
    hints: [
      "Separate a successful empty lookup from an exception during the lookup.",
      "Map the Optional to a DTO containing id and title. ResponseEntity.of can choose the status from that Optional.",
    ],
    solution: "In a @RestController method annotated @GetMapping(\"/tracks/{id}\"), bind @PathVariable long id and return ResponseEntity.of(repo.findById(id).map(t -> new TrackDto(t.id(), t.title()))). Let database failures follow the error handler.",
  },
  {
    track: "spring-boot",
    id: "quantity",
    title: "Validate order quantities",
    difficulty: "Easy",
    company: "Shopify",
    topics: ["Validation", "REST"],
    resource: java("spring-validation-errors"),
    task: "Reject missing, zero, negative or greater than 50 quantities on POST /orders before the service runs. Assume the validation starter is installed.",
    description: "Validate the incoming order body at the controller boundary. Only a request with a valid quantity may call the order service. Write a test that checks both the HTTP result and whether the service was invoked.",
    examples: [
      {
        input: "POST /orders\n{\"quantity\":50}",
        output: "Validation passes. The service receives 50 once.",
        explanation: "The maximum allowed quantity is inclusive.",
      },
      {
        input: "POST /orders\n{}",
        output: "HTTP 400. The service receives no call.",
        explanation: "The field is missing. Checking numeric bounds alone may let a null value through.",
      },
    ],
    constraints: [
      "Quantity is required and must be an integer from 1 through 50.",
      "Reject null, zero, negative values and values above 50.",
      "Assume Spring’s validation starter is available.",
    ],
    hints: [
      "Missing values and out-of-range numbers are different validation failures. Cover both.",
      "Combine @NotNull, @Min and @Max on the Integer field. Activate validation with @Valid on the request body.",
    ],
    solution: "Use record OrderRequest(@NotNull @Min(1) @Max(50) Integer quantity) {}. Bind @Valid @RequestBody OrderRequest input. Check invalid payloads with MockMvc and verify the order service received no call.",
  },
  {
    track: "spring-boot",
    id: "rollback",
    title: "Rollback a failed playlist import",
    difficulty: "Medium",
    company: "Spotify",
    topics: ["Transactions", "Exceptions"],
    resource: java("spring-transactions"),
    task: "The service saves a playlist header and then imports its entries. Parsing may throw a checked IOException. Keep both writes atomic in the same database.",
    description: "Treat the playlist header and all imported entries as a single unit of work. If parsing fails after some entries have been saved, a second transaction must see the same database state as before the import.",
    examples: [
      {
        input: "A new header is saved. Entries 1 and 2 succeed. Entry 3 throws IOException.",
        output: "0 new headers and 0 new entries. The exception reaches the caller.",
        explanation: "The checked exception must undo the earlier writes.",
      },
      {
        input: "A new header and three valid entries are imported successfully.",
        output: "1 new header and 3 new entries after commit",
        explanation: "All writes finish successfully, so the transaction commits them together.",
      },
    ],
    constraints: [
      "Both repositories use the same database and transaction manager.",
      "IOException is a checked exception and must trigger rollback.",
      "Preserve any records that existed before the import.",
    ],
    hints: [
      "Find the service method that encloses both writes. What happens to a checked exception under the default rollback rules?",
      "Configure rollbackFor = IOException.class on that transactional method. Call it through the Spring proxy and let the exception propagate.",
    ],
    solution: "Annotate the public service method with @Transactional(rollbackFor = IOException.class). Invoke it through the Spring bean proxy. Use the same transaction manager for both repositories and propagate the exception. Verify both tables from a separate transaction.",
  },
  {
    track: "spring-boot",
    id: "history-tests",
    title: "Test watch history boundaries",
    difficulty: "Medium",
    company: "Netflix",
    topics: ["Testing", "REST"],
    resource: java("spring-boot-integration-tests"),
    task: "Specify MockMvc tests for GET /history?limit=N. The allowed range is 1 to 50. Return a JSON array newest first. Invalid limits must never reach the service.",
    description: "Write controller tests for the watch history endpoint. Arrange a known history, request a limit, and verify the status, JSON array and interaction with the service. Include a separate check for an empty history.",
    examples: [
      {
        input: "GET /history?limit=1\nEvent 4 occurred at 09:00. Event 7 occurred at 11:00 on the same day.",
        output: "HTTP 200\n[{\"id\":7}]",
        explanation: "The newer event is first and a limit of one excludes the older event.",
      },
      {
        input: "GET /history?limit=51",
        output: "HTTP 400. No history service calls.",
        explanation: "The requested limit exceeds the maximum by one.",
      },
    ],
    constraints: [
      "Valid integer limits range from 1 to 50 inclusive. Cover 0, 1, 50 and 51.",
      "A valid request with no events returns HTTP 200 and [].",
      "Results must be ordered newest first and contain at most the requested count.",
    ],
    hints: [
      "Pair the smallest and largest legal values with the first invalid value on either side.",
      "Use parameterized MockMvc tests and verifyNoInteractions for rejected requests. Check repository ordering separately from the mocked controller.",
    ],
    solution: "Parameterize 0 and 51 and assert isBadRequest() plus verifyNoInteractions on the mock. For 1 and 50 verify the exact limit passed to the service, status and array length. Check the first event ID. Use a repository integration test to prove the underlying sort. Empty history returns 200 with [].",
  },
  {
    track: "spring-boot",
    id: "retry-events",
    title: "Accept a retried event only once",
    difficulty: "Hard",
    company: "LinkedIn",
    topics: ["Transactions", "Idempotency"],
    resource: sql("transactions-and-acid"),
    task: "Clients retry POST /events with a request ID after timeouts. Concurrent identical retries must create one event and return its ID. A reused key with different content must fail.",
    description: "An event may already have been committed when the client loses its response. Design a retry-safe endpoint that distinguishes an identical retry from an attempt to reuse the same request ID for a different event.",
    examples: [
      {
        input: "Client 7 sends key A with payload \"play\" twice at the same time.",
        output: "One event row. Both responses contain the same event ID.",
        explanation: "The two requests identify one logical action even when they overlap.",
      },
      {
        input: "Client 7 stored key A with payload \"play\". It now sends key A with payload \"pause\".",
        output: "HTTP 409. The original event stays unchanged.",
        explanation: "Reusing a key with a different payload is a conflict, so returning the old success would be misleading.",
      },
    ],
    constraints: [
      "A request ID is unique per client. Different clients may use the same ID.",
      "Identical retries must return the original event ID throughout the retry period.",
      "Assume PostgreSQL Read Committed isolation and concurrent requests.",
    ],
    hints: [
      "Two requests may both see an empty lookup. Which layer can enforce uniqueness even if both attempt to insert?",
      "Use a unique constraint on client ID and request ID. If an insert loses the race, read the stored event in a new statement and compare the payloads.",
    ],
    solution: "Use a unique (client_id, request_id) constraint and store the canonical payload. In a Read Committed transaction use INSERT ... ON CONFLICT DO NOTHING RETURNING id. If no row returns, read the existing row in a new statement and compare payloads before returning the ID or 409. Keep records for the retry period. Test with two connections.",
  },

  {
    track: "dsa",
    id: "first-repeat",
    title: "Find the first replayed track",
    difficulty: "Easy",
    company: "Spotify",
    topics: ["Arrays", "Sets"],
    resource: java("collections-and-generics"),
    task: "Return the first track ID encountered a second time while scanning left to right. IDs are positive. Return -1 if no replay exists.",
    description: "Scan the play history in chronological order. Return the ID whose second appearance occurs earliest. An ID that started the playlist can lose to another ID that repeats sooner.",
    examples: [
      {
        input: "ids = [4, 8, 8, 4]",
        output: "8",
        explanation: "The third play repeats 8. The second 4 appears one step later.",
      },
      {
        input: "ids = [1, 2]",
        output: "-1",
        explanation: "Each track appears only once.",
      },
    ],
    constraints: [
      "Track IDs are positive integers.",
      "The array may be empty or contain just one play.",
      "Preserve playback order during the search.",
    ],
    hints: [
      "At each position you only need to know whether this ID appeared earlier.",
      "HashSet.add returns false when the value is already present. The first such value is the answer.",
    ],
    solution: "Keep a HashSet of seen IDs. For each ID, return it if seen.add(id) is false. Return -1 after the loop. Expected O(n) time and O(n) space.",
  },
  {
    track: "dsa",
    id: "merge-history",
    title: "Merge two watch histories",
    difficulty: "Easy",
    company: "Netflix",
    topics: ["Arrays", "Two pointers"],
    resource: java("arrays-loops-methods"),
    task: "Merge two ascending arrays of timestamps into one ascending array. Keep duplicate timestamps. Either input can be empty.",
    description: "Two devices recorded playback times in ascending order. Produce a single timeline containing every event. If both devices recorded a play at the same time, include both events.",
    examples: [
      {
        input: "left = [2, 7, 9], right = [1, 7]",
        output: "[1, 2, 7, 7, 9]",
        explanation: "The 1 comes first, and each input contributes a separate 7.",
      },
      {
        input: "left = [], right = [2, 3]",
        output: "[2, 3]",
        explanation: "With no events on the left, the right timeline is already complete.",
      },
    ],
    constraints: [
      "Each array is sorted in nondecreasing order and may be empty.",
      "Values are signed Java integers, including negative timestamps.",
      "Return exactly left.length + right.length elements in linear time.",
    ],
    hints: [
      "The smallest unused event must be at the front of one of the remaining timelines.",
      "Keep a separate index for each input. Advance only the side you copied from, and copy the remaining suffix when one side ends.",
    ],
    solution: "Start both indices at zero. Append the smaller current value, advancing only that index. On equality take the left value first. Append any remaining suffix. O(n + m) time with constant auxiliary space excluding output.",
  },
  {
    track: "dsa",
    id: "spend-window",
    title: "Find the longest affordable order",
    difficulty: "Medium",
    company: "Shopify",
    topics: ["Sliding window", "Arrays"],
    resource: java("arrays-loops-methods"),
    task: "Return the longest contiguous group of nonnegative item prices whose total is at most a nonnegative budget. Return zero if nothing fits.",
    description: "Choose a consecutive stretch of items without changing their order. Return its length. You may spend exactly the budget and include free items. Skipping an expensive item in the middle would break the stretch.",
    examples: [
      {
        input: "prices = [3, 1, 2, 2, 5], budget = 5",
        output: "3",
        explanation: "The consecutive items [1, 2, 2] cost exactly 5. Both possible four-item stretches cost more.",
      },
      {
        input: "prices = [0, 0], budget = 0",
        output: "2",
        explanation: "Both items are free, so the entire stretch fits.",
      },
    ],
    constraints: [
      "Every price is a nonnegative int. The budget is a nonnegative long.",
      "The running total may exceed Integer.MAX_VALUE.",
      "An empty array or no affordable item gives length 0.",
    ],
    hints: [
      "With nonnegative prices, removing an item from the left can only decrease the total or leave it unchanged.",
      "Use a long running sum. Advance the right edge, shrink the left edge while over budget, then update the best length.",
    ],
    solution: "Advance right, adding each price to a long sum. While over budget subtract prices[left++] from the sum. Record max(best, right - left + 1) after shrinking. Each index moves only forward, giving O(n) time and O(1) space.",
  },
  {
    track: "dsa",
    id: "network-distance",
    title: "Count connection hops",
    difficulty: "Medium",
    company: "LinkedIn",
    topics: ["Graphs", "BFS"],
    resource: java("collections-and-generics"),
    task: "Given an undirected unweighted graph, return the fewest edges from member A to B. Return -1 if disconnected. Handle cycles and identical endpoints.",
    description: "An edge connects two members in both directions. Each connection counts as one hop. Return the length of a shortest path between the requested names, even if several different paths are possible.",
    examples: [
      {
        input: "edges = [(A,B), (B,C), (A,D), (D,C)]\nfrom = A, to = C",
        output: "2",
        explanation: "Both A → B → C and A → D → C take two hops. No direct connection exists.",
      },
      {
        input: "edges = [(A,B)]\nfrom = B, to = C",
        output: "-1",
        explanation: "Starting from B, you can reach A but cannot reach C.",
      },
    ],
    constraints: [
      "Each edge contains two member names and has cost one.",
      "The graph can be empty, disconnected or cyclic.",
      "Identical endpoints have distance 0, even without an edge.",
    ],
    hints: [
      "Explore everyone one hop away before moving to members two hops away.",
      "Build adjacency lists in both directions. Use a queue for breadth-first search and record each member’s distance when first enqueued.",
    ],
    solution: "Build adjacency lists in both directions. Queue A with distance zero. Mark each vertex when enqueuing and assign its parent's distance plus one. Return B's distance when dequeued or -1 if the queue empties. O(V + E) time and space including the graph.",
  },
  {
    track: "dsa",
    id: "stream-peak",
    title: "Measure peak concurrent streams",
    difficulty: "Hard",
    company: "Netflix",
    topics: ["Sorting", "Sweep line"],
    resource: java("arrays-loops-methods"),
    task: "Given valid stream sessions [start, end) with start < end, return peak simultaneous streams and the earliest time that peak occurred. Return (0, null) for empty input.",
    description: "Each interval is a stream that starts at the first timestamp and stops just before the second. Return a Peak containing the highest number of simultaneous streams and the earliest timestamp when that number was reached.",
    examples: [
      {
        input: "sessions = [(1, 4), (2, 5), (4, 6)]",
        output: "Peak(2, 2)",
        explanation: "Two streams overlap at time 2. At time 4 one stops as another starts, so the count stays at two.",
      },
      {
        input: "sessions = []",
        output: "Peak(0, null)",
        explanation: "There are no streams and no first time at which a stream was active.",
      },
    ],
    constraints: [
      "Each pair contains integer times with start < end.",
      "Starts are inclusive and ends are exclusive. Sessions may arrive in any order.",
      "If several times share the maximum, return the earliest one.",
    ],
    hints: [
      "Only start and end times can change the number of active streams.",
      "Add +1 for a start and −1 for an end in an ordered map. Apply each timestamp’s combined change before comparing with the previous peak.",
    ],
    solution: "Use a TreeMap to add +1 at each start and -1 at each end. Iterate timestamps in ascending order and accumulate each net change. Replace the peak and time only on a strict increase. Sorting costs O(n log n) time and the map uses O(n) space.",
  },

  {
    track: "sql",
    id: "in-stock",
    title: "List available products",
    difficulty: "Easy",
    company: "Shopify",
    topics: ["Filtering", "Sorting"],
    resource: sql("filter-sort-null"),
    task: "For products(id, stock), return IDs with positive stock. Sort by highest stock first and smaller ID first for ties. Null counts are unknown.",
    description: "Build a list of products that a customer can order immediately. Return one column containing the product IDs. Customers should see the best-stocked products first, with predictable ordering when counts tie.",
    examples: [
      {
        input: "products(id, stock)\n(1, 0), (2, 4), (3, 4), (4, NULL)",
        output: "2\n3",
        explanation: "Products 2 and 3 both have four units. The smaller ID comes first. Zero and unknown stock are excluded.",
      },
      {
        input: "products(id, stock)\n(1, 1), (2, 0), (3, 7), (4, -1)",
        output: "3\n1",
        explanation: "Product 3 has seven units and product 1 has one. Neither zero nor a negative count qualifies.",
      },
    ],
    constraints: [
      "Product IDs are unique. Stock may be zero, negative or NULL.",
      "Include only rows where stock is strictly positive.",
      "Sort by stock descending, then ID ascending. Return no rows when nothing qualifies.",
    ],
    hints: [
      "First decide which rows describe a product you can sell. A comparison with NULL will not be true.",
      "Filter on stock > 0. Include both stock and id in ORDER BY even though only id appears in the result.",
    ],
    solution: "SELECT id FROM products\nWHERE stock > 0\nORDER BY stock DESC, id ASC;",
  },
  {
    track: "sql",
    id: "popular-songs",
    title: "Count unique listeners",
    difficulty: "Easy",
    company: "Spotify",
    topics: ["Aggregation", "Grouping"],
    resource: sql("grouping-and-having"),
    task: "Using plays(track_id, user_id), return each track with at least two distinct listeners and its listener count. Order by track ID.",
    description: "Measure how many different people listened to each track. Replaying a song changes its play count but contributes no additional listener. Return a row containing the track ID and listener count for every qualifying track.",
    examples: [
      {
        input: "plays(track_id, user_id)\n(5, 1), (5, 1), (5, 2), (6, 1)",
        output: "5 | 2",
        explanation: "Track 5 has three plays from two people. Track 6 has a single listener and is omitted.",
      },
      {
        input: "plays(track_id, user_id)\n(9, 2), (9, 4), (9, 6), (1, 1), (1, 2), (4, 3), (4, 3)",
        output: "1 | 2\n9 | 3",
        explanation: "Track 4 has two plays from the same user. Tracks 1 and 9 qualify and appear in ID order.",
      },
    ],
    constraints: [
      "A track and user pair may occur more than once.",
      "Count each user once per track. Include counts of two or more.",
      "Return track_id and the count, ordered by ascending track_id.",
    ],
    hints: [
      "Imagine grouping rows by track and writing down the different listener IDs within each group.",
      "Use COUNT(DISTINCT user_id) for the group size and HAVING to filter the completed groups.",
    ],
    solution: "SELECT track_id, COUNT(DISTINCT user_id) AS listeners\nFROM plays GROUP BY track_id\nHAVING COUNT(DISTINCT user_id) >= 2\nORDER BY track_id;",
  },
  {
    track: "sql",
    id: "quiet-authors",
    title: "Find members with no posts",
    difficulty: "Medium",
    company: "LinkedIn",
    topics: ["Subqueries", "NULL"],
    resource: sql("exists-and-sets"),
    task: "Return member IDs from members(id) with no matching posts(author_id). Anonymous posts have a null author. Sort by ID.",
    description: "Find registered members who have never published a post. An anonymous post belongs to no member. Return one column containing the qualifying IDs, including every member when the posts table is empty.",
    examples: [
      {
        input: "members(id) = [1, 2, 3]\nposts(author_id) = [1, NULL, 3]",
        output: "2",
        explanation: "Members 1 and 3 have posts. The anonymous post does not identify member 2.",
      },
      {
        input: "members(id) = [4, 1]\nposts(author_id) = []",
        output: "1\n4",
        explanation: "No member has published anything. The output is sorted independently of insertion order.",
      },
    ],
    constraints: [
      "Member IDs are unique. Author IDs may repeat or be NULL.",
      "A single matching post is enough to exclude a member.",
      "Return each qualifying member ID once in ascending order.",
    ],
    hints: [
      "Start with each member and ask whether any post belongs to that specific ID.",
      "A correlated NOT EXISTS check handles anonymous posts safely. A NULL in a NOT IN list can make the predicate unknown.",
    ],
    solution: "SELECT m.id FROM members m\nWHERE NOT EXISTS (\n  SELECT 1 FROM posts p WHERE p.author_id = m.id\n) ORDER BY m.id;",
  },
  {
    track: "sql",
    id: "resume-position",
    title: "Choose the latest playback event",
    difficulty: "Medium",
    company: "Netflix",
    topics: ["Window functions", "CTE"],
    resource: sql("advanced-sql-window-functions-cte"),
    task: "From watches(id, user_id, watched_at), return each user's newest event ID and user ID. Times are non-null. Break ties with the higher event ID. Sort by user.",
    description: "Create a resume list with one playback event per user. An event can arrive late, so its ID alone does not indicate when it happened. Return each winning event’s ID followed by the user ID.",
    examples: [
      {
        input: "watches(id, user_id, watched_at)\n(1, 5, 10), (2, 5, 10), (3, 6, 8)",
        output: "2 | 5\n3 | 6",
        explanation: "User 5 has two events at time 10. Event 2 wins the tie. User 6 has only event 3.",
      },
      {
        input: "watches(id, user_id, watched_at)\n(3, 2, 20), (5, 2, 10), (8, 1, 12)",
        output: "8 | 1\n3 | 2",
        explanation: "For user 2, event 3 occurred later than event 5. User 1 appears first because the output is sorted by user ID.",
      },
    ],
    constraints: [
      "Event IDs are unique and watched_at is a non-null integer timestamp.",
      "Choose the latest timestamp per user, breaking ties with the greatest ID.",
      "Return exactly one row per user with events, sorted by ascending user_id.",
    ],
    hints: [
      "Rank events within each user’s history. The ranking order and final display order serve different purposes.",
      "Assign ROW_NUMBER over each user’s partition with watched_at DESC and id DESC. Filter to row 1 in an outer query.",
    ],
    solution: "WITH ranked AS (\n  SELECT id, user_id, ROW_NUMBER() OVER (\n    PARTITION BY user_id ORDER BY watched_at DESC, id DESC\n  ) AS rn FROM watches\n) SELECT id, user_id FROM ranked\nWHERE rn = 1 ORDER BY user_id;",
  },
  {
    track: "sql",
    id: "consecutive-sales",
    title: "Find each shop’s longest sales streak",
    difficulty: "Hard",
    company: "Shopify",
    topics: ["Window functions", "Grouping"],
    resource: sql("advanced-sql-window-functions-cte"),
    task: "In PostgreSQL, sales(shop_id, sold_on) has one row per sale and non-null dates. For each shop with sales, return its ID and longest run of consecutive calendar days with sales. Multiple sales on one day count once.",
    description: "A streak is a run of calendar days on which a shop recorded at least one sale each day. Find the longest run separately for each shop. Return the shop ID and the number of days in that run.",
    examples: [
      {
        input: "sales(shop_id, sold_on)\nShop 7: Jan 1, 1, 2, 4, 5, 6 of 2026",
        output: "7 | 3",
        explanation: "The two sales on January 1 count as one day. January 3 breaks the first run. January 4 through 6 form a three-day streak.",
      },
      {
        input: "sales(shop_id, sold_on)\n(2, 2026-12-31), (1, 2026-12-31), (2, 2027-01-01)",
        output: "1 | 1\n2 | 2",
        explanation: "Shop 2 sold on consecutive days across the year boundary. Shop 1 sold on just one day.",
      },
    ],
    constraints: [
      "Use PostgreSQL DATE values. Dates are non-null and may repeat per shop.",
      "A missing calendar day breaks a streak. Month and year boundaries do not.",
      "Return one row per shop with sales, ordered by ascending shop_id.",
    ],
    hints: [
      "Remove duplicate shop and date pairs first. What stays constant if a date and its position in sorted order both increase by one?",
      "Subtract the integer row number within each shop from the sale date. Group equal results to count each streak, then choose the maximum per shop.",
    ],
    solution: "WITH days AS (\n  SELECT DISTINCT shop_id, sold_on FROM sales\n), grouped AS (\n  SELECT shop_id, sold_on - (ROW_NUMBER() OVER (\n    PARTITION BY shop_id ORDER BY sold_on\n  ))::int AS island FROM days\n), runs AS (\n  SELECT shop_id, COUNT(*) AS n FROM grouped\n  GROUP BY shop_id, island\n) SELECT shop_id, MAX(n) FROM runs\nGROUP BY shop_id ORDER BY shop_id;",
  },
];
