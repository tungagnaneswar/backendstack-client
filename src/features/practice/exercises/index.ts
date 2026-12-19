import type { Problem } from "../problems";
import { javaSolutions } from "./javaSolutions";
import { javaExercises } from "./java";
import { reviews } from "./review";
import { sqlExercises } from "./sql";

export function exerciseFor(problem: Problem) {
  switch (problem.track) {
    case "java":
    case "dsa":
      return { ...javaExercises[problem.id], reference: javaSolutions[problem.id] };
    case "sql":
      return sqlExercises[problem.id];
    case "hibernate":
    case "spring-boot":
      return reviews[problem.id];
  }
}

export type Exercise = ReturnType<typeof exerciseFor>;
