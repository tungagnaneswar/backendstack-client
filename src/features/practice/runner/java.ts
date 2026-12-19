import type { JavaCase } from "../exercises/java";

export const javaImports = `import java.util.*;
import java.util.concurrent.atomic.*;
import java.util.function.*;
import java.util.stream.*;

class Main {
`;

// The browser supplies a per-run marker to separate the harness from learner output.
export function javaFile(code: string, tests: JavaCase[], marker = "") {
  const checks = tests.map(({ name, expression, expected }) =>
    `        check("${name}", () -> ${expression}, ${expected});`).join("\n");

  return `${javaImports}${code.split("\n").map(line => "    " + line).join("\n")}

    static int failures;

    static String display(Object value) {
        String text = value instanceof int[] ? Arrays.toString((int[]) value) : String.valueOf(value);
        return text.replace('\\n', ' ').replace('\\r', ' ').replace('\\t', ' ');
    }

    static void check(String name, Supplier<Object> test, Object expected) {
        String status;
        String actual;
        try {
            Object result = test.get();
            status = Objects.deepEquals(result, expected) ? "PASS" : "FAIL";
            actual = display(result);
        } catch (Throwable error) {
            status = "ERROR";
            actual = display(error);
        }
        if (!status.equals("PASS")) failures++;
        System.out.println("${marker}" + status + "\\t" + name + "\\t" + display(expected) + "\\t" + actual);
    }

    public static void main(String[] args) {
${checks}
${marker ? "" : '        if (failures > 0) throw new AssertionError(failures + " failed checks");'}
    }
}
`;
}
