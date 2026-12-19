// Expressions and expected values are Java source, shared by the browser and Main.java.
export type JavaCase = { name: string; expression: string; expected: string };
export type JavaExercise = { kind: "java"; starter: string; tests: JavaCase[] };

function check(name: string, expression: string, expected: string): JavaCase {
  return { name, expression, expected };
}

function exercise(starter: string, ...tests: JavaCase[]): JavaExercise {
  return { kind: "java", starter, tests };
}

function method(signature: string) {
  return `static ${signature} {
    // Write your solution here
    throw new UnsupportedOperationException();
}`;
}

export const javaExercises: Record<string, JavaExercise> = {
  "track-order": exercise(method("List<Integer> uniqueTracks(List<Integer> ids)"),
    check("First play order", "uniqueTracks(List.of(7,2,7,9,2))", "List.of(7,2,9)"),
    check("Ignore missing IDs", "uniqueTracks(Arrays.asList(null,4,null,4))", "List.of(4)"),
    check("Empty playlist", "uniqueTracks(List.of())", "List.of()"),
    check("Repeated sequence", "uniqueTracks(List.of(9,1,1,7,9,2,7))", "List.of(9,1,7,2)"),
    check("All IDs missing", "uniqueTracks(Arrays.asList(null,null))", "List.of()"),
  ),
  "event-count": exercise(method("Map<String, Integer> countEvents(List<String> names)"),
    check("Normalize and count", 'countEvents(Arrays.asList(" View ",null,"view","", "Post"))', 'Map.of("view",2,"post",1)'),
    check("Skip whitespace", 'countEvents(List.of("  "))', "Map.of()"),
    check("Empty input", "countEvents(List.of())", "Map.of()"),
    check("Mixed case", 'countEvents(List.of("A","a"," B  ","a"))', 'Map.of("a",3,"b",1)'),
    check("Inner spaces", 'countEvents(List.of("Sign In","sign in","SignIn"))', 'Map.of("sign in",2,"signin",1)'),
  ),
  "last-watch": exercise("record Watch(long userId, long epochSecond) {}\n\n" +
    method("Map<Long, Long> latest(List<Watch> events)"),
    check("Out of order", "latest(List.of(new Watch(2,10),new Watch(1,20),new Watch(2,4)))", "Map.of(1L,20L,2L,10L)"),
    check("Duplicate event", "latest(List.of(new Watch(1,20),new Watch(1,20)))", "Map.of(1L,20L)"),
    check("Empty history", "latest(List.of())", "Map.of()"),
    check("Large timestamp", "latest(List.of(new Watch(3,5),new Watch(3,4294967296L)))", "Map.of(3L,4294967296L)"),
    check("Before epoch", "latest(List.of(new Watch(1,-1),new Watch(1,-2)))", "Map.of(1L,-1L)"),
  ),
  "sku-key": exercise(`record Key(long shop, List<Long> options) {
    Key {
        // Protect the list from later changes
    }
}`,
    check("Snapshot caller data", `new BooleanSupplier() {
      public boolean getAsBoolean() {
        var options = new ArrayList<>(List.of(5L,9L));
        var cache = Set.of(new Key(4, options));
        options.clear();
        return cache.contains(new Key(4, List.of(5L,9L)));
      }
    }.getAsBoolean()`, "true"),
    check("Order matters", "new Key(1,List.of(1L,2L)).equals(new Key(1,List.of(2L,1L)))", "false"),
    check("Shop matters", "new Key(1,List.of()).equals(new Key(2,List.of()))", "false"),
    check("Equal keys", "new Key(3,List.of(9L,9L)).equals(new Key(3,List.of(9L,9L)))", "true"),
    check("Immutable accessor", `new BooleanSupplier() {
      public boolean getAsBoolean() {
        var key = new Key(1, new ArrayList<>(List.of(4L)));
        try { key.options().clear(); } catch (UnsupportedOperationException ignored) {}
        return key.options().equals(List.of(4L));
      }
    }.getAsBoolean()`, "true"),
  ),
  "stock-race": exercise(method("boolean take(AtomicInteger stock)"),
    check("Empty stock", "take(new AtomicInteger(0))", "false"),
    check("One unit", "take(new AtomicInteger(1))", "true"),
    check("Remaining stock", `new IntSupplier() {
      public int getAsInt() {
        var stock = new AtomicInteger(5);
        take(stock);
        return stock.get();
      }
    }.getAsInt()`, "4"),
    check("Repeated attempts", `new BooleanSupplier() {
      public boolean getAsBoolean() {
        var stock = new AtomicInteger(20);
        long wins = IntStream.range(0, 500).parallel().filter(i -> take(stock)).count();
        return wins == 20 && stock.get() == 0;
      }
    }.getAsBoolean()`, "true"),
    check("No negative stock", `new IntSupplier() {
      public int getAsInt() {
        var stock = new AtomicInteger(0);
        take(stock);
        return stock.get();
      }
    }.getAsInt()`, "0"),
  ),
  "first-repeat": exercise(method("int firstReplay(int[] ids)"),
    check("Earliest replay", "firstReplay(new int[]{4,8,8,4})", "8"),
    check("All distinct", "firstReplay(new int[]{1,2})", "-1"),
    check("No plays", "firstReplay(new int[]{})", "-1"),
    check("Adjacent replay", "firstReplay(new int[]{9,9,9})", "9"),
    check("Last track", "firstReplay(new int[]{5,7,2,1,7})", "7"),
  ),
  "merge-history": exercise(method("int[] merge(int[] left, int[] right)"),
    check("Equal timestamps", "merge(new int[]{2,7,9},new int[]{1,7})", "new int[]{1,2,7,7,9}"),
    check("Empty left", "merge(new int[]{},new int[]{2,3})", "new int[]{2,3}"),
    check("Empty right", "merge(new int[]{4},new int[]{})", "new int[]{4}"),
    check("Both empty", "merge(new int[]{},new int[]{})", "new int[]{}"),
    check("Negative values", "merge(new int[]{-8,-3,0},new int[]{-9,-3})", "new int[]{-9,-8,-3,-3,0}"),
  ),
  "spend-window": exercise(method("int longest(int[] prices, long budget)"),
    check("Middle window", "longest(new int[]{3,1,2,2,5},5)", "3"),
    check("Zero prices", "longest(new int[]{0,0},0)", "2"),
    check("Avoid overflow", "longest(new int[]{Integer.MAX_VALUE,1},Integer.MAX_VALUE)", "1"),
    check("Nothing fits", "longest(new int[]{5,6},3)", "0"),
    check("Longest suffix", "longest(new int[]{8,9,1,0,1,0,1},3)", "5"),
  ),
  "network-distance": exercise(method("int distance(String[][] edges, String from, String to)"),
    check("Cycle", 'distance(new String[][]{{"A","B"},{"B","C"},{"A","D"},{"D","C"}},"A","C")', "2"),
    check("Unreachable", 'distance(new String[][]{{"A","B"}},"B","C")', "-1"),
    check("Same endpoint", 'distance(new String[][]{},"A","A")', "0"),
    check("Reverse edge", 'distance(new String[][]{{"A","B"}},"B","A")', "1"),
    check("Shortest route", 'distance(new String[][]{{"A","B"},{"B","C"},{"C","D"},{"D","A"}},"A","D")', "1"),
  ),
  "stream-peak": exercise("record Peak(int count, Integer time) {}\n\n" +
    method("Peak peak(int[][] sessions)"),
    check("Shared boundary", "peak(new int[][]{{1,4},{2,5},{4,6}})", "new Peak(2,2)"),
    check("Empty input", "peak(new int[][]{})", "new Peak(0,null)"),
    check("Earliest peak", "peak(new int[][]{{5,6},{1,2}})", "new Peak(1,1)"),
    check("Simultaneous starts", "peak(new int[][]{{3,5},{3,4},{3,8}})", "new Peak(3,3)"),
    check("Nested intervals", "peak(new int[][]{{1,10},{2,7},{5,6},{7,9}})", "new Peak(3,5)"),
  ),
};

export { javaFile, javaImports } from "../runner/java";
