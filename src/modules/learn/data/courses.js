// The courses and the helpers around them. The lessons themselves are written
// in src/content/, one folder per course and one file per topic.
import content from "@/content";

// `sections` keeps the topic headings; `lessons` is the same topics in one list.
export const COURSES = content.map((course) => ({
  ...course,
  lessons: course.sections.flatMap((section) => section.lessons),
}));

export const LESSON_COUNT = COURSES.reduce((total, course) => total + course.lessons.length, 0);

// The key a lesson is saved under, e.g. "javascript/loops".
export const lessonKey = (courseId, lessonId) => `${courseId}/${lessonId}`;

export const lessonHref = (courseId, lessonId) => `/dashboard/courses/${courseId}/${lessonId}`;

// Opens the course's first topic.
export const courseHref = (courseId) => `/dashboard/courses/${courseId}`;

export function findCourse(courseId) {
  return COURSES.find((course) => course.id === courseId);
}

// Which course and topic a dashboard address is in, if any:
// /dashboard/courses/<course>/<lesson>
export function parseCoursePath(pathname) {
  const [, , section, courseId, lessonId] = pathname.split("/");
  return { course: section === "courses" ? findCourse(courseId) : undefined, lessonId };
}

// How a lesson's code runs: "web" shows it as a page, "js" and "py" show what
// it prints, "react" renders components.
const KINDS = { javascript: "js", dsa: "js", python: "py", react: "react" };

export function runKind(course, lesson) {
  return lesson.kind ?? KINDS[course.id] ?? "web";
}

// The lessons before and after this one in its course, and the heading it is under.
export function neighbours(course, lessonId) {
  const index = course.lessons.findIndex((lesson) => lesson.id === lessonId);
  const lesson = course.lessons[index];
  return {
    index,
    lesson,
    section: course.sections.find((section) => section.lessons.includes(lesson))?.title,
    previous: course.lessons[index - 1],
    next: course.lessons[index + 1],
  };
}
