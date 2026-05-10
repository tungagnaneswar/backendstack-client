export type { Course as Lesson } from "./index";

export {
  getAllCourses as getAllLessons,
  getCourseByCourseAndSlug as getLessonByCourseAndSlug,
  getCourseSlugForCourse as getCourseSlugForLesson,
  getCourseHref as getLessonHref,
} from ".";
