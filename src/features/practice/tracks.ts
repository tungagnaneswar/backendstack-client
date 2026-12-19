export const tracks = [
  { slug: "java", label: "Java" },
  { slug: "hibernate", label: "Hibernate" },
  { slug: "spring-boot", label: "Spring Boot" },
  { slug: "dsa", label: "DSA" },
  { slug: "sql", label: "SQL" },
] as const;

export type Track = typeof tracks[number]["slug"];
