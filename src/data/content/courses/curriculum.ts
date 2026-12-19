import { getCourses } from "./course-catalog";
import { getAllCourses, getCourseSlugForCourse } from "./index";

const order = ["java", "databases", "system-design"];

export const curriculum = getCourses().map(course => ({
  ...course,
  lessons: getAllCourses()
    .filter(lesson => getCourseSlugForCourse(lesson) === course.slug)
    .map(({ slug, title, readTime }) => ({ slug, title, readTime })),
}));

export type Track = typeof curriculum[number];
export const backendTracks = order.flatMap(slug =>
  curriculum.filter(track => track.slug === slug && track.lessons.length)
);
export const availableTracks = [
  ...backendTracks,
  ...curriculum.filter(track => !order.includes(track.slug) && track.lessons.length),
];
