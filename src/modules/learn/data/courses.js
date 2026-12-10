// Every course, in the order they are offered. To add one: write a file like
// the others and put it in COURSES (and give it an icon in CourseIcon.js).
import css from "@/modules/learn/data/css";
import dsa from "@/modules/learn/data/dsa";
import html from "@/modules/learn/data/html";
import javascript from "@/modules/learn/data/javascript";

export const COURSES = [html, css, javascript, dsa];

export const LESSON_COUNT = COURSES.reduce((total, course) => total + course.lessons.length, 0);

// The key a lesson is saved under, e.g. "javascript/loops".
export const lessonKey = (courseId, lessonId) => `${courseId}/${lessonId}`;

export const lessonHref = (courseId, lessonId) => `/dashboard/courses/${courseId}/${lessonId}`;

export const courseHref = (courseId) => `/dashboard/courses/${courseId}`;

export function findCourse(courseId) {
  return COURSES.find((course) => course.id === courseId);
}

// How a lesson's code runs: "web" shows it as a page, "js" shows console output.
export function runKind(course, lesson) {
  return lesson.kind ?? (course.id === "javascript" || course.id === "dsa" ? "js" : "web");
}

// The lessons before and after this one in its course.
export function neighbours(course, lessonId) {
  const index = course.lessons.findIndex((lesson) => lesson.id === lessonId);
  return {
    index,
    lesson: course.lessons[index],
    previous: course.lessons[index - 1],
    next: course.lessons[index + 1],
  };
}
