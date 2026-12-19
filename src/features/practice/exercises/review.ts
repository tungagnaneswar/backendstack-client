export type ReviewExercise = {
  kind: "review";
  starter: string;
  criteria: string[];
};

function review(starter: string, ...criteria: string[]): ReviewExercise {
  return { kind: "review", starter, criteria };
}

// Framework tasks depend on a real Spring context or persistence session.
// These prompts are for self-review, not token matching or simulated compilation.
export const reviews: Record<string, ReviewExercise> = {
  "playlist-owner": review(
    `@Entity
class Playlist {
    @Id Long id;
    // Map the ordered entries
}

@Entity
class Entry {
    @Id Long id;
    Long trackId;
    int position;
    // Map the owning side
}`,
    "Does Entry hold the foreign key without a separate join table?",
    "Can the same track appear twice at different positions?",
    "Do both sides stay consistent when adding an entry?"),
  rename: review(
    `boolean rename(long id, String name) {
    // Load the product in a writable transaction
    return false;
}`,
    "What happens when the product does not exist?",
    "Is the entity still managed at the time of the edit?",
    "Would a fresh session see the new name after commit?"),
  "feed-queries": review(
    `String jpql = """
    select p from Post p
    """;

// Describe how to check the number of queries.`,
    "Are anonymous posts retained?",
    "Does accessing the author trigger a second query?",
    "Is the statement count verified in a fresh session?"),
  version: review(
    `@Entity
class Profile {
    @Id Long id;
    String displayName;
    // Add a conflict detection field
}

// Describe how to handle a stale update.`,
    "How does the database distinguish a stale write?",
    "Where do flush or commit failures get handled?",
    "Can the second client recover without silently overwriting changes?"),
  "order-page": review(
    `List<Purchase> newestOrders() {
    // Page ten orders, then load all their lines
    return List.of();
}`,
    "Is the order stable when two timestamps are equal?",
    "Does the row limit apply to orders only?",
    "Does the final list preserve the first query's ordering?"),
  "track-response": review(
    `@RestController
class TracksController {
    // Assume TrackRepository repo is injected
    // Implement GET /tracks/{id}
}`,
    "Does the path variable bind to the requested ID?",
    "Do responses expose only ID and title?",
    "Are missing data and a database failure handled differently?"),
  quantity: review(
    `record OrderRequest(Integer quantity) {}

@PostMapping("/orders")
void create(@RequestBody OrderRequest input) {
    service.create(input);
}`,
    "Does validation reject a missing quantity?",
    "Are both 1 and 50 accepted?",
    "How do you know invalid requests never call the service?"),
  rollback: review(
    `public void importPlaylist(Playlist playlist) throws IOException {
    playlists.save(playlist);
    importEntries(playlist);
}`,
    "Does a checked IOException roll back the transaction?",
    "Do both repositories participate in the same transaction?",
    "How would you confirm no header remains after failure?"),
  "history-tests": review(
    `@Test
void historyLimits() throws Exception {
    // Arrange the service response
    // Call GET /history with MockMvc
    // Assert response and service interactions
}`,
    "Do you cover 0, 1, 50 and 51?",
    "Are invalid requests rejected before the service runs?",
    "Do you test empty results and newest-first order?"),
  "retry-events": review(
    `@Transactional
public long accept(long clientId, String key, String payload) {
    // Define the uniqueness rule and handle concurrent retries
    throw new UnsupportedOperationException();
}`,
    "Is the request key scoped to the correct client?",
    "Can two transactions commit a duplicate event?",
    "Does a different payload with the same key produce a conflict?"),
};
