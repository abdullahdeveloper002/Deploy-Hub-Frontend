import { notFound } from "next/navigation";
import { requireUser } from "@/modules/auth/lib/auth.server";
import LessonView from "@/modules/learn/components/LessonView";
import { findCourse } from "@/modules/learn/data/courses";

const findLesson = (courseId, lessonId) => findCourse(courseId)?.lessons.find((lesson) => lesson.id === lessonId);

export async function generateMetadata({ params }) {
  const { course, lesson } = await params;
  return { title: findLesson(course, lesson)?.title ?? "Lesson" };
}

export default async function LessonPage({ params }) {
  await requireUser();
  const { course, lesson } = await params;
  if (!findLesson(course, lesson)) notFound();

  return <LessonView courseId={course} lessonId={lesson} />;
}
