// These snippets use the same imports and method signatures as the downloaded tests.
export const javaSolutions: Record<string, string> = {
  "track-order": `static List<Integer> uniqueTracks(List<Integer> ids) {
    Set<Integer> seen = new LinkedHashSet<>();
    for (Integer id : ids) {
        if (id != null) seen.add(id);
    }
    return new ArrayList<>(seen);
}`,
  "event-count": `static Map<String, Integer> countEvents(List<String> names) {
    Map<String, Integer> counts = new HashMap<>();
    for (String name : names) {
        if (name == null || name.isBlank()) continue;
        String key = name.strip().toLowerCase(Locale.ROOT);
        counts.merge(key, 1, Integer::sum);
    }
    return counts;
}`,
  "last-watch": `record Watch(long userId, long epochSecond) {}

static Map<Long, Long> latest(List<Watch> events) {
    return events.stream().collect(Collectors.toMap(
        Watch::userId, Watch::epochSecond, Long::max
    ));
}`,
  "sku-key": `record Key(long shop, List<Long> options) {
    Key {
        options = List.copyOf(options);
    }
}`,
  "stock-race": `static boolean take(AtomicInteger stock) {
    while (true) {
        int current = stock.get();
        if (current <= 0) return false;
        if (stock.compareAndSet(current, current - 1)) return true;
    }
}`,
  "first-repeat": `static int firstReplay(int[] ids) {
    Set<Integer> seen = new HashSet<>();
    for (int id : ids) {
        if (!seen.add(id)) return id;
    }
    return -1;
}`,
  "merge-history": `static int[] merge(int[] left, int[] right) {
    int[] result = new int[left.length + right.length];
    int i = 0, j = 0;
    for (int k = 0; k < result.length; k++) {
        if (j == right.length ||
                (i < left.length && left[i] <= right[j])) {
            result[k] = left[i++];
        } else {
            result[k] = right[j++];
        }
    }
    return result;
}`,
  "spend-window": `static int longest(int[] prices, long budget) {
    long sum = 0;
    int left = 0, best = 0;
    for (int right = 0; right < prices.length; right++) {
        sum += prices[right];
        while (sum > budget) sum -= prices[left++];
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
  "network-distance": `static int distance(String[][] edges, String from, String to) {
    Map<String, List<String>> graph = new HashMap<>();
    for (String[] edge : edges) {
        String a = edge[0], b = edge[1];
        graph.computeIfAbsent(a, k -> new ArrayList<>()).add(b);
        graph.computeIfAbsent(b, k -> new ArrayList<>()).add(a);
    }
    Queue<String> queue = new ArrayDeque<>();
    Map<String, Integer> hops = new HashMap<>();
    queue.add(from);
    hops.put(from, 0);
    while (!queue.isEmpty()) {
        String node = queue.remove();
        if (node.equals(to)) return hops.get(node);
        for (String next : graph.getOrDefault(node, List.of())) {
            if (hops.containsKey(next)) continue;
            hops.put(next, hops.get(node) + 1);
            queue.add(next);
        }
    }
    return -1;
}`,
  "stream-peak": `record Peak(int count, Integer time) {}

static Peak peak(int[][] sessions) {
    Map<Integer, Integer> changes = new TreeMap<>();
    for (int[] session : sessions) {
        changes.merge(session[0], 1, Integer::sum);
        changes.merge(session[1], -1, Integer::sum);
    }
    int active = 0;
    Peak best = new Peak(0, null);
    for (var event : changes.entrySet()) {
        active += event.getValue();
        if (active > best.count()) {
            best = new Peak(active, event.getKey());
        }
    }
    return best;
}`,
};
